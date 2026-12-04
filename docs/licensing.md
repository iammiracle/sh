# Asset licensing

**Status: storefront, auth and backoffice are cleared. Marketing still ships
2022 template media; the owner has accepted that risk for now. Replace it
before any commercial use.**

This is an engineering inventory, not legal advice. Where a licence cannot be
established from the repository, that is stated.

## Summary

| App | Status | Notes |
|---|---|---|
| `apps/storefront` | **Cleared** | original implementation, no theme assets |
| `apps/auth` | **Cleared** | own logo and favicon only |
| `apps/backoffice` | **Cleared** | template PNG icons replaced with Ant Design Icons (MIT) |
| `apps/marketing` | **Accepted risk** | 17 template images/icons remain (see below) |

All four apps were imported from the 2022 Bitbucket import (`b9f5d6e`); that is
the provenance of every file listed as template-derived below.

## Storefront

`apps/storefront` started as a customised copy of the **Evara** Next.js theme
sold on ThemeForest by alithemes.com. The Envato Regular License does not
permit redistributing the item, its source files, or a modified version of it.
The theme CSS also carried a GPLv2 header, but that notice did not cover the
purchased source as a whole.

The app is now an original clean-room implementation. The theme code, design,
demo content and bundled assets were deleted, not renamed, and the old
storefront path was removed from git history.

> **Publish from a fresh repository.** A force-push removes the old commits
> from the branch, but hosting providers can keep unreachable objects reachable
> by SHA until they garbage-collect. Do not flip the old repository to public.

Removed: Evara CSS/Sass/JS/HTML/React components, demo copy and the fake
Australian company, demo images, Font Awesome 5 Pro CSS and webfonts, Uicons /
Flaticon icon fonts, and the template's presentation dependencies (Bootstrap,
Swiper, WOW.js).

`apps/storefront/public` now contains only `favicon.svg`.

## Auth

Cleared. The unused dashboard slider, app-store badges, background and Twitter
logo were removed, along with the duplicate landing page. `apps/auth/public`
contains only `favicon.ico`, `logo.png` and `robots.txt`.

## Backoffice

`apps/backoffice/public/static-assets` came from the 2022 admin template. It has
been removed apart from the app's own branding:

1. Assets that nothing referenced were deleted (49 files: alternate
   navigation/theme icons, `icons/light/*`, `icons/overlay/*`, demo product
   images, auth background and avatars).
2. The remaining 62 UI icon PNGs and the template's demo product photo
   (`product-avatar.png`, which also carried third-party branding) were
   deleted and every call site now renders an icon from
   `@ant-design/icons` (MIT) through `components/Common/AppIcon.tsx`.
3. The Font Awesome 5 CDN stylesheet was dropped; the 25 `fa fa-*` glyphs in
   the UI are Ant Design icons too.

`static-assets` is now 32 KB and contains `logo.png` and `favicon.ico` only.
Both are the project's own branding. The Ant Design icons inherit `color`, so
active/inactive states are styled by CSS instead of shipping two images per
icon.

## Marketing

Same 2022 provenance, still in use, **not cleared**. Seven unused files were
deleted (`icons/youtube.svg`, `images/{one,two,three,four}.jpg`,
`live-sales-1.jpg`, `live-sales-3.png`). The remaining 17:

| File | Used by | Note |
|---|---|---|
| `icons/analytics.png`, `channel.png`, `customer-service.png`, `online-shop.png`, `seo.png`, `social-network.png`, `verified.png` | feature lists (`demo.tsx`, `pricing.tsx`) | template icon set |
| `icons/citizen.png`, `support.png` | `constants.tsx` footer cards | template icon set |
| `icons/menuIcon.svg` | `constants.tsx` | template icon |
| `about-bg.jpg` | `styles/globals.css` | demo photo |
| `images/wwd1.jpeg`, `images/wwd2.jpeg` | `whatwedo.tsx` | demo photos |
| `demo-dashboard.jpg`, `demo-img.png` | `demo.tsx` | template mockups |
| `logo.png`, `favicon.ico` | layout | project branding |

The icons can move to Ant Design Icons the same way as the backoffice. The
photos and mockups need original replacements, since they cannot be substituted
with icons. Until then this is a knowingly accepted risk, not a cleared file
set.

## Third-party resources loaded at runtime

Not redistributed by this repository, so not blockers, but their terms apply
when the app runs:

| Resource | Where | Licence |
|---|---|---|
| Inter, Send Flowers | backoffice `pages/_document.tsx` | Google Fonts, SIL OFL 1.1 |
| Plus Jakarta Sans | marketing `pages/_document.tsx` | Google Fonts, SIL OFL 1.1 |
| Google Maps JavaScript API | backoffice `pages/_document.tsx` | Google Maps Platform terms; needs a restricted browser key |
| Flutterwave checkout | storefront, `checkout.flutterwave.com` | loaded only when a shopper pays |

Self-hosting the two Google font families would remove the remaining
third-party request.

## Verification

```bash
# nothing from the old storefront theme should come back
git grep -niE 'evara|alithemes|fontawesome|uicons|flaticon' -- \
  ':!CHANGELOG.md' ':!docs/licensing.md' ':!README.md' \
  ':!apps/storefront/README.md'
find apps/storefront/public apps/auth/public -type f

# the backoffice ships no template icons
find apps/backoffice/public/static-assets -type f        # logo.png, favicon.ico
grep -rn 'static-assets/icons' apps/backoffice \
  --include=*.tsx --include=*.ts --exclude-dir=.next      # no results

# marketing references
grep -rnE '/icons/|/images/|about-bg|demo-dashboard|demo-img' apps/marketing \
  --include=*.tsx --include=*.css --exclude-dir=.next --exclude-dir=out
find apps/marketing/public -type f | wc -l                # 17 today
```

If the storefront grep returns files, or the backoffice icon grep does, stop
and repeat the audit before publishing.
