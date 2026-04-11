// Copyright (c) 2020 Florian Klampfer <https://qwtel.com/>
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <http://www.gnu.org/licenses/>.

// ⚡️ DANGER ZONE ⚡️
// ================
// 

// The shell cache keeps "landmark" resources, like CSS and JS, web fonts, etc.
// which won't change between content updates.
// 
// 
const SHELL_CACHE = "shell-9.1.6--v13--sw/";

// A separate assets cache that won't be invalidated when there's a newer version of Hydejack.
// NOTE: Whenever you make changes to any of the files in yor `assets` folder,
//       increase the cache number, otherwise the changes will *never* be visible to returning visitors.
const ASSETS_CACHE = "assets--v13--sw/";

// The cache for regular content, which will be invalidated every time you make a new build.
const CONTENT_CACHE = "content--2026-04-11T15:53:25+00:00--sw/";

// A URL search parameter you can add to external assets to cache them in the service worker.
const SW_CACHE_SEARCH_PARAM = "sw-cache";
const NO_CACHE_SEARCH_PARAM = "no-cache";

// The regular expression used to find URLs in webfont style sheets.
const RE_CSS_URL = /url\s*\(['"]?(([^'"\\]|\\.)*)['"]?\)/u;

const ICON_FONT = "/assets/icomoon/style.css";
const KATEX_FONT = "/assets/bower_components/katex/dist/katex.min.css";

// 
// 
const GOOGLE_FONTS = "https://fonts.googleapis.com/css?family=Roboto+Slab:700%7CNoto+Sans:400,400i,700,700i&display=swap";
// 

const SHELL_FILES = [
  "/assets/css/hydejack-9.1.6.css",
  "/assets/js/service-worker.js",
];

