# PrivacyWarden FAQ

## What is the current source?

The current public-reviewed Windows source is [`collections/windows_v503.yaml`](../collections/windows_v503.yaml), version `5.2.1-command-review`. It contains 107 actions, including 56 manual-only actions. The historical `collections/windows.yaml` and the v3.x companion scripts are not the current authority.

## Does PrivacyWarden collect data?

The public collection and static validators do not collect data. The guided website and its network behavior are governed by the website’s own current privacy notice. Do not assume that a hardening script can remove every form of network, account, or application metadata exposure.

## Does static validation prove that a step is safe?

No. Static checks confirm collection structure, duplicate identifiers, command inventory, and generated payload boundaries. They do not execute PowerShell or certify behavior on every Windows version, driver, game, anti-cheat system, or creator setup. Test on a disposable supported Windows environment first.

## What do Review, Check, Apply, and Undo mean?

- **Review** shows the selected actions and their source before generation.
- **Check/Audit** reads current state without applying a hardening mutation.
- **Apply** runs selected automatic actions after review.
- **Undo** runs the selected reversible undo payloads. Manual-only guidance must be reversed by the user.

## Which profile should I use?

Choose the smallest profile that addresses your situation. Creator and gaming compatibility is not guaranteed, so review the selected actions rather than selecting everything.

| Situation | Starting point |
|---|---|
| New to hardening | Minimal or Recommended |
| Streaming or VTubing | Streamer or VTuber Gaming |
| Outdoor/IRL work | IRL-oriented profile, after reviewing location and network actions |
| Gaming | Gaming or Competitive, after checking anti-cheat and peripheral trade-offs |
| Maximum changes | Paranoid only on a disposable test installation |

The exact action membership belongs to the YAML and the tool’s current profile view; counts in historical articles may be stale.

## Can manual-only actions run automatically?

No. Manual-only actions remain visible guidance. They may describe an application setting, account option, or other action that cannot be safely automated. Read and complete them yourself only when they fit your setup.

## What should creators check before applying changes?

Review possible effects on OBS, capture cards, microphones, cameras, virtual audio/video devices, Discord, launchers, anti-cheat, VPNs, printers, Bluetooth, remote support, accessibility, and local development. A creator profile reduces guesswork; it does not replace testing.

## What if something stops working?

Stop and record the action ID and error. Reboot only when the action or Windows requires it. Run Check/Audit again, inspect the affected action, and use Undo for the selected reversible action where appropriate. Restore points, backups, and vendor recovery instructions are important because Undo cannot reconstruct unrelated changes.

## Should I run copied PowerShell from a pipe?

No. Do not use `irm ... | iex` or run a script you have not inspected. Review the exact generated script and its source first, use a trusted release or local copy, and test in a disposable environment.

## Where do I contribute?

Use [`docs/CONTRIBUTING.md`](CONTRIBUTING.md). Collection changes must describe Apply, Check, Undo, manual boundaries, creator compatibility, Windows assumptions, and static validation results.

## How do I report a vulnerability?

Read [`SECURITY.md`](../SECURITY.md) and contact the project privately. Do not publish sensitive details in a public issue.
