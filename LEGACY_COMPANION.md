# Historical material boundary

This repository now publishes the reviewed Windows collection and its public validation tooling. Older application code,
collection blobs, deployment helpers, signing/storage routines, and owner-only operational material are intentionally not
part of the public repository.

Historical references in the changelog are retained for attribution only. They are not current instructions and must not be
used as a one-command installation path. The current public source of truth is:

- [`collections/windows_v503.yaml`](collections/windows_v503.yaml) for reviewed Windows actions and their explicit
  Review, Check/Audit, Apply, and Undo metadata.
- [`scripts/validate-reviewed-collection.mjs`](scripts/validate-reviewed-collection.mjs) and the other checked-in
  validators for static review.
- [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md) and [`docs/SECURITY.md`](docs/SECURITY.md) for public use and safety
  boundaries.

Private release infrastructure, credentials, signing keys, mutable deployment state, and unpublished operational research
must remain outside this repository. Static checks do not certify Windows runtime compatibility; test changes on a
 disposable supported environment before applying them to a creator or gaming machine.