const STATIC_FILES = [
  /**/"/README.md",
  /**/"/assets/deco/logo-texture.png",
  /**/"/assets/deco/logo.png",
  /**/"/assets/deco/my_blog.jpg",
  /**/"/assets/deco/sidebar-bg.jpg",
  /**/"/assets/icons/favicon.ico",
  /**/"/assets/icons/icon-128x128.png",
  /**/"/assets/icons/icon-144x144.png",
  /**/"/assets/icons/icon-152x152.png",
  /**/"/assets/icons/icon-192x192.png",
  /**/"/assets/icons/icon-384x384.png",
  /**/"/assets/icons/icon-512x512.png",
  /**/"/assets/icons/icon-72x72.png",
  /**/"/assets/icons/icon-96x96.png",
  /**/"/assets/img/2021%20spring%20festival.jpg",
  /**/"/assets/img/Kwun%20Tong.jpg",
  /**/"/assets/img/My%20arch%20linux.jpg",
  /**/"/assets/img/Norwegian%20wood.jpg",
  /**/"/assets/img/Pasted%20image%2020260330001823.png",
  /**/"/assets/img/Railway%20house.jpg",
  /**/"/assets/img/Relationship.jpg",
  /**/"/assets/img/anna.jpg",
  /**/"/assets/img/black%20swan.jpg",
  /**/"/assets/img/broken%20bear.jpg",
  /**/"/assets/img/cmd%20of%20firewalld.jpg",
  /**/"/assets/img/dark%20sea.jpeg",
  /**/"/assets/img/days%20in%20quarantine.jpg",
  /**/"/assets/img/desktop.jpg",
  /**/"/assets/img/dreams.jpg",
  /**/"/assets/img/farewell%20tsingtao.jpg",
  /**/"/assets/img/ferry.jpg",
  /**/"/assets/img/intimate.jpg",
  /**/"/assets/img/labyrinth.jpg",
  /**/"/assets/img/lonely%20sea.jpg",
  /**/"/assets/img/mask.jpg",
  /**/"/assets/img/new%20journey.jpg",
  /**/"/assets/img/reset%20macos.jpg",
  /**/"/assets/img/ssh%20login.jpg",
  /**/"/assets/img/the%20last%20conversation.jpg",
  /**/"/assets/img/trivia.jpg",
  /**/"/assets/img/unmaintainable.jpg",
  /**/"/docs/2/index.html",
  /**/"/docs/3/index.html",
  /**/"/docs/4/index.html",
  /**/"/docs/404.html",
  /**/"/docs/CNAME",
  /**/"/docs/about/index.html",
  /**/"/docs/archive/index.html",
  /**/"/docs/assets/bower.json",
  /**/"/docs/assets/bower_components/MathJax/LICENSE",
  /**/"/docs/assets/bower_components/MathJax/bower.json",
  /**/"/docs/assets/bower_components/MathJax/composer.json",
  /**/"/docs/assets/bower_components/MathJax/es5/a11y/assistive-mml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/a11y/complexity.js",
  /**/"/docs/assets/bower_components/MathJax/es5/a11y/explorer.js",
  /**/"/docs/assets/bower_components/MathJax/es5/a11y/semantic-enrich.js",
  /**/"/docs/assets/bower_components/MathJax/es5/adaptors/liteDOM.js",
  /**/"/docs/assets/bower_components/MathJax/es5/core.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/asciimath.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/mml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/mml/entities.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex-base.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex-full.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/action.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/all-packages.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/ams.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/amscd.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/autoload.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/bbox.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/boldsymbol.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/braket.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/bussproofs.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/cancel.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/color.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/colorV2.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/configMacros.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/enclose.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/extpfeil.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/html.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/mhchem.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/newcommand.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/noerrors.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/noundefined.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/physics.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/require.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/tagFormat.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/textmacros.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/unicode.js",
  /**/"/docs/assets/bower_components/MathJax/es5/input/tex/extensions/verb.js",
  /**/"/docs/assets/bower_components/MathJax/es5/latest.js",
  /**/"/docs/assets/bower_components/MathJax/es5/loader.js",
  /**/"/docs/assets/bower_components/MathJax/es5/mml-chtml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/mml-svg.js",
  /**/"/docs/assets/bower_components/MathJax/es5/node-main.js",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/tex.js",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_AMS-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Bold.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Fraktur-Bold.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Fraktur-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Bold.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Italic.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-BoldItalic.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-Italic.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Bold.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Italic.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Script-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size1-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size2-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size3-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size4-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Typewriter-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Vector-Bold.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Vector-Regular.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Zero.woff",
  /**/"/docs/assets/bower_components/MathJax/es5/output/svg.js",
  /**/"/docs/assets/bower_components/MathJax/es5/output/svg/fonts/tex.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/de.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/en.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/es.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/fr.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/mathmaps_ie.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/mathmaps/nemeth.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/sre-node.js",
  /**/"/docs/assets/bower_components/MathJax/es5/sre/sre_browser.js",
  /**/"/docs/assets/bower_components/MathJax/es5/startup.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-chtml-full.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-chtml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-mml-chtml.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-mml-svg.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-svg-full.js",
  /**/"/docs/assets/bower_components/MathJax/es5/tex-svg.js",
  /**/"/docs/assets/bower_components/MathJax/es5/ui/menu.js",
  /**/"/docs/assets/bower_components/MathJax/es5/ui/safe.js",
  /**/"/docs/assets/bower_components/MathJax/package.json",
  /**/"/docs/assets/bower_components/html5shiv/Gruntfile.js",
  /**/"/docs/assets/bower_components/html5shiv/bower.json",
  /**/"/docs/assets/bower_components/html5shiv/dist/html5shiv-printshiv.js",
  /**/"/docs/assets/bower_components/html5shiv/dist/html5shiv-printshiv.min.js",
  /**/"/docs/assets/bower_components/html5shiv/dist/html5shiv.js",
  /**/"/docs/assets/bower_components/html5shiv/dist/html5shiv.min.js",
  /**/"/docs/assets/bower_components/html5shiv/package.json",
  /**/"/docs/assets/bower_components/katex/LICENSE",
  /**/"/docs/assets/bower_components/katex/bower.json",
  /**/"/docs/assets/bower_components/katex/dist/contrib/auto-render.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/auto-render.min.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/auto-render.mjs",
  /**/"/docs/assets/bower_components/katex/dist/contrib/copy-tex.css",
  /**/"/docs/assets/bower_components/katex/dist/contrib/copy-tex.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/copy-tex.min.css",
  /**/"/docs/assets/bower_components/katex/dist/contrib/copy-tex.min.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/copy-tex.mjs",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mathtex-script-type.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mathtex-script-type.min.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mathtex-script-type.mjs",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mhchem.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mhchem.min.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/mhchem.mjs",
  /**/"/docs/assets/bower_components/katex/dist/contrib/render-a11y-string.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/render-a11y-string.min.js",
  /**/"/docs/assets/bower_components/katex/dist/contrib/render-a11y-string.mjs",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.ttf",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.woff",
  /**/"/docs/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.woff2",
  /**/"/docs/assets/bower_components/katex/dist/katex.css",
  /**/"/docs/assets/bower_components/katex/dist/katex.js",
  /**/"/docs/assets/bower_components/katex/dist/katex.min.css",
  /**/"/docs/assets/bower_components/katex/dist/katex.min.js",
  /**/"/docs/assets/bower_components/katex/dist/katex.mjs",
  /**/"/docs/assets/bower_components/katex/docs/cli.md.template",
  /**/"/docs/assets/bower_components/katex/flow-typed/npm/jest_v24.x.x.js",
  /**/"/docs/assets/bower_components/katex/yarn.lock",
  /**/"/docs/assets/css/hydejack-9.1.6.css",
  /**/"/docs/assets/css/hydejack-9.2.0.css",
  /**/"/docs/assets/deco/logo-texture.png",
  /**/"/docs/assets/deco/logo.png",
  /**/"/docs/assets/deco/my_blog.jpg",
  /**/"/docs/assets/deco/sidebar-bg.jpg",
  /**/"/docs/assets/icomoon/fonts/icomoon.eot",
  /**/"/docs/assets/icomoon/fonts/icomoon.svg",
  /**/"/docs/assets/icomoon/fonts/icomoon.ttf",
  /**/"/docs/assets/icomoon/fonts/icomoon.woff",
  /**/"/docs/assets/icomoon/selection.json",
  /**/"/docs/assets/icomoon/style.css",
  /**/"/docs/assets/icons/favicon.ico",
  /**/"/docs/assets/icons/icon-128x128.png",
  /**/"/docs/assets/icons/icon-144x144.png",
  /**/"/docs/assets/icons/icon-152x152.png",
  /**/"/docs/assets/icons/icon-192x192.png",
  /**/"/docs/assets/icons/icon-384x384.png",
  /**/"/docs/assets/icons/icon-512x512.png",
  /**/"/docs/assets/icons/icon-72x72.png",
  /**/"/docs/assets/icons/icon-96x96.png",
  /**/"/docs/assets/img/2021%20spring%20festival.jpg",
  /**/"/docs/assets/img/Kwun%20Tong.jpg",
  /**/"/docs/assets/img/My%20arch%20linux.jpg",
  /**/"/docs/assets/img/Norwegian%20wood.jpg",
  /**/"/docs/assets/img/Pasted%20image%2020260330001823.png",
  /**/"/docs/assets/img/Railway%20house.jpg",
  /**/"/docs/assets/img/Relationship.jpg",
  /**/"/docs/assets/img/anna.jpg",
  /**/"/docs/assets/img/black%20swan.jpg",
  /**/"/docs/assets/img/broken%20bear.jpg",
  /**/"/docs/assets/img/cmd%20of%20firewalld.jpg",
  /**/"/docs/assets/img/dark%20sea.jpeg",
  /**/"/docs/assets/img/days%20in%20quarantine.jpg",
  /**/"/docs/assets/img/desktop.jpg",
  /**/"/docs/assets/img/dreams.jpg",
  /**/"/docs/assets/img/farewell%20tsingtao.jpg",
  /**/"/docs/assets/img/ferry.jpg",
  /**/"/docs/assets/img/intimate.jpg",
  /**/"/docs/assets/img/labyrinth.jpg",
  /**/"/docs/assets/img/logo.png",
  /**/"/docs/assets/img/lonely%20sea.jpg",
  /**/"/docs/assets/img/mask.jpg",
  /**/"/docs/assets/img/new%20journey.jpg",
  /**/"/docs/assets/img/reset%20macos.jpg",
  /**/"/docs/assets/img/sidebar-bg.jpg",
  /**/"/docs/assets/img/ssh%20login.jpg",
  /**/"/docs/assets/img/swipe.svg",
  /**/"/docs/assets/img/the%20last%20conversation.jpg",
  /**/"/docs/assets/img/trivia.jpg",
  /**/"/docs/assets/img/unmaintainable.jpg",
  /**/"/docs/assets/js/0-hydejack-9.1.6.worker.js",
  /**/"/docs/assets/js/0-hydejack-9.2.0.worker.js",
  /**/"/docs/assets/js/LEGACY-0-hydejack-9.1.6.worker.js",
  /**/"/docs/assets/js/LEGACY-0-hydejack-9.2.0.worker.js",
  /**/"/docs/assets/js/LEGACY-clap-button-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-clap-button-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-drawer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-drawer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-fetch-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-fetch-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-navbar-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-navbar-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-resize-observer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-resize-observer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-shadydom-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-shadydom-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-toc-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-toc-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~clap-button-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~clap-button-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer~push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer~push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer~push-state~search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~drawer~push-state~search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~fetch-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~fetch-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~intersection-observer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~intersection-observer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~shadydom-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~shadydom-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~webanimations-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~webanimations-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-vendors~webcomponents-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-vendors~webcomponents-hydejack-9.2.0.js",
  /**/"/docs/assets/js/LEGACY-webcomponents-hydejack-9.1.6.js",
  /**/"/docs/assets/js/LEGACY-webcomponents-hydejack-9.2.0.js",
  /**/"/docs/assets/js/clap-button-hydejack-9.1.6.js",
  /**/"/docs/assets/js/clap-button-hydejack-9.2.0.js",
  /**/"/docs/assets/js/drawer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/drawer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/fetch-hydejack-9.1.6.js",
  /**/"/docs/assets/js/fetch-hydejack-9.2.0.js",
  /**/"/docs/assets/js/hydejack-9.1.6.js",
  /**/"/docs/assets/js/hydejack-9.2.0.js",
  /**/"/docs/assets/js/navbar-hydejack-9.1.6.js",
  /**/"/docs/assets/js/navbar-hydejack-9.2.0.js",
  /**/"/docs/assets/js/push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/resize-observer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/resize-observer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/service-worker.js",
  /**/"/docs/assets/js/shadydom-hydejack-9.1.6.js",
  /**/"/docs/assets/js/shadydom-hydejack-9.2.0.js",
  /**/"/docs/assets/js/sw.js",
  /**/"/docs/assets/js/toc-hydejack-9.1.6.js",
  /**/"/docs/assets/js/toc-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~clap-button-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~clap-button-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~drawer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~drawer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~drawer~push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~drawer~push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~drawer~push-state~search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~drawer~push-state~search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~fetch-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~fetch-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~intersection-observer-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~intersection-observer-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~push-state-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~push-state-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~search-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~search-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~shadydom-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~shadydom-hydejack-9.2.0.js",
  /**/"/docs/assets/js/vendors~webanimations-hydejack-9.1.6.js",
  /**/"/docs/assets/js/vendors~webanimations-hydejack-9.2.0.js",
  /**/"/docs/assets/js/webcomponents-hydejack-9.1.6.js",
  /**/"/docs/assets/js/webcomponents-hydejack-9.2.0.js",
  /**/"/docs/assets/resume.json",
  /**/"/docs/assets/site.webmanifest",
  /**/"/docs/assets/sitedata.json",
  /**/"/docs/assets/version.json",
  /**/"/docs/diary/2020-10-04-farewell-tsingtao/index.html",
  /**/"/docs/diary/2020-10-29-days-in-quarantine/index.html",
  /**/"/docs/diary/2020-11-03-only-you-can-hear/index.html",
  /**/"/docs/diary/2021-01-24-trivia/index.html",
  /**/"/docs/diary/2021-02-15-2021-spring-festival/index.html",
  /**/"/docs/diary/2022-02-19-Plague/index.html",
  /**/"/docs/diary/2022-03-05-Free-again/index.html",
  /**/"/docs/diary/2022-03-20-until-your-heart-breaks/index.html",
  /**/"/docs/diary/2022-03-23-fragments/index.html",
  /**/"/docs/diary/2022-04-21-I-just-don't-belong-here/index.html",
  /**/"/docs/diary/2022-05-07-Self-deception/index.html",
  /**/"/docs/diary/2023-08-02-Migration-to-arch-linux/index.html",
  /**/"/docs/diary/2024-12-26-The-Graduate-is-just-a-suck-movie/index.html",
  /**/"/docs/diary/2025-12-17-A-New-Journey/index.html",
  /**/"/docs/diary/2025-12-17-New-Journey/index.html",
  /**/"/docs/diary/2026-03-17-Dreams/index.html",
  /**/"/docs/diary/2026-04-07-Answer-to-the-air/index.html",
  /**/"/docs/diary/index.html",
  /**/"/docs/feed.xml",
  /**/"/docs/index.html",
  /**/"/docs/note/2020-10-15-cmd-of-firewalld/index.html",
  /**/"/docs/note/2020-10-17-ssh-login/index.html",
  /**/"/docs/note/2021-02-04-Reset-MacOS/index.html",
  /**/"/docs/note/2022-03-15-Living-sacrifice/index.html",
  /**/"/docs/note/2022-03-29-Chengpeng-Li/index.html",
  /**/"/docs/note/2022-04-04-Shuimuding/index.html",
  /**/"/docs/note/2022-04-04-Yi-Lei/index.html",
  /**/"/docs/note/2022-05-17-Do-we-need-sincerity/index.html",
  /**/"/docs/note/2022-05-25-Unmaintainable/index.html",
  /**/"/docs/note/2022-06-02-Intimate/index.html",
  /**/"/docs/note/2022-06-23-Socially-insecure/index.html",
  /**/"/docs/note/2022-07-06-Random-thoughts/index.html",
  /**/"/docs/note/2022-08-02-Intimacy/index.html",
  /**/"/docs/note/2023-03-02-My-cheesecake-shaped-poverty/index.html",
  /**/"/docs/note/2023-03-02-Norwegian-wood/index.html",
  /**/"/docs/note/2023-10-05-Install-miniOS-on-vmware/index.html",
  /**/"/docs/note/2024-03-01-Chandler's-method/index.html",
  /**/"/docs/note/2024-08-15-Untitled-for-the-future/index.html",
  /**/"/docs/note/index.html",
  /**/"/docs/package-lock.json",
  /**/"/docs/package.json",
  /**/"/docs/robots.txt",
  /**/"/docs/sitemap.xml",
  /**/"/package-lock.json",
  /**/"/package.json",
  /**/"/assets/bower.json",
  /**/"/assets/bower_components/MathJax/.bower.json",
  /**/"/assets/bower_components/MathJax/LICENSE",
  /**/"/assets/bower_components/MathJax/bower.json",
  /**/"/assets/bower_components/MathJax/composer.json",
  /**/"/assets/bower_components/MathJax/es5/a11y/assistive-mml.js",
  /**/"/assets/bower_components/MathJax/es5/a11y/complexity.js",
  /**/"/assets/bower_components/MathJax/es5/a11y/explorer.js",
  /**/"/assets/bower_components/MathJax/es5/a11y/semantic-enrich.js",
  /**/"/assets/bower_components/MathJax/es5/adaptors/liteDOM.js",
  /**/"/assets/bower_components/MathJax/es5/core.js",
  /**/"/assets/bower_components/MathJax/es5/input/asciimath.js",
  /**/"/assets/bower_components/MathJax/es5/input/mml/entities.js",
  /**/"/assets/bower_components/MathJax/es5/input/mml.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/action.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/all-packages.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/ams.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/amscd.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/autoload.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/bbox.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/boldsymbol.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/braket.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/bussproofs.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/cancel.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/color.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/colorV2.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/configMacros.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/enclose.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/extpfeil.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/html.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/mhchem.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/newcommand.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/noerrors.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/noundefined.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/physics.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/require.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/tagFormat.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/textmacros.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/unicode.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex/extensions/verb.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex-base.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex-full.js",
  /**/"/assets/bower_components/MathJax/es5/input/tex.js",
  /**/"/assets/bower_components/MathJax/es5/latest.js",
  /**/"/assets/bower_components/MathJax/es5/loader.js",
  /**/"/assets/bower_components/MathJax/es5/mml-chtml.js",
  /**/"/assets/bower_components/MathJax/es5/mml-svg.js",
  /**/"/assets/bower_components/MathJax/es5/node-main.js",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/tex.js",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_AMS-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Bold.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Calligraphic-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Fraktur-Bold.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Fraktur-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Bold.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Italic.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Main-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-BoldItalic.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-Italic.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Math-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Bold.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Italic.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_SansSerif-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Script-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size1-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size2-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size3-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Size4-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Typewriter-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Vector-Bold.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Vector-Regular.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2/MathJax_Zero.woff",
  /**/"/assets/bower_components/MathJax/es5/output/chtml.js",
  /**/"/assets/bower_components/MathJax/es5/output/svg/fonts/tex.js",
  /**/"/assets/bower_components/MathJax/es5/output/svg.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/de.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/en.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/es.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/fr.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/mathmaps_ie.js",
  /**/"/assets/bower_components/MathJax/es5/sre/mathmaps/nemeth.js",
  /**/"/assets/bower_components/MathJax/es5/sre/sre-node.js",
  /**/"/assets/bower_components/MathJax/es5/sre/sre_browser.js",
  /**/"/assets/bower_components/MathJax/es5/startup.js",
  /**/"/assets/bower_components/MathJax/es5/tex-chtml-full.js",
  /**/"/assets/bower_components/MathJax/es5/tex-chtml.js",
  /**/"/assets/bower_components/MathJax/es5/tex-mml-chtml.js",
  /**/"/assets/bower_components/MathJax/es5/tex-mml-svg.js",
  /**/"/assets/bower_components/MathJax/es5/tex-svg-full.js",
  /**/"/assets/bower_components/MathJax/es5/tex-svg.js",
  /**/"/assets/bower_components/MathJax/es5/ui/menu.js",
  /**/"/assets/bower_components/MathJax/es5/ui/safe.js",
  /**/"/assets/bower_components/MathJax/package.json",
  /**/"/assets/bower_components/html5shiv/.bower.json",
  /**/"/assets/bower_components/html5shiv/Gruntfile.js",
  /**/"/assets/bower_components/html5shiv/bower.json",
  /**/"/assets/bower_components/html5shiv/dist/html5shiv-printshiv.js",
  /**/"/assets/bower_components/html5shiv/dist/html5shiv-printshiv.min.js",
  /**/"/assets/bower_components/html5shiv/dist/html5shiv.js",
  /**/"/assets/bower_components/html5shiv/dist/html5shiv.min.js",
  /**/"/assets/bower_components/html5shiv/package.json",
  /**/"/assets/bower_components/katex/.bower.json",
  /**/"/assets/bower_components/katex/LICENSE",
  /**/"/assets/bower_components/katex/bower.json",
  /**/"/assets/bower_components/katex/dist/contrib/auto-render.js",
  /**/"/assets/bower_components/katex/dist/contrib/auto-render.min.js",
  /**/"/assets/bower_components/katex/dist/contrib/auto-render.mjs",
  /**/"/assets/bower_components/katex/dist/contrib/copy-tex.css",
  /**/"/assets/bower_components/katex/dist/contrib/copy-tex.js",
  /**/"/assets/bower_components/katex/dist/contrib/copy-tex.min.css",
  /**/"/assets/bower_components/katex/dist/contrib/copy-tex.min.js",
  /**/"/assets/bower_components/katex/dist/contrib/copy-tex.mjs",
  /**/"/assets/bower_components/katex/dist/contrib/mathtex-script-type.js",
  /**/"/assets/bower_components/katex/dist/contrib/mathtex-script-type.min.js",
  /**/"/assets/bower_components/katex/dist/contrib/mathtex-script-type.mjs",
  /**/"/assets/bower_components/katex/dist/contrib/mhchem.js",
  /**/"/assets/bower_components/katex/dist/contrib/mhchem.min.js",
  /**/"/assets/bower_components/katex/dist/contrib/mhchem.mjs",
  /**/"/assets/bower_components/katex/dist/contrib/render-a11y-string.js",
  /**/"/assets/bower_components/katex/dist/contrib/render-a11y-string.min.js",
  /**/"/assets/bower_components/katex/dist/contrib/render-a11y-string.mjs",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_AMS-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Bold.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Caligraphic-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Bold.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Fraktur-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Bold.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-BoldItalic.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Italic.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Main-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-BoldItalic.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Math-Italic.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Bold.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Italic.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_SansSerif-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Script-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size1-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size2-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size3-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Size4-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.ttf",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.woff",
  /**/"/assets/bower_components/katex/dist/fonts/KaTeX_Typewriter-Regular.woff2",
  /**/"/assets/bower_components/katex/dist/katex.css",
  /**/"/assets/bower_components/katex/dist/katex.js",
  /**/"/assets/bower_components/katex/dist/katex.min.css",
  /**/"/assets/bower_components/katex/dist/katex.min.js",
  /**/"/assets/bower_components/katex/dist/katex.mjs",
  /**/"/assets/bower_components/katex/flow-typed/npm/jest_v24.x.x.js",
  /**/"/assets/bower_components/katex/yarn.lock",
  /**/"/assets/icomoon/fonts/icomoon.eot",
  /**/"/assets/icomoon/fonts/icomoon.svg",
  /**/"/assets/icomoon/fonts/icomoon.ttf",
  /**/"/assets/icomoon/fonts/icomoon.woff",
  /**/"/assets/icomoon/selection.json",
  /**/"/assets/icomoon/style.css",
  /**/"/assets/img/logo.png",
  /**/"/assets/img/sidebar-bg.jpg",
  /**/"/assets/img/swipe.svg",
  /**/"/assets/js/0-hydejack-9.1.6.worker.js",
  /**/"/assets/js/0-hydejack-9.2.0.worker.js",
  /**/"/assets/js/LEGACY-0-hydejack-9.1.6.worker.js",
  /**/"/assets/js/LEGACY-0-hydejack-9.2.0.worker.js",
  /**/"/assets/js/LEGACY-clap-button-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-clap-button-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-drawer-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-drawer-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-fetch-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-fetch-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-navbar-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-navbar-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-push-state-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-push-state-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-resize-observer-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-resize-observer-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-search-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-search-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-shadydom-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-shadydom-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-toc-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-toc-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~clap-button-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~clap-button-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~drawer-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~drawer-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~drawer~push-state-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~drawer~push-state-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~drawer~push-state~search-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~drawer~push-state~search-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~fetch-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~fetch-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~intersection-observer-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~intersection-observer-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~push-state-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~push-state-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~search-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~search-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~shadydom-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~shadydom-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~webanimations-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~webanimations-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-vendors~webcomponents-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-vendors~webcomponents-hydejack-9.2.0.js",
  /**/"/assets/js/LEGACY-webcomponents-hydejack-9.1.6.js",
  /**/"/assets/js/LEGACY-webcomponents-hydejack-9.2.0.js",
  /**/"/assets/js/clap-button-hydejack-9.1.6.js",
  /**/"/assets/js/clap-button-hydejack-9.2.0.js",
  /**/"/assets/js/drawer-hydejack-9.1.6.js",
  /**/"/assets/js/drawer-hydejack-9.2.0.js",
  /**/"/assets/js/fetch-hydejack-9.1.6.js",
  /**/"/assets/js/fetch-hydejack-9.2.0.js",
  /**/"/assets/js/hydejack-9.1.6.js",
  /**/"/assets/js/hydejack-9.2.0.js",
  /**/"/assets/js/navbar-hydejack-9.1.6.js",
  /**/"/assets/js/navbar-hydejack-9.2.0.js",
  /**/"/assets/js/push-state-hydejack-9.1.6.js",
  /**/"/assets/js/push-state-hydejack-9.2.0.js",
  /**/"/assets/js/resize-observer-hydejack-9.1.6.js",
  /**/"/assets/js/resize-observer-hydejack-9.2.0.js",
  /**/"/assets/js/search-hydejack-9.1.6.js",
  /**/"/assets/js/search-hydejack-9.2.0.js",
  /**/"/assets/js/shadydom-hydejack-9.1.6.js",
  /**/"/assets/js/shadydom-hydejack-9.2.0.js",
  /**/"/assets/js/toc-hydejack-9.1.6.js",
  /**/"/assets/js/toc-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~clap-button-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~clap-button-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~drawer-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~drawer-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~drawer~push-state-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~drawer~push-state-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~drawer~push-state~search-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~drawer~push-state~search-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~fetch-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~fetch-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~intersection-observer-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~intersection-observer-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~push-state-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~push-state-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~search-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~search-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~shadydom-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~shadydom-hydejack-9.2.0.js",
  /**/"/assets/js/vendors~webanimations-hydejack-9.1.6.js",
  /**/"/assets/js/vendors~webanimations-hydejack-9.2.0.js",
  /**/"/assets/js/webcomponents-hydejack-9.1.6.js",
  /**/"/assets/js/webcomponents-hydejack-9.2.0.js",
  /**/"/assets/version.json",
  /**/
];

