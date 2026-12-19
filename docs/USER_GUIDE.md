# PrivacyWarden User Guide

PrivacyWarden is a review-first hardening tool. It can generate Windows guidance and reversible actions, but it cannot know every dependency on your computer. Read the selected source and keep a recovery path before applying changes.

## Before you start

- Use a disposable supported Windows installation for first testing.
- Create a restore point and keep a backup of important work.
- Note your OBS, audio, video, VPN, Bluetooth, printer, remote-support, accessibility, and gaming requirements.
- Do not apply a profile merely because it is larger.

## Use the guided tool

Open [privwarden.org/tool](https://privwarden.org/tool), select a profile, and inspect each selected action.

### Review

Read the action name, description, category, tags, compatibility notes, and source payload. Identify actions that could affect creator software, games, networking, or shared-device workflows.

### Check/Audit

Generate or run the read-only check path first where available. Check/Audit reports current state; it must not be treated as Apply. Some changes need a reboot before their state is visible.

### Apply

Apply only the automatic actions you understand and have tested. Run the generated script from a local file in an elevated PowerShell session when required. Never pipe an unreviewed download into an interpreter.

### Undo

Undo only covers the selected action payloads and cannot restore changes made by other software or by the user. Manual-only guidance must be reversed manually. Keep the original generated script and record the action IDs you applied.

## Manual-only guidance

Manual actions are intentionally not automated. They may involve Discord, OBS, browsers, account settings, firmware, or other application controls. The tool should show the instruction and its trade-off; you decide whether it fits your setup.

## Creator compatibility review

Before Apply, check for effects on:

- OBS scenes, plugins, capture cards, cameras, microphones, and virtual devices;
- Discord, moderation tools, browsers, launchers, and overlays;
- anti-cheat, game updates, development tools, VPNs, printers, Bluetooth, and remote support; and
- accessibility, shared-device, and family-safety features.

A streamer, VTuber, or gaming profile is a starting point—not a guarantee that every application will continue to work.

## After Apply

Reboot only when the action or Windows requires it. Run Check/Audit again and review warnings. Test streaming, calls, audio/video capture, games, VPN connectivity, printers, and other work-critical functions before using the machine normally.

## Troubleshooting

1. Record the action ID, mode, Windows version, and exact error.
2. Run Check/Audit again without making additional changes.
3. Use Undo for the affected reversible action when appropriate.
4. Restore from the restore point or backup if the system remains unsuitable.
5. Report a reproducible issue privately when it could expose a security weakness; otherwise open a focused issue with sensitive data removed.

## Offline and legacy material

The public repository’s current collection is [`collections/windows_v503.yaml`](../collections/windows_v503.yaml). The historical v3.x PowerShell wrapper and companion application are retained for reference under the legacy boundary described in [`LEGACY_COMPANION.md`](../LEGACY_COMPANION.md); they are not the current public execution path.

## Further reading

- [Current collection](../collections/windows_v503.yaml)
- [Architecture and source authority](ARCHITECTURE.md)
- [Contribution rules](CONTRIBUTING.md)
- [Security policy](../SECURITY.md)
