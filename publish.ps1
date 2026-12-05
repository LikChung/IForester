#Requires -Version 7.0
<#
.SYNOPSIS
    把 _drafts 里的草稿发布到 diary/_posts 或 note/_posts，校验、规范化、提交并推送。
.EXAMPLE
    ./publish.ps1 '2026-05-01-A quiet morning'
    ./publish.ps1 '_drafts/2026-05-01-A quiet morning.md' -NoPush
    ./publish.ps1 'Kris 0310.md' -Category diary -DryRun
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)]
    [string]$Path,

    # 不指定时从 front matter 的 categories 推断；与推断结果冲突会直接报错
    [ValidateSet('diary', 'note')]
    [string]$Category,

    [switch]$Keep,      # 保留草稿（默认移走，避免双份真相）
    [switch]$NoPush,    # 只提交不推送
    [switch]$DryRun     # 只打印将执行的动作
)

$ErrorActionPreference = 'Stop'
$repoRoot = $PSScriptRoot

# ---- 定位草稿 ----
$candidates = @(
    $Path,
    (Join-Path $repoRoot $Path),
    (Join-Path $repoRoot "_drafts/$Path"),
    (Join-Path $repoRoot "_drafts/$Path.md")
)
$draft = $candidates | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
if (-not $draft) { throw "找不到草稿：$Path" }
$draftItem = Get-Item -LiteralPath $draft
$raw = Get-Content -LiteralPath $draftItem.FullName -Raw -Encoding utf8

# ---- 校验 front matter ----
if ($raw -notmatch '(?s)\A---\r?\n.+?\r?\n---\r?\n') { throw "缺少 YAML front matter：$($draftItem.Name)" }
$fm = $Matches[0]

if ($fm -match '(?m)^title:\s*TITLE\s*$')        { throw 'front matter 里的 title 还是占位符 TITLE' }
if ($fm -notmatch '(?m)^title:\s*\S')            { throw 'front matter 缺少 title' }
if ($fm -match '一至两句摘要')                     { throw 'front matter 里的 description 还是模板占位文字' }
if ($raw -match '\[\[')                          { throw '正文含 Obsidian 双链 [[...]]，站点无法渲染，请改成普通 Markdown 链接' }

# ---- 分类：front matter 推断，-Category 可显式指定但不许打架 ----
$inferred = $null
if ($fm -match '(?m)^categories:\s*\[\s*(\w+)')        { $inferred = $Matches[1] }
elseif ($fm -match '(?m)^categories:\s*\r?\n\s+-\s+(\w+)') { $inferred = $Matches[1] }
if ($Category -and $inferred -and $Category -ne $inferred) {
    throw "front matter categories=[$inferred] 与 -Category $Category 不一致，请改掉其中一处"
}
$cat = if ($Category) { $Category } elseif ($inferred) { $inferred } else { throw '无法确定分类：front matter 没有 categories，请用 -Category 指定' }

# ---- 日期与 slug ----
$name = $draftItem.BaseName
$date = if ($name -match '^(\d{4}-\d{2}-\d{2})') { $Matches[1] } else { (Get-Date).ToString('yyyy-MM-dd') }
$slug = ($name -replace '^\d{4}-\d{2}-\d{2}[-\s]*', '').Trim()
if (-not $slug)                        { throw "文件名缺少标题部分：$name" }
if ($slug -match '[^\x00-\x7F]')       { throw "slug 含非 ASCII 字符（URL 会被转义成乱码），请改用英文短名：$slug" }
$slug = $slug -replace '\s+', '-'

if ([datetime]$date -gt (Get-Date).Date) {
    Write-Warning "日期 $date 在未来：Jekyll 默认不构建未来文章，到那天后需重新触发一次部署才会上线"
}

# ---- 图片路径：Obsidian 粘贴的是 assets/…，站内必须是 /assets/… ----
$body = $raw -replace '\]\((\./)?assets/', '](/assets/'

# ---- 校验所有站内图片真实存在（front matter image + 正文引用） ----
$imgRefs = [System.Collections.Generic.List[string]]::new()
if ($fm -match '(?m)^image:\s*(/assets/\S+)\s*$') { $imgRefs.Add($Matches[1]) }
foreach ($m in [regex]::Matches($body, '\]\((/assets/[^)\s]+)\)')) { $imgRefs.Add($m.Groups[1].Value) }
$missing = foreach ($img in ($imgRefs | Select-Object -Unique)) {
    $rel = ($img -replace '%20', ' ').TrimStart('/')
    if (-not (Test-Path -LiteralPath (Join-Path $repoRoot $rel) -PathType Leaf)) { $img }
}
if ($missing) { throw "以下图片在仓库中不存在：`n  $($missing -join "`n  ")" }

# ---- 目标位置 ----
$targetRel = "$cat/_posts/$date-$slug.md"
$target = Join-Path $repoRoot $targetRel
if (Test-Path -LiteralPath $target) { throw "已存在同名文章：$targetRel" }

$draftRel = [System.IO.Path]::GetRelativePath($repoRoot, $draftItem.FullName) -replace '\\', '/'
git ls-files --error-unmatch -- $draftRel 2>$null | Out-Null
$tracked = ($LASTEXITCODE -eq 0)

$action = if ($Keep) { '复制' } else { '移动' }
if ($DryRun) {
    Write-Host "[DryRun] 草稿     : $draftRel$(if (-not $tracked) { '（未被 git 跟踪）' })"
    Write-Host "[DryRun] 目标     : $targetRel"
    Write-Host "[DryRun] 操作     : $action → git add → git commit 'Add: $slug'$(if (-not $NoPush) { ' → git push' })"
    Write-Host "[DryRun] 上线 URL : https://iforester.me/$cat/$date-$slug/"
    return
}

# 保护：暂存区必须干净，保证发布 commit 只包含这一篇文章
$staged = git diff --cached --name-only
if ($staged) { throw "暂存区有未提交改动（$($staged -join ', ')`n  请先 commit 或 stash 再发布，避免被卷进发布 commit" }

if ($Keep) {
    Copy-Item -LiteralPath $draftItem.FullName -Destination $target
} elseif ($tracked) {
    git mv -- $draftRel $targetRel | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "git mv 失败：$draftRel → $targetRel" }
} else {
    Move-Item -LiteralPath $draftItem.FullName -Destination $target
}
Set-Content -LiteralPath $target -Value $body -Encoding utf8 -NoNewline

# ---- 自检：目标文件已生成且 front matter 完整 ----
$check = Get-Content -LiteralPath $target -Raw -Encoding utf8
foreach ($key in 'layout: post', 'title:', 'categories:') {
    if ($check -notmatch [regex]::Escape($key)) { throw "自检失败：目标文件缺少 '$key'，请检查 $targetRel" }
}

git add -- $targetRel
if ($LASTEXITCODE -ne 0) { throw "git add 失败：$targetRel" }
git commit -m "Add: $slug" | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'git commit 失败' }

if (-not $NoPush) {
    git push
    if ($LASTEXITCODE -ne 0) { throw 'git push 失败，文章已提交在本地，解决后手动 git push 即可' }
}

Write-Host "已发布 $targetRel"
Write-Host "https://iforester.me/$cat/$date-$slug/"