const PRE_CACHED_ASSETS = [
  '/assets/icons/favicon.ico',
  /**/"/assets/deco/sidebar-bg.jpg",/**/
  /**/"/assets/deco/logo.png",/**/
  /**/"/assets/img/swipe.svg",
  /**/
];

// Files we add on every service worker installation.
const CONTENT_FILES = [
  "/",
  "/offline.html",
  /**/
];

const SITE_URL = new URL("/", self.location);
const OFFLINE_PAGE_URL = new URL("/offline.html", self.location);

self.addEventListener("install", e => e.waitUntil(onInstall(e)));
self.addEventListener("activate", e => e.waitUntil(onActivate(e)));
self.addEventListener("fetch", e => e.respondWith(onFetch(e)));

// Takes a URL with pathname like `/foo/bar/file.txt` and returns just the dirname like `/foo/bar/`.
const dirname = ({ pathname }) => pathname.replace(/[^/]*$/, "");

function matchAll(text, regExp) {
  const globalRegExp = new RegExp(regExp, 'g'); // force global regexp to prevent infinite loop
  const matches = [];
  let lastMatch;
  while (lastMatch = globalRegExp.exec(text)) matches.push(lastMatch);
  return matches;
}

// Returns the second element of an iterable (first match in RegExp match array)
const second = ([, _]) => _;

