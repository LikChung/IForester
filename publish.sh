#!/usr/bin/env bash
# publish.sh — 把 _drafts 里的草稿发布到 diary/_posts 或 note/_posts，校验、规范化、提交并推送。
# 用法：
#   ./publish.sh '2026-05-01-A quiet morning'      # 分类自动从 front matter 推断
#   ./publish.sh '_drafts/Kris 0310.md' --category diary --dry-run
# 选项：--category diary|note   --keep（保留草稿）   --no-push   --dry-run
# Windows 请用 Git Bash 运行；兼容 macOS 自带 bash 3.2。
set -euo pipefail

die() { printf '错误：%s\n' "$*" >&2; exit 1; }

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$REPO_ROOT"

PATH_ARG=""
CATEGORY=""
KEEP=0
NOPUSH=0
DRYRUN=0

while [ $# -gt 0 ]; do
  case "$1" in
    --category) CATEGORY="${2:?'--category 需要 diary 或 note'}"; shift 2 ;;
    --keep)     KEEP=1; shift ;;
    --no-push)  NOPUSH=1; shift ;;
    --dry-run)  DRYRUN=1; shift ;;
    -h|--help)  sed -n '2,8p' "$0"; exit 0 ;;
    -*)         die "未知参数：$1" ;;
    *)          [ -z "$PATH_ARG" ] || die '只能给一个草稿路径'; PATH_ARG="$1"; shift ;;
  esac
done
[ -n "$PATH_ARG" ] || die '缺少草稿路径（--help 查看用法）'
case "$CATEGORY" in ''|diary|note) ;; *) die '--category 只能是 diary 或 note' ;; esac

# ---- 定位草稿 ----
draft=""
for c in "$PATH_ARG" "$REPO_ROOT/$PATH_ARG" "$REPO_ROOT/_drafts/$PATH_ARG" "$REPO_ROOT/_drafts/$PATH_ARG.md"; do
  if [ -f "$c" ]; then draft="$c"; break; fi
done
[ -n "$draft" ] || die "找不到草稿：$PATH_ARG"
draft_abs="$(cd "$(dirname "$draft")" && pwd)/$(basename "$draft")"
case "$draft_abs" in
  "$REPO_ROOT"/*) draft_rel="${draft_abs#"$REPO_ROOT"/}" ;;
  *)              die "草稿必须在仓库内：$draft_abs" ;;
esac

raw="$(tr -d '\r' < "$draft_abs")"   # 统一去掉 CR，Windows 检出可能是 CRLF

# ---- 校验 front matter ----
[ "$(printf '%s\n' "$raw" | head -n1)" = '---' ] || die "缺少 YAML front matter：$(basename "$draft_abs")"
fm="$(printf '%s\n' "$raw" | awk 'NR==1{next} $0=="---"{exit} {print}')"
[ -n "$fm" ] || die "front matter 为空：$(basename "$draft_abs")"

if printf '%s\n' "$fm" | grep -qE '^title:[[:space:]]*TITLE[[:space:]]*$'; then die 'front matter 里的 title 还是占位符 TITLE'; fi
printf '%s\n' "$fm" | grep -qE '^title:[[:space:]]*\S' || die 'front matter 缺少 title'
if printf '%s\n' "$fm" | grep -q '一至两句摘要'; then die 'front matter 里的 description 还是模板占位文字'; fi
if printf '%s\n' "$raw" | grep -q '\[\['; then die '正文含 Obsidian 双链 [[...]]，站点无法渲染，请改成普通 Markdown 链接'; fi

# ---- 分类：front matter 推断，--category 可显式指定但不许打架 ----
# 注意：块式写法的 sed 会取 front matter 里第一个 "- word" 行，模板里只有 categories 是列表
inferred="$(printf '%s\n' "$fm" | sed -n -E 's/^categories:[[:space:]]*\[[[:space:]]*([A-Za-z]+).*/\1/p' | head -n1)"
if [ -z "$inferred" ]; then
  inferred="$(printf '%s\n' "$fm" | sed -n -E 's/^[[:space:]]+-[[:space:]]+([A-Za-z]+)[[:space:]]*$/\1/p' | head -n1)"
fi
if [ -n "$CATEGORY" ] && [ -n "$inferred" ] && [ "$CATEGORY" != "$inferred" ]; then
  die "front matter categories=[$inferred] 与 --category $CATEGORY 不一致，请改掉其中一处"
fi
cat="${CATEGORY:-$inferred}"
[ -n "$cat" ] || die '无法确定分类：front matter 没有 categories，请用 --category 指定'

