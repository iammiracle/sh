# Asset licensing

**Status: storefront and auth are cleared; backoffice and marketing still ship
template assets. The repository is not cleared for a public release until those
are replaced or the purchase licence is confirmed to allow redistribution.**

This is an engineering inventory, not legal advice. Where a licence cannot be
established from the repository, that is stated and the asset is listed as a
blocker.

## Summary

| App | Status | Remaining template files |
|---|---|---|
| `apps/storefront` | **Cleared** | none |
| `apps/auth` | **Cleared** | none |
| `apps/backoffice` | **Blocked** | 64 files in `public/static-assets` |
| `apps/marketing` | **Blocked** | 17 files in `public/` |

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

`apps/backoffice/public/static-assets` came from the 2022 admin template. The
audit removed every file that nothing referenced, then inventoried what is left.

**Deleted (49 files, unused):** the alternate navigation/theme icons
(`avatar-*`, `collapse*`, `dashboard-*`, `orders-*`, `settings-*`, `tree-*`,
`logo-light.png`, `product.png`, `product-sm.png`), the `icons/light/*` and
`icons/overlay/*` sets, `icons/timeline/placed-dark.png`,
`icons/timeline/hand-money-icon.svg`, `auth-bg.png`, `avatar-lg.png`,
`avatar-profile.png`, demo product images (`products/1-5.png`), and unused
action icons (`delete.png`, `download.png`, `expand.png`, `language.png`,
`logout.png`, `pencil.png`, `upload.png`, `edit-light.png`).

**Remaining (64 files):** 62 UI icon PNGs plus `logo.png` and `favicon.ico`.
They are still referenced by the app:

- Sidebar and navigation: `avatar-*`, `dashboard-*`, `orders-*`, `settings-*`,
  `product-*`, `settings-md.png`, `back.png`, `right*.png`, `down.png`.
- Tables and actions: `eye.png`, `edit.png`, `remove.png`, `delete-light.png`,
  `pen.png`, `close.png`, `filter.png`, `search.png`, `light/search.png`.
- Orders and shipping: `cart.png`, `cash.png`, `truck.png`, `shipping.png`,
  `invoice.png`, `payment.png`, `sales.png`, `bill.png`,
  `icons/timeline/*-{dark,light}.png`.
- Misc: `bell-md.png`, `camera.png`, `media.png`, `gong-*.png`, `mail*.png`,
  `person-*.png`, `check-*.png`, `warn.png`, `suspend.png`, `reset.png`,
  `shield-*.png`, `light/bell.png`, `light/message.png`, `product-avatar.png`,
  `logo.png`, `favicon.ico`.

**Blocker:** these are template files. Replacing them with an MIT icon set
(Ant Design Icons is already a dependency) or confirming that the template
licence permits redistribution is required before the repository is public.

## Marketing

Same provenance. **Deleted (7 files, unused):** `icons/youtube.svg`,
`images/{one,two,three,four}.jpg`, `live-sales-1.jpg`, `live-sales-3.png`.

**Remaining (17 files):**

| File | Used by | Note |
|---|---|---|
| `icons/analytics.png`, `channel.png`, `customer-service.png`, `online-shop.png`, `seo.png`, `social-network.png`, `verified.png` | feature lists (`demo.tsx`, `pricing.tsx`) | template icon set |
| `icons/citizen.png`, `support.png` | `constants.tsx` footer cards | template icon set |
| `icons/menuIcon.svg` | `constants.tsx` | template icon |
| `about-bg.jpg` | `styles/globals.css` | demo photo |
| `images/wwd1.jpeg`, `images/wwd2.jpeg` | `whatwedo.tsx` | demo photos |
| `demo-dashboard.jpg`, `demo-img.png` | `demo.tsx` | template mockups |
| `logo.png`, `favicon.ico` | layout | project branding |

**Blocker:** the photos, mockups and icons are template demo assets. Replace
them with original media (or permissively licensed photos with a recorded
source) before publishing.

## Third-party resources loaded at runtime

These are not redistributed by this repository, so they are not blockers, but
their terms still apply when the app runs:

| Resource | Where | Licence |
|---|---|---|
| Inter, Send Flowers | backoffice `pages/_document.tsx` | Google Fonts, SIL OFL 1.1 |
| Plus Jakarta Sans | marketing `pages/_document.tsx` | Google Fonts, SIL OFL 1.1 |
| Font Awesome 5.10 CSS (Free) | backoffice `pages/_document.tsx`, cdnjs | icons CC BY 4.0, fonts SIL OFL 1.1, code MIT |
| Google Maps JavaScript API | backoffice `pages/_document.tsx` | Google Maps Platform terms; needs a restricted browser key |
| Flutterwave checkout | storefront, `checkout.flutterwave.com` | loaded only when a shopper pays |

Suggestions that are cheap to do: self-host the two Google font families
(removes a third-party request and a privacy question), and replace the
Font Awesome CDN link with the icons the app actually uses.

## Verification

```bash
# nothing from the old storefront theme should come back
git grep -niE 'evara|alithemes|fontawesome|uicons|flaticon' -- \
  ':!CHANGELOG.md' ':!docs/licensing.md' ':!README.md' \
  ':!apps/storefront/README.md'
find apps/storefront/public apps/auth/public -type f

# every remaining backoffice icon must be referenced somewhere
grep -rhoE 'static-assets/[A-Za-z0-9_./-]+' apps/backoffice \
  --include=*.tsx --include=*.ts --include=*.scss --exclude-dir=.next \
  --exclude-dir=node_modules | sort -u
find apps/backoffice/public/static-assets -type f | wc -l   # 64 today

# marketing references
grep -rnE '/icons/|/images/|about-bg|demo-dashboard|demo-img' apps/marketing \
  --include=*.tsx --include=*.css --exclude-dir=.next --exclude-dir=out
find apps/marketing/public -type f | wc -l                   # 17 today
```

If a count grows unexpectedly, or the storefront grep returns files, stop and
repeat the audit before publishing.