const toAbsoluteURL = url => new URL(url, self.location);

// Creates a URL that bypasses the browser's HTTP cache by appending a random search parameter.
function noCache(url) {
  return new Request(url, { cache: 'no-store' });
}

// Removes the sw search paramter, if present.
function noSWParam(url) {
  const url2 = new URL(url);
  if (url2.searchParams.has(SW_CACHE_SEARCH_PARAM)) {
    url2.searchParams.delete(SW_CACHE_SEARCH_PARAM);
    return url2.href;
  }
  return url;
}

const warn = (e) => {
  console.warn(e);
  return new Response(e.message, { status: 500 });
}

async function getIconFontFiles() {
  const fontURLs = STATIC_FILES.filter(x => (
    x.startsWith('/assets/icomoon/fonts/') &&
    x.endsWith('.woff') 
  ));
  return [ICON_FONT, ...fontURLs];
}
 
async function getKaTeXFontFiles() {
  const fontURLs = STATIC_FILES.filter(x => (
    x.startsWith('/assets/bower_components/katex/dist/fonts/') &&
    x.endsWith('.woff2')
  ));
  return [KATEX_FONT, ...fontURLs];
}

async function getMathJaxFiles() {
  // NOTE: Removed due to MathJax' enormous size. 
  // Uncomment if you're using MathJax and don't mind forcing a 50 MB download on every visitor...
  /*
  const mathJaxFiles = STATIC_FILES.filter(x => (
    x.startsWith('/assets/bower_components/MathJax/es5/') &&
    x.endsWith('.js')
  ));
  const fontURLs = STATIC_FILES.filter(x => (
    x.startsWith('/assets/bower_components/MathJax/es5/output/chtml/fonts/woff-v2') &&
    x.endsWith('.woff')
  ));
  return [...mathJaxFiles, ...fontURLs];
  */
}