# ---- 日期与 slug ----
name="$(basename "$draft_abs" .md)"
if [[ "$name" =~ ^([0-9]{4}-[0-9]{2}-[0-9]{2}) ]]; then date_part="${BASH_REMATCH[1]}"; else date_part="$(date +%F)"; fi
slug="$(printf '%s' "$name" | sed -E 's/^[0-9]{4}-[0-9]{2}-[0-9]{2}[-[:space:]]*//; s/^[[:space:]]+|[[:space:]]+$//g')"
[ -n "$slug" ] || die "文件名缺少标题部分：$name"
if printf '%s' "$slug" | LC_ALL=C grep -q '[^ -~]'; then
  die "slug 含非 ASCII 字符（URL 会被转义成乱码），请改用英文短名：$slug"
fi
slug="$(printf '%s' "$slug" | tr -s '[:space:]' '-' | sed -E 's/^-+|-+$//g')"

if [[ "$date_part" > "$(date +%F)" ]]; then
  printf '警告：日期 %s 在未来：Jekyll 默认不构建未来文章，到那天后需重新触发一次部署才会上线\n' "$date_part" >&2
fi

# ---- 图片路径：Obsidian 粘贴的是 assets/…，站内必须是 /assets/… ----
body="$(printf '%s' "$raw" | sed -e 's|](\./assets/|](/assets/|g' -e 's|](assets/|](/assets/|g')"

# ---- 校验所有站内图片真实存在（front matter image + 正文引用） ----
missing=""
check_img() {
  rel="${1#/}"; rel="${rel//%20/ }"
  [ -f "$REPO_ROOT/$rel" ] || missing="${missing}  $1"$'\n'
}
img_fm="$(printf '%s\n' "$fm" | sed -n -E 's/^image:[[:space:]]*(\/assets\/.+)$/\1/p' | sed -E 's/[[:space:]]+$//')"
[ -z "$img_fm" ] || check_img "$img_fm"
img_body="$(printf '%s\n' "$body" | grep -oE '\]\(/assets/[^)]+\)' | sed 's/^](//; s/)$//' || true)"
if [ -n "$img_body" ]; then
  while IFS= read -r line; do check_img "$line"; done <<< "$img_body"
fi
[ -z "$missing" ] || die "以下图片在仓库中不存在："$'\n'"$missing"

# ---- 目标位置 ----
target_rel="$cat/_posts/$date_part-$slug.md"
target="$REPO_ROOT/$target_rel"
[ ! -e "$target" ] || die "已存在同名文章：$target_rel"

tracked=0
if git ls-files --error-unmatch -- "$draft_rel" >/dev/null 2>&1; then tracked=1; fi

action='移动'; [ "$KEEP" -eq 1 ] && action='复制'
if [ "$DRYRUN" -eq 1 ]; then
  note=''; [ "$tracked" -eq 0 ] && note='（未被 git 跟踪）'
  printf '[DryRun] 草稿     : %s%s\n' "$draft_rel" "$note"
  printf '[DryRun] 目标     : %s\n' "$target_rel"
  printf '[DryRun] 操作     : %s → git add → git commit '"'"'Add: %s'"'"'%s\n' "$action" "$slug" "$([ "$NOPUSH" -eq 0 ] && printf ' → git push')"
  printf '[DryRun] 上线 URL : https://iforester.me/%s/%s-%s/\n' "$cat" "$date_part" "$slug"
  exit 0
fi

# 保护：暂存区必须干净，保证发布 commit 只包含这一篇文章
staged="$(git diff --cached --name-only)"
[ -z "$staged" ] || die "暂存区有未提交改动（$(printf '%s' "$staged" | tr '\n' ' ')）"$'\n'"  请先 commit 或 stash 再发布，避免被卷进发布 commit"

printf '%s\n' "$body" > "$target"
if [ "$KEEP" -eq 0 ]; then
  if [ "$tracked" -eq 1 ]; then
    git rm -q -- "$draft_rel" || die "git rm 失败：$draft_rel（草稿可能有未暂存改动，请先提交）"
  else
    rm -f "$draft_abs"
  fi
fi

# ---- 自检：目标文件已生成且 front matter 完整 ----
for key in 'layout: post' 'title:' 'categories:'; do
  grep -qF "$key" "$target" || die "自检失败：目标文件缺少 '$key'，请检查 $target_rel"
done

git add -- "$target_rel" || die "git add 失败：$target_rel"
git commit -m "Add: $slug" >/dev/null || die 'git commit 失败'

if [ "$NOPUSH" -eq 0 ]; then
  git push || die 'git push 失败，文章已提交在本地，解决后手动 git push 即可'
fi

printf '已发布 %s\n' "$target_rel"
printf 'https://iforester.me/%s/%s-%s/\n' "$cat" "$date_part" "$slug"
