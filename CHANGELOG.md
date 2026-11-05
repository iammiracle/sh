# Changelog

All notable changes to SellHustle are recorded here, newest first.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Releases use [calendar versioning](https://calver.org) in the form `YYYY.MM.DD`, and each release is tagged in git as `vYYYY.MM.DD`.
If there is more than one release on the same day, add a suffix: `YYYY.MM.DD.1`.

## [Unreleased]

### Changed
- **dashboard, storefront, auth, marketing:** upgrading to Next.js 16 and React 19 *(in progress, branch `upgrade/nextjs-16`)*.
- **api:** switching from pip-tools to uv, with Python 3.15 and Django 6.1 *(in progress)*.

## [2026.11.05] - 2026-11-05

The project is brought back from the 2022 Bitbucket repositories into a single monorepo.

### Added
- Monorepo with a root `.gitignore` covering secrets, dependencies, build output, local data and OS/editor files.
- Import of the five 2022 repositories, with each folder's source commit recorded in the import commit:
  `shcustomer-backend@e899f84`, `shfrontend@daf48bc`, `shstorefront@32bbf69`, `sh-prev@0e38dd8` (branch `fixes`), `sh@0afbdcd`.
- This README and changelog.

### Changed
- Moved all apps under `apps/` and renamed them by role: `api`, `dashboard`, `storefront`, `auth`, `marketing`.
- `auth` is taken from the old `fixes` branch instead of `master`, because `master` called the `createTenant` mutation, which the backend had removed. `fixes` uses `createStore`.

### Fixed
- **api:** `settings.py` was listed in the backend's `.gitignore`, so a fresh clone could not start. It is now tracked; all secrets in it are read from environment variables.

### Security
- The old git history was **not** imported. It contains a committed Twilio credential (2022) and personal details of former contributors.

[Unreleased]: #unreleased
[2026.11.05]: #20261105---2026-11-05