async function getGoogleFontsFiles() {
  const googleFontRes = await fetch(noCache(GOOGLE_FONTS)).catch(warn);
  if (googleFontRes.ok) {
    const text = await googleFontRes.text();
    return [GOOGLE_FONTS, ...matchAll(text, RE_CSS_URL).map(second)];
  }
  return [];
}

function addAll(cache, urls) {
  return Promise.all(
    urls.map(url => (
      fetch(noCache(toAbsoluteURL(url)))
        .then(res => cache.put(url, res))
        .catch(warn)
      )
    )
  );
}

async function cacheShell(cache) {
  const fontFiles = await Promise.all([
    getIconFontFiles(),
    /**/getGoogleFontsFiles(),/**/
    /**/getKaTeXFontFiles(),/**/
    /**/
  ]);

  const jsFiles = STATIC_FILES.filter(url => (
    url.startsWith('/assets/js/') &&
    url.endsWith('.js') && !url.includes('LEGACY')
  ));

  const urls = SHELL_FILES.concat(jsFiles, ...fontFiles).filter(x => !!x);
  return addAll(cache, urls);
}

async function cacheAssets(cache) {
  const urls = PRE_CACHED_ASSETS.filter(x => !!x);
  return addAll(cache, urls);
}

async function cacheContent(cache) {
  const urls = CONTENT_FILES.filter(x => !!x);
  return addAll(cache, urls);
}

