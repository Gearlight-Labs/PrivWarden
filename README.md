# PrivacyWarden

> Reviewed Windows hardening guidance for streamers, VTubers, gamers, and people who need to understand changes before making them.

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11-blue.svg)](https://privwarden.org)
[![Collection](https://img.shields.io/badge/Collection-v5.2.1--command--review-cyan.svg)](collections/windows_v503.yaml)
[![Reviewed actions](https://img.shields.io/badge/Reviewed%20actions-107-green.svg)](docs/HARDENING_COMMAND_INVENTORY.md)

PrivacyWarden is a data-driven hardening project. The public repository publishes the reviewed Windows collection, the static validators used to inspect it, and documentation that explains what the project can—and cannot—guarantee.

The project is designed for creators who need practical privacy and security guidance without pretending that one profile fits every computer. It is not antivirus software, a promise of anonymity, or a replacement for backups and Windows recovery options.

## Start here

1. Open the [PrivacyWarden tool](https://privwarden.org/tool) if you want the guided interface.
2. Read the [current Windows collection](collections/windows_v503.yaml) before using any generated script.
3. Review the [command inventory](docs/HARDENING_COMMAND_INVENTORY.md) and [static audit](docs/HARDENING_COLLECTION_STATIC_AUDIT.md).
4. Test on a disposable, supported Windows installation first. Keep a recovery path and record the settings you changed.
5. Use **Review**, **Check/Audit**, **Apply**, and **Undo** deliberately. Manual-only actions are guidance; they are not silently converted into automatic changes.

The collection is published as readable YAML so the hardening logic is inspectable. The repository’s JavaScript validators inspect structure and generated text; they do not execute PowerShell or change a Windows machine.

## Current reviewed collection

The active public source is [`collections/windows_v503.yaml`](collections/windows_v503.yaml), version `5.2.1-command-review`:

- 107 actions across 10 categories
- 51 automatic actions with explicit Apply, Check, and Undo payloads
- 56 manual-only actions that remain visible guidance and are not auto-applied
- 9 profiles, including creator- and gaming-oriented choices
- data-driven network warnings and conservative Windows compatibility handling

Supporting review material:

- [Collection static audit](docs/HARDENING_COLLECTION_STATIC_AUDIT.md)
- [Command inventory](docs/HARDENING_COMMAND_INVENTORY.md)
- [Generated-script validation](docs/HARDENING_GENERATED_SCRIPT_VALIDATION.md)
- [Collection validator](scripts/validate-reviewed-collection.mjs)
- [Command review script](scripts/review-hardening-commands.mjs)
- [Generated-script validator](scripts/validate-generated-hardening-scripts.mjs)

Static validation is not Windows runtime certification. Compatibility still needs testing on the supported Windows versions and hardware/software combinations relevant to a user’s setup.

## Creator compatibility

Profiles and descriptions are written with creator workflows in mind. Before applying changes, check whether a step could affect:

- OBS, capture cards, microphones, cameras, overlays, or virtual audio devices
- Discord, chat moderation, launchers, anti-cheat, game updates, or accessibility tools
- remote support, printers, shared folders, Bluetooth, VPNs, or local development
- Windows features needed by a particular game or creator application

A gaming- or creator-oriented profile is a starting point, not a compatibility guarantee. If an application stops working, use the generated Check/Audit output, review the selected action, and use Undo where the action provides a reversible path. Restore points, backups, and vendor documentation remain important.

## Review and execution model

The collection separates four user-visible decisions:

- **Review** — inspect the selected actions and their source before generating anything.
- **Check/Audit** — read current state without applying a hardening change.
- **Apply** — make only the selected automatic changes after review.
- **Undo** — run the selected reversible undo code; manual actions require the user to reverse them themselves.

Never use `irm ... | iex`, paste commands you have not reviewed, or assume that running as Administrator makes a change safe. Download the source from a trusted release or inspect the exact generated script first.

## Legacy material

This repository also contains a historical v3.x companion application and older collection-era files. They remain available for reference, but they are not the authority for the current reviewed collection. Read [`LEGACY_COMPANION.md`](LEGACY_COMPANION.md) before building or using that material. Do not use old `windows.yaml`, encrypted-blob, or tray-application instructions as a substitute for the current source above.

The private release repository may contain deployment, storage, signing, or owner-console material that is intentionally not published here. This public repository does not contain those private operational boundaries.

## Repository map

```text
collections/
  windows_v503.yaml                 current reviewed Windows source
scripts/
  validate-reviewed-collection.mjs  structural safety checks
  review-hardening-commands.mjs     command inventory and duplicate checks
  validate-generated-hardening-scripts.mjs  generated payload checks
docs/
  HARDENING_*.md                    current review reports
  CONTRIBUTING.md                   contribution and testing rules
  ARCHITECTURE.md                   source-of-truth and execution model
.github/workflows/
  validate-public-source.yml        secret-free public validation
src/                                historical companion application
```

## Contributing

Start with [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md). A collection change should explain its purpose, creator compatibility impact, Windows-version assumptions, Check behavior, and Undo behavior. Do not add credentials, private deployment details, opaque downloads, or commands that cannot be reviewed.

## Security reports

Please read [`SECURITY.md`](SECURITY.md) before reporting a vulnerability. Do not publish sensitive details in a public issue. The project is intentionally conservative about claims: a passing static check does not prove that a command is safe on every Windows installation.

## Acknowledgements

PrivacyWarden’s collection model is inspired by the readable, data-driven approach used by [privacy.sexy](https://privacy.sexy). The projects have different scopes and threat models; PrivacyWarden focuses on creator-aware Windows guidance and explicit manual boundaries.

Made by Aya Yoki (AyaYokiVT) and Gearlight Labs.

[MIT License](LICENSE)
