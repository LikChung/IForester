#!/usr/bin/env bash
# validate-posts.sh — 校验所有"已发布"文章的 front matter 与图片引用。
# published: false 的草稿直接跳过，随便写不拦你；改成 true 的那一刻起才被检查。
# 在 CI 里于 build 之前运行；也可本地手动：bash .github/validate-posts.sh
# 约定：任何一个 ERROR 都让脚本以非零退出（CI 标红、部署中止，线上保持上一版）。
set -uo pipefail

fail=0
checked=0
err() { printf 'ERROR: %s\n' "$*" >&2; fail=1; }

for f in diary/_posts/*.md note/_posts/*.md _posts/*.md; do
  [ -f "$f" ] || continue
  raw="$(tr -d '\r' < "$f")"

  # 无 front matter 直接报错；有则取出 front matter 块
  if [ "$(printf '%s\n' "$raw" | head -n1)" != '---' ]; then
    err "$f：缺少 YAML front matter"
    continue
  fi
  fm="$(printf '%s\n' "$raw" | awk 'NR==1{next} $0=="---"{exit} {print}')"

  # 草稿（published: false）跳过全部检查
  if printf '%s\n' "$fm" | grep -qE '^published:[[:space:]]*false'; then continue; fi
  checked=$((checked + 1))

  # ---- front matter 必填与占位符 ----
  if ! printf '%s\n' "$fm" | grep -qE '^title:[[:space:]]*\S'; then
    err "$f：front matter 缺少 title"
  elif printf '%s\n' "$fm" | grep -qE '^title:[[:space:]]*TITLE[[:space:]]*$'; then
    err "$f：title 还是占位符 TITLE"
  elif printf '%s\n' "$fm" | grep -qE '^title:[[:space:]]*[0-9]{4}-[0-9]{2}-[0-9]{2}'; then
    err "$f：title 还带着文件名日期前缀（模板 {{title}} 替换后请手动改）"
  fi
  printf '%s\n' "$fm" | grep -q '一至两句摘要' && err "$f：description 还是模板占位文字"

  # ---- 正文禁忌 ----
  printf '%s\n' "$raw" | grep -q '\[\[' && err "$f：含 Obsidian 双链 [[...]]，站点无法渲染，请改成普通 Markdown 链接"
  printf '%s\n' "$raw" | grep -q '发布前删掉本注释' && err "$f：残留旧模板的 HTML 注释，请删除"
  printf '%s\n' "$raw" | grep -qE '\]\((\./)?assets/' && err "$f：图片链接缺前导斜杠（应为 ](/assets/... ），线上会 404"

  # ---- 图片存在性（front matter image + 正文引用） ----
  fmimg="$(printf '%s\n' "$fm" | sed -n -E 's/^image:[[:space:]]*(\/assets\/.+)$/\1/p' | sed -E 's/[[:space:]]+$//')"
  if [ -n "$fmimg" ]; then
    rel="${fmimg#/}"; rel="${rel//%20/ }"
    [ -f "$rel" ] || err "$f：封面图不存在：$fmimg"
  fi
  for img in $(printf '%s\n' "$raw" | grep -oE '\]\(/assets/[^)[:space:]]+' | sed 's/^](//'); do
    rel="${img#/}"; rel="${rel//%20/ }"
    [ -f "$rel" ] || err "$f：引用的图片不存在：$img"
  done

  # ---- slug 约定：日期 + 纯 ASCII ----
  slug="$(basename "$f" .md | sed -E 's/^[0-9]{4}-[0-9]{2}-[0-9]{2}[-[:space:]]*//')"
  if printf '%s' "$slug" | LC_ALL=C grep -q '[^ -~]'; then
    err "$f：slug 含非 ASCII 字符，URL 会被转义成乱码：$slug"
  fi
done

if [ "$fail" -eq 0 ]; then
  printf 'validate-posts: OK（%s 篇已发布文章全部通过）\n' "$checked"
else
  printf 'validate-posts: FAILED\n' >&2
  exit 1
fi
