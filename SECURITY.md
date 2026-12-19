# Security Policy

## Scope

This public repository contains the reviewed Windows collection, static validators, documentation, and historical reference material. The current public source is [`collections/windows_v503.yaml`](collections/windows_v503.yaml). Private deployment, storage, signing, owner-console, and operational infrastructure are maintained separately and are not part of this public repository.

## Reporting a vulnerability

Do not publish sensitive vulnerability details in a public issue. Contact the maintainer through the current contact method listed on [privwarden.org](https://privwarden.org), or use GitHub’s private vulnerability-reporting path when it is enabled for this repository.

Include the affected file or action ID, Windows version, a minimal reproduction, expected and observed behavior, impact, and any safe mitigation. Remove credentials, personal information, private endpoints, and real target data from reports.

## What is in scope

Reports are welcome for:

- a collection action that makes an unsafe or materially misleading change;
- Check/Audit code that mutates state;
- an Undo payload that falsely claims to restore a change;
- malformed collection data that bypasses review or manual-only boundaries;
- public validators or CI that execute PowerShell or expose secrets; and
- documentation that incorrectly presents historical material as current.

Third-party software, Windows behavior outside PrivacyWarden’s control, and claims that require undisclosed personal data may need to be reported to the relevant vendor instead.

## Safety boundaries

Static validation checks structure and generated text. It does not prove runtime compatibility on every Windows installation, driver, game, anti-cheat system, or creator workflow. Do not run an unreviewed script on a production machine.

Manual-only actions are guidance and must not be silently converted into automatic mutations. Apply, Check/Audit, and Undo must remain distinct. Undo cannot restore unrelated changes made by another program or by a user.

## External content

Some collection actions may refer to external vendor documentation or public lists. Review the exact URL and payload before use. A network warning or static pass is not a guarantee that an external service is available, trustworthy, or appropriate for every user.

## Disclosure

Please allow reasonable time for investigation and mitigation before public disclosure. Researchers may receive credit unless they prefer to remain anonymous.
