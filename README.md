# IForester.me

Hi, there!

This site is a personal blog of Jerry Chung where will serve as a diary and notebook.

The blog is powered by [Jekyll](https://jekyllrb.com/) and is based on the theme [Hydejack Pro](https://hydejack.com/).

Please give precious credits to the theme author [qwtel](https://github.com/qwtel) if you like his work.

![my_blog](/assets/deco/my_blog.jpg)

## 写作流程

1. **起草**：在 Obsidian 里新建 `_drafts/YYYY-MM-DD-English slug.md`，用核心 Templates 插件插入 `YYYY-MM-DD-Diary` 或 `YYYY-MM-DD-Note` 模板，填好 `title`、`description`、`image` 后写正文。
2. **发布**：在仓库根目录运行（Windows 用 Git Bash，macOS/Linux 直接用终端）

   ```bash
   ./publish.sh 'YYYY-MM-DD-English slug'        # 分类自动从 front matter 推断
   ```

   脚本会：校验 front matter / 图片路径 / Obsidian 双链 → 把 `](assets/…` 改成 `](/assets/…` → 移动到 `<category>/_posts/` → commit 并 push。可用 `--dry-run` 预演、`--no-push` 只提交、`--keep` 保留草稿。
3. **验证**：push 到 `main` 自动部署；开 PR 则只做构建校验不部署，front matter 出错会在 PR 上标红。

规范：文件名用英文短 slug（URL 直接取自文件名）；图片放 `assets/img/`，正文引用必须带前导斜杠 `/assets/img/…`；文件名写未来日期即为定时发布（`future` 默认 false，需到点后重新触发一次部署，GitHub 会在仓库 60 天无活动后停用定时任务，届时手动 workflow_dispatch 即可）。

## Deployment notes

- This site is published to GitHub Pages via a **custom GitHub Actions workflow** (`.github/workflows/jekyll.yml`). In this mode the `CNAME` file in this repo is **ignored and not required** — the custom domain (`iforester.me`) is controlled from **Settings → Pages → Custom domain**, not from the repository.
- If the site ever shows a GitHub Pages "Site not found" 404 while `has_pages` is still true, re-save the custom domain in Settings → Pages (Remove → retype → Save) to restart DNS verification and TLS certificate provisioning.
- GitHub can only provision the TLS certificate if `iforester.me` DNS points **directly** to GitHub's A records (185.199.108.153/185.199.109.153/185.199.110.153/185.199.111.153) with any CDN proxy (e.g. Cloudflare's orange cloud) **off**, otherwise `Enforce HTTPS` stays unavailable.
