# IForester.me

Hi, there!

This site is a personal blog of Jerry Chung where will serve as a diary and notebook.

The blog is powered by [Jekyll](https://jekyllrb.com/) and is based on the theme [Hydejack Pro](https://hydejack.com/).

Please give precious credits to the theme author [qwtel](https://github.com/qwtel) if you like his work.

![my_blog](/assets/deco/my_blog.jpg)

## Deployment notes

- This site is published to GitHub Pages via a **custom GitHub Actions workflow** (`.github/workflows/jekyll.yml`). In this mode the `CNAME` file in this repo is **ignored and not required** — the custom domain (`iforester.me`) is controlled from **Settings → Pages → Custom domain**, not from the repository.
- If the site ever shows a GitHub Pages "Site not found" 404 while `has_pages` is still true, re-save the custom domain in Settings → Pages (Remove → retype → Save) to restart DNS verification and TLS certificate provisioning.
- GitHub can only provision the TLS certificate if `iforester.me` DNS points **directly** to GitHub's A records (185.199.108.153/185.199.109.153/185.199.110.153/185.199.111.153) with any CDN proxy (e.g. Cloudflare's orange cloud) **off**, otherwise `Enforce HTTPS` stays unavailable.
