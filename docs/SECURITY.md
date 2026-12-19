# Security and privacy notes

The current public-reviewed collection is [`../collections/windows_v503.yaml`](../collections/windows_v503.yaml). It is readable source, not an opaque executable. The repository’s validators inspect YAML structure, action IDs, command inventory, and generated payload boundaries without executing PowerShell.

The collection is designed around explicit **Review**, **Check/Audit**, **Apply**, and **Undo** behavior. Check/Audit must be read-only. Undo is limited to the selected action’s documented reversal and cannot restore unrelated changes.

Manual-only actions remain instructions for the user. They are not automatically converted into registry, service, firewall, or application mutations.

Review the source and test in a disposable supported Windows environment. A static pass does not certify runtime compatibility with every Windows build, driver, game, anti-cheat system, VPN, or creator application.

Do not publish private deployment, storage, signing, owner-console, credentials, or operational research in this repository. Report vulnerabilities through the process in [`../SECURITY.md`](../SECURITY.md), not in a public issue with sensitive details.
