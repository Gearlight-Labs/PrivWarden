# Contributing to PrivacyWarden

PrivacyWarden is a data-driven Windows hardening project. Contributions should make the collection easier to review, safer to understand, and more compatible with real creator workflows.

## Source of truth

The current public source is [`collections/windows_v503.yaml`](../collections/windows_v503.yaml). Do not add new actions to the historical `collections/windows.yaml` path or to an encrypted blob. Private release and deployment files are maintained separately and must not be copied into this public repository.

Before changing a collection action, read the current reports in `docs/HARDENING_*.md` and the loader/generator implementation in the active website repository when behavior is involved. Keep the public change limited to public-safe source and documentation.

## Action requirements

Every action needs:

- a unique stable `id`;
- a human-readable `name` and specific `description`;
- a valid category and profile assignment;
- creator-compatibility notes when it can affect streaming, games, audio, video, networking, or accessibility;
- explicit Apply, Check, and Undo payloads when it is automatic; and
- a clear `manual: true` boundary when the user must perform the action themselves.

Manual-only actions must remain visible guidance. Do not fill an empty payload with an automatic mutation merely to satisfy a validator, and do not hide a command or instruction because it requires human review.

### Automatic action example

```yaml
- id: EXAMPLE01
  name: "Example reversible setting"
  description: "Explains the setting, its trade-off, and who should review it."
  category: system
  profiles:
    - recommended
  tags:
    - system
  manual: false
  apply: |
    # Idempotent PowerShell change.
  check: |
    # Read-only verification. Never mutate state here.
  undo: |
    # Restore the documented prior/default state where possible.
```

### Manual-only example

```yaml
- id: MANUAL01
  name: "Review an application privacy setting"
  description: "Open the application and confirm the privacy setting yourself."
  category: creator
  profiles:
    - streamer
  tags:
    - manual
  manual: true
  guidance: |
    # Human-readable instructions. No automatic Apply/Check/Undo mutation.
```

Use the exact field names and schema already present in the current collection. The examples above describe the boundary; copy an existing current action when adding a real change.

## Safety and creator compatibility

A hardening action must state meaningful trade-offs. Consider OBS, capture cards, microphones, cameras, virtual devices, Discord, anti-cheat, launchers, VPNs, printers, Bluetooth, remote support, accessibility, and local development.

Do not describe a profile as universally safe. Do not claim that static validation proves runtime compatibility. Avoid disabling a service or feature merely because it is uncommon; explain the dependency and the recovery path.

## Validation before opening a pull request

From a Node.js environment with the repository’s dependencies available, run the public validators against the changed collection:

```bash
node scripts/validate-reviewed-collection.mjs collections/windows_v503.yaml
node scripts/review-hardening-commands.mjs \
  collections/windows_v503.yaml /tmp/HARDENING_COMMAND_INVENTORY.md
node scripts/validate-generated-hardening-scripts.mjs \
  collections/windows_v503.yaml /tmp/HARDENING_GENERATED_SCRIPT_VALIDATION.md
```

Also run:

```bash
git diff --check
```

These checks inspect YAML and generated text. They do not execute PowerShell. Runtime testing belongs on a disposable supported Windows system, with backups and a recovery plan.

## Pull request checklist

Describe:

- what changed and why;
- whether the action is automatic or manual-only;
- the Apply, Check, and Undo behavior;
- Windows-version and application compatibility assumptions;
- creator or gaming trade-offs;
- how the change was statically validated; and
- what still requires Windows runtime testing.

Keep one coherent change per pull request. Do not include private website source, deployment scripts, credentials, storage endpoints, owner-console code, or unrelated editorial changes.
