# Generated Hardening Script Validation

Source: `windows_v503.yaml`

- **Action occurrences:** 107
- **Automatic actions:** 51
- **Manual-only actions:** 56
- **Apply/Audit/Undo action coverage:** 107 occurrences per mode
- **Status:** PASS

## Findings

- PASS: Every automatic action has Apply, Audit, and Undo content; manual-only steps cannot emit state-changing commands; and no duplicate IDs were found.

This static validator deliberately does not execute Windows commands. Windows runtime execution requires a disposable, supported Windows test environment with a pre-change snapshot.
