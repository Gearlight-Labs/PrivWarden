# Public repository architecture

PrivacyWarden uses a readable collection model: actions are data, and the application/generator interprets that data into explicit Review, Check/Audit, Apply, and Undo experiences.

## Public authority

`collections/windows_v503.yaml` is the current public-reviewed Windows source. The public validators inspect its structure, action identifiers, command inventory, manual-only boundaries, and generated payloads. The reports under `docs/` are review artifacts, not a replacement for the YAML.

The historical v3.x files and companion application are retained for reference. They are not current authority and should not be described as the active tool.

## Action boundaries

Automatic actions must expose separate Apply, Check, and Undo code. Check is read-only. Undo is best-effort restoration based on the action’s documented state and cannot reconstruct unrelated changes made by other software or by the user.

Manual-only actions are intentionally first-class. They provide instructions and preserve the command or setting the user needs to review, but they are not automatically executed by generated scripts.

## Validation layers

The project separates:

1. schema and metadata validation;
2. duplicate-ID and command inventory review;
3. generated Apply/Check/Undo payload inspection; and
4. Windows runtime testing in a disposable supported environment.

The first three layers are static. They do not execute PowerShell and cannot certify behavior on every Windows version, driver set, game, anti-cheat system, or creator setup.

## Repository boundaries

The public repository contains source that users can inspect: the reviewed collection, static validators, reports, public documentation, and historical reference material. Private repositories may contain deployment workflows, storage/signing integration, owner-console code, or other operational material and are not mirrored here.

A public change must never require a secret, private endpoint, or unpublished deployment step to understand or validate the collection.
