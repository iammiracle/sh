# Storefront asset licence audit

**Status: NOT CLEARED for a public repository.**

`apps/storefront` started as the **Evara** e-commerce template. The theme CSS
header declares:

```text
Theme Name: Evara
Theme URI: https://evara-nextjs.vercel.app/
Author: alithemes.com
License: GNU General Public License v2 or later
```

That is a useful signal, but it is not enough to publish this checkout. A public
repository must also account for the bundled third-party assets and the terms
under which the code was purchased.

## Findings

| Item | Status / action |
|---|---|
| Evara theme CSS/JS | Header claims GPLv2+. Confirm the purchase invoice/licence permits source redistribution; keep the notice. |
| **Font Awesome 5 Pro** | **Removed.** The unused `fontawesome-all.min.css` and `fonts/awesome` Pro files were deleted; the two `fas` usages in `CartSidebar.js` now use the existing `fi-rs-*` icons. |
| Uicons / Flaticon fonts | Check the Uicons licence and attribution requirements for the included `uicons-regular-straight` files. Replace if the licence does not permit redistribution. |
| Demo images and avatars | The banner, product, avatar and category images are demo content. Replace them with original or clearly licensed images; do not rely on the theme's demo asset licence. |
| Demo copy | `about`, `privacy-policy`, `terms`, `contact` and several product descriptions still contain Evara placeholder copy and a fake Australian company/ABN. Replace before publishing. |
| Template code | The React/Next.js structure may be derived from the purchased template. Replacing images does not automatically relicense the code. If the purchase licence does not allow source redistribution, do a clean-room storefront rewrite or keep the repository private. |

## Release gate

Do not flip the repository to public until all of the following are true:

- [ ] The Evara purchase/licence explicitly allows redistribution of the source.
- [x] Font Awesome Pro files and references are removed.
- [ ] Uicons and every demo image have a recorded licence or are replaced.
- [ ] Demo copy is replaced with original store copy.
- [ ] The final tree is scanned for third-party licence files and unused vendor bundles.

The safest path to a fully public portfolio repository is a clean-room
storefront UI. It removes both the asset-licence question and the 27 MB of
unused template files; the API, domain model, and deployment work remain
unchanged.