async function preCache() {
  const keys = await caches.keys();

  if (keys.includes(SHELL_CACHE) && keys.includes(ASSETS_CACHE)) {
    const contentCache = await caches.open(CONTENT_CACHE);
    return cacheContent(contentCache);
  } else {
    const [shellCache, assetsCache, contentCache] = await Promise.all([
      caches.open(SHELL_CACHE),
      caches.open(ASSETS_CACHE),
      caches.open(CONTENT_CACHE),
    ]);
    return Promise.all([
      cacheShell(shellCache),
      cacheAssets(assetsCache),
      cacheContent(contentCache),
    ]);
  }
}

async function onInstall() {
  await preCache();
  return self.skipWaiting();
}

const isSameSite = ({ origin, pathname }) => origin === SITE_URL.origin && pathname.startsWith(SITE_URL.pathname);
const isAsset = ({ pathname }) => pathname.startsWith("/assets");
const hasSWParam = ({ searchParams }) => searchParams.has(SW_CACHE_SEARCH_PARAM);
const hasNoCacheParam = ({ searchParams }) => searchParams.has(NO_CACHE_SEARCH_PARAM);
const isGoogleFonts = ({ hostname }) => hostname === 'fonts.googleapis.com' || hostname === 'fonts.gstatic.com'

async function cacheResponse(cacheName, req, res) {
  const cache = await caches.open(cacheName);
  return cache.put(req, res);
}

