# Hardening Collection Static Audit

- **Collection version:** 5.2.1-command-review
- **Published action count:** 107
- **Categories:** 10

## Category inventory

| Category | Actions |
|---|---:|
| Network Privacy & ISP Snooping Prevention | 14 |
| Windows Telemetry & Tracking | 11 |
| System Core & Exploit Mitigation | 14 |
| Malware Prevention & Info-Stealer Defense | 12 |
| OBS Hardening | 6 |
| Discord Hardening | 7 |
| Browser Hardening | 6 |
| Advanced Hardening & Identity Protection | 14 |
| IRL Streaming Protection | 7 |
| Extended Threat Blocking (Hosts File) | 16 |

## Validation and reversibility gaps

- Missing primary documentation links: **0**
- Missing check/audit code: **0**
- Missing revert code: **0**

## High-impact patterns requiring evidence review

| ID | Action | Pattern | Review requirement |
|---|---|---|---|
| NET04 | Block Inbound Connections (Public Profile) | Firewall default-policy change | Default firewall policy changes require network and application compatibility cautions. |
| NET14 | Review Edge WebRTC IP handling (manual) | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| TEL02 | Disable Advertising ID | Registry change | Registry changes need a matching audit and rollback path. |
| TEL03 | Disable Activity History / Timeline | Registry change | Registry changes need a matching audit and rollback path. |
| TEL04 | Disable Cloud Content & App Suggestions | Registry change | Registry changes need a matching audit and rollback path. |
| TEL05 | Disable Cortana | Registry change | Registry changes need a matching audit and rollback path. |
| TEL06 | Disable Recall snapshot saving | Registry change | Registry changes need a matching audit and rollback path. |
| TEL07 | Set Windows diagnostic data to the edition-supported minimum | Registry change | Registry changes need a matching audit and rollback path. |
| TEL09 | Disable Windows Insider Preview enrollment | Registry change | Registry changes need a matching audit and rollback path. |
| SYS02 | Restrict Cortana web search and location | Registry change | Registry changes need a matching audit and rollback path. |
| SYS03 | Disable Advertising ID and app personalization | Registry change | Registry changes need a matching audit and rollback path. |
| SYS04 | Disable Location Tracking | Registry change | Registry changes need a matching audit and rollback path. |
| SYS05 | Disable Wi-Fi Sense and Hotspot Sharing | Registry change | Registry changes need a matching audit and rollback path. |
| SYS06 | Disable Activity History | Registry change | Registry changes need a matching audit and rollback path. |
| SYS07 | Disable Clipboard History and Cloud Sync | Registry change | Registry changes need a matching audit and rollback path. |
| SYS08 | Disable Tailored Experiences | Registry change | Registry changes need a matching audit and rollback path. |
| SYS09 | Disable Windows Error Reporting | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| SYS09 | Disable Windows Error Reporting | Registry change | Registry changes need a matching audit and rollback path. |
| SYS10 | Disable Microsoft Compatibility Telemetry | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| SYS11 | Disable Always install with elevated privileges | Registry change | Registry changes need a matching audit and rollback path. |
| SYS14 | Disable NVIDIA Telemetry Container | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| SYS15 | Disable CDP (Cross Device Platform / Phone Link) | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| MAL12 | Enable Homoglyph Attack Protection | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW01 | Disable Chrome Sync | Registry change | Registry changes need a matching audit and rollback path. |
| BRW01 | Disable Chrome Sync | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW02 | Disable Chrome Password Manager | Registry change | Registry changes need a matching audit and rollback path. |
| BRW02 | Disable Chrome Password Manager | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW03 | Disable Chrome Metrics Reporting | Registry change | Registry changes need a matching audit and rollback path. |
| BRW03 | Disable Chrome Metrics Reporting | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW04 | Disable Chrome Network Prediction | Registry change | Registry changes need a matching audit and rollback path. |
| BRW04 | Disable Chrome Network Prediction | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW05 | Disable Chrome Sign-In Personalization | Registry change | Registry changes need a matching audit and rollback path. |
| BRW05 | Disable Chrome Sign-In Personalization | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| BRW06 | Block Third-Party Cookies | Registry change | Registry changes need a matching audit and rollback path. |
| BRW06 | Block Third-Party Cookies | Browser policy change | Browser hardening requires clear scope and user-visible trade-offs. |
| ADV02 | Disable Remote Registry | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| ADV04 | Disable RDP (Remote Desktop) | Registry change | Registry changes need a matching audit and rollback path. |
| ADV05 | Disable Print Spooler service (PrintNightmare mitigation) | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| ADV07 | Disable Geolocation service | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| IDN01 | [OPTIONAL] Hide account name on login screen | Registry change | Registry changes need a matching audit and rollback path. |
| IDN03 | Disable future Windows Recent Files and Quick Access history | Registry change | Registry changes need a matching audit and rollback path. |
| IRL01 | Disable Windows Location Services | Disable a Windows security or update service | Disabling a service needs an explicit scope, a supported rationale, and a precise rollback. |
| IRL01 | Disable Windows Location Services | Registry change | Registry changes need a matching audit and rollback path. |
| IRL02 | Disable Explorer thumbnail caching (does not strip EXIF) | Registry change | Registry changes need a matching audit and rollback path. |
| IRL04 | Disable Wi-Fi auto-connect (evil twin prevention) | Registry change | Registry changes need a matching audit and rollback path. |

## Steps without audit code


## Steps without revert code

