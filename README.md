# zola-sumi

A blog theme with clean typography, generous whitespace, and timeless simplicity for [Zola](https://www.getzola.org/).

## Features

- **Minimalist typography**: Clean `600px` reading column, left-floating uppercase sidebar navigation, classic `#ffffff` / `#000000` / `#dd0000` palette, with responsive layout on narrow screens.
- **Year-grouped archive**: Homepage and section pages automatically group posts by year.
- **Single-tag & single-category filtering**: Clicking any tag or category in `/tags/` or `/categories/` displays only the matching posts while updating the URL hash (supports direct `/tags/#Rust` links, Chinese/special characters, and browser Back/Forward).
- **Zero jQuery dependencies**: Tag cloud color gradient (`#f8e0e6` → `#ff3333`), taxonomy filtering, and `← / →` (`J / K`) keyboard post navigation are all implemented in lightweight vanilla JavaScript.
- **Built-in Zola highlighting & optional Disqus**: Configured for Zola 0.22+ Giallo syntax highlighting and optional Disqus comments.

## Preview Locally

Inside this repository:

```bash
zola serve
```

## Installation

1. Add `zola-sumi` as a theme in your Zola site:

```bash
git submodule add https://github.com/ohmycloud/zola-sumi.git themes/zola-sumi
```

2. Set `theme = "zola-sumi"` and configure taxonomies and `[extra]` in your site's `config.toml`:

```toml
base_url = "https://example.com"
title = "My Blog"
theme = "zola-sumi"
generate_feeds = true
feed_filenames = ["atom.xml"]

taxonomies = [
    { name = "categories", feed = true },
    { name = "tags", feed = true },
]

[markdown.highlighting]
theme = "github-light"

[extra]
author = "焉知非鱼"
lang = "zh-CN"
favicon = ""
google_fonts = true
posts_section = "posts"
show_post_taxonomies = false
keyboard_nav = true
disqus_shortname = ""
tag_cloud_color_start = "#f8e0e6"
tag_cloud_color_end = "#ff3333"

nav = [
    { title = "home", url = "/" },
    { title = "categories", url = "/categories/" },
    { title = "tags", url = "/tags/" },
    { title = "about", url = "/about/" },
    { title = "links", url = "/links/" },
    { title = "guestbook", url = "/guestbook/" },
]
```

3. Organize your content:

```text
content/
├── _index.md             # title = "Home"
├── about.md              # path = "about"
├── links.md              # path = "links"
├── guestbook.md          # path = "guestbook"
└── posts/
    ├── _index.md         # title = "Posts", sort_by = "date", page_template = "post.html"
    └── 2020-06-11-rust-lifetimes.md
```

## License

MIT — see [LICENSE](LICENSE).