async function onActivate() {
  await self.clients.claim();

  const keys = await caches.keys();

  return Promise.all(
    keys
      // Only consider caches created by this baseurl, i.e. allow multiple Hydejack installations on same domain.
      .filter(key => key.endsWith("sw/"))
      // Delete old caches
      .filter(key => key !== SHELL_CACHE && key !== ASSETS_CACHE && key !== CONTENT_CACHE)
      .map(key => caches.delete(key))
  );
}

const NEVER = new Promise(() => {});

// Returns the first promise that resolves with non-nullish value,
// or `undefined` if all promises resolve with a nullish value.
// Note that this inherits the behavior of `Promise.race`,
// where the returned promise rejects as soon as one input promise rejects.
async function raceTruthy(iterable) {
  const ps = [...iterable].map(_ => Promise.resolve(_));
  let { length } = ps;
  const continueWhenNullish = value => value != null
    ? value
    : --length > 0
      ? NEVER
      : undefined;
  return Promise.race(ps.map(p => p.then(continueWhenNullish)));
}

async function fromNetwork(url, ...args) {
  const cacheName = isAsset(url) || hasSWParam(url) ? ASSETS_CACHE : CONTENT_CACHE;
  return fetchAndCache(cacheName, url, ...args);
}

async function fetchAndCache(cacheName, url, request, e) {
  const response = await fetch(noCache(noSWParam(url)));
  if (response.ok) e.waitUntil(cacheResponse(cacheName, request, response.clone()));
  return response;
}

async function onFetch(e) {
  const { request } = e;
  const url = new URL(request.url);

  // Bypass
  // ------
  // Go to network for non-GET request and Google Analytics right away.
  const shouldCache = isSameSite(url) || hasSWParam(url) || isGoogleFonts(url);
  if (request.method !== "GET" || !shouldCache || hasNoCacheParam(url)) {
    return fetch(request).catch(e => Promise.reject(e));
  }

  try {
    // Caches
    // ------
    const matching = await raceTruthy([
      caches.open(SHELL_CACHE).then(c => c.match(url.href, { ignoreSearch: true })),
      caches.open(ASSETS_CACHE).then(c => c.match(url.href, { ignoreSearch: true })),
      caches.open(CONTENT_CACHE).then(c => c.match(url.href, { ignoreSearch: true })),
    ]);

    if (matching) return matching;

    // Network
    // -------
    // Got to network otherwise. Show 404 when there's a network error.
    // TODO: Use separate offline site instead of 404!?
    return await fromNetwork(url, request, e);
  } catch (err) {
    // console.error(err)
    const cache = await caches.open(CONTENT_CACHE);
    return cache.match(OFFLINE_PAGE_URL);
  }
}

// 

