# Xtreme Living site (live)

`site/` is the live website. The Wix site renders it through a custom element, `<xl-site>`
(source in `embed/xl-site/`, installed in the Wix site as site code), which loads
`site/index.html` from this branch and runs it in place. Push to `live-site` to update the live site:
the page refreshes within about 5 minutes; changed images and videos come through jsDelivr
(give a changed file a new name, or purge `https://purge.jsdelivr.net/gh/BecauseMarketing2025/extreme-living@live-site/site/<path>`).

Changes made for the embed (keep them when replacing `site/index.html` with a new prototype export):
- CSS `vh` units are `svh` (stable on iPhone while the browser bars move).
- Pinned (sticky) tops, pinned heights and the scroll padding add `var(--xlb,0px)`, the height of the Wix banner; `header#hdr` sits at `top: var(--xlb)`. The header height and page paddings keep plain `var(--hh)`.
- The How it works "settle" glide is off on touch screens (it fought momentum scrolling on iPhone).

To apply these edits to a new prototype export: `python3 tools/embed.py <prototype>/index.html site/index.html`.
