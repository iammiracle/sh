# Storefront asset licensing

**Status: CLEARED for a public repository.**

`apps/storefront` started as a customised copy of the **Evara** Next.js theme
sold on ThemeForest by alithemes.com. The Envato Regular License explicitly
does not permit redistributing the item, its source files, or a modified
version of it. The theme CSS also carried a GPLv2 header, but that notice did
not cover the purchased source as a whole. Publishing the checkout as it stood
would have been a licence breach.

The storefront is now an **original clean-room implementation** written for this
project. The theme code, design, demo content and bundled assets were removed,
not merely hidden or renamed. The old storefront path was also removed from git
history, so making the repository public does not republish the theme through
older commits.

> **Publish from a fresh repository.** A force-push removes the old commits from
> the branch, but hosting providers can keep unreachable objects reachable by
> SHA until they garbage-collect. Do not flip the old repository to public;
> push this clean history to a new repository and keep the old one private.

## What was removed

| Item | Resolution |
|---|---|
| Evara theme CSS, Sass, JavaScript, HTML and React components | Deleted with the old `components/`, `hooks/`, `redux/`, `util/` and `public/static-assets/` trees |
| Evara demo copy and the fake Australian company/ABN | Replaced with original About, Contact, Privacy and Terms pages driven by the store's own details |
| Evara demo images, banners, avatars and product photos | Deleted; product, logo, favicon and banner images now come from the merchant's own image host |
| **Font Awesome 5 Pro** CSS and webfonts | Deleted earlier as part of the audit |
| Uicons / Flaticon icon fonts | Deleted with the template assets; the new UI uses no icon font |
| Bootstrap, Swiper, WOW.js and other template presentation dependencies | Removed from `package.json` and the lockfile |

## What remains

- The Next.js app shell, Apollo client, GraphQL operations and page components
  in `apps/storefront` are project code, not theme code.
- Flutterwave's checkout script is loaded from `checkout.flutterwave.com` only
  when a shopper chooses to pay. It is not bundled; Flutterwave's own terms
  apply to that hosted checkout.
- Store and product images are uploaded by each merchant and are not part of
  this repository.
- The UI uses the operating system's fonts. No webfont files are shipped.
- Django's generated admin static files contain Font Awesome Free icons. They
  are build output (`apps/api/staticfiles/`), not tracked in git, and are
  licensed under Font Awesome Free.

## Other apps

The 2022 import also brought assets into the other frontends. Their status:

| App | Status |
|---|---|
| `apps/auth` | **Cleaned.** The unused dashboard slider, app-store badges, background and Twitter logo were removed, along with the duplicate landing page and the Google Fonts / Font Awesome CDN links. Only the project logo and favicon remain. |
| `apps/marketing` | **Not audited.** `public/` contains demo photos (`about-bg.jpg`, `demo-dashboard.jpg`, `images/*`, `demo-img.png`) and the page loads Plus Jakarta Sans from Google Fonts. Confirm their licences or replace them before treating the repository as fully cleared. |
| `apps/backoffice` | **Not audited.** `public/static-assets` (98 icons plus demo images) comes from the original 2022 admin template. The app also loads Google Fonts, Font Awesome 5 and Google Maps. Confirm the template licence permits redistribution, or replace the assets. |

## Verification

The repository should contain no Evara or theme assets:

```bash
git grep -niE 'evara|alithemes|fontawesome|uicons|flaticon' -- \
  ':!CHANGELOG.md' ':!docs/licensing.md' ':!README.md' \
  ':!apps/storefront/README.md'
find apps/storefront/public -type f
git log --all --oneline -- apps/storefront/public/static-assets
```

`apps/storefront/public` contains only the project's own favicon. If either
check starts returning template files again, stop and repeat the audit before
publishing.
