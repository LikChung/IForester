# IForester.me

Hi, there!

This site is a personal blog of Jerry Chung where will serve as a diary and notebook.

The blog is powered by [Jekyll](https://jekyllrb.com/) and is based on the theme [Hydejack Pro](https://hydejack.com/).

Please give precious credits to the theme author [qwtel](https://github.com/qwtel) if you like his work.

![my_blog](/assets/deco/my_blog.jpg)

## 写作流程

发布 = 一个开关 + 一个按钮，不需要命令行。

1. **写**：在 Obsidian 里打开 `diary/_posts/`（或 `note/_posts/`）中任一篇文章，Ctrl+N 新建笔记（新笔记自动落在同目录），命名为 `YYYY-MM-DD-English slug.md`，插入模板（命令面板 → Templates: Insert template）。front matter 自带 `published: false`——此时它只是草稿，完全不构建、不进列表/RSS/sitemap/搜索。
2. **发**：把 `published: false` 改成 `true`，点 VS Code 左侧源代码管理的 **Sync Changes** 按钮。完事。
3. **校验**：push 后 GitHub Actions 先跑 `validate-posts.sh`（占位 title、Obsidian 双链、图片缺前导斜杠、图片文件不存在、非 ASCII slug 等），有错会在 push/PR 上标红，线上保持上一版。想 push 前自查可本地跑 `bash .github/validate-posts.sh`。

约定：文件名即 URL，用英文短 slug；图片放 `assets/img/`，正文引用必须带前导斜杠 `/assets/img/…`；文件名写未来日期即为定时发布（到点需触发一次部署，如手动 workflow_dispatch）。模板里的提示全是 YAML 注释，永远不会出现在页面上，不用删。

## Deployment notes

- This site is published to GitHub Pages via a **custom GitHub Actions workflow** (`.github/workflows/jekyll.yml`). In this mode the `CNAME` file in this repo is **ignored and not required** — the custom domain (`iforester.me`) is controlled from **Settings → Pages → Custom domain**, not from the repository.
- If the site ever shows a GitHub Pages "Site not found" 404 while `has_pages` is still true, re-save the custom domain in Settings → Pages (Remove → retype → Save) to restart DNS verification and TLS certificate provisioning.
- GitHub can only provision the TLS certificate if `iforester.me` DNS points **directly** to GitHub's A records (185.199.108.153/185.199.109.153/185.199.110.153/185.199.111.153) with any CDN proxy (e.g. Cloudflare's orange cloud) **off**, otherwise `Enforce HTTPS` stays unavailable.
