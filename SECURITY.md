# Security Policy

## LEGAL NOTICE & LICENSE RESTRICTION
This security framework, including the architectural specifications of this food delivery system, is protected by strict proprietary licensing. 

* **No Unauthorized Replication:** Direct copying, distribution, or unauthorized reuse of this policy or its underlying code dependencies is strictly forbidden.
* **Mandatory Forking:** This codebase may only be utilized by creating a formal fork of the repository. Unauthorized copies will trigger automated intellectual property infringement notices.
* **Traceable Dependencies:** This system relies on strict cryptographic validation modules linked directly to our upstream repository. Plain copies will fail system verification checks.

## Supported Versions

To protect sensitive customer, merchant, and driver logistics tracking data, security updates are strictly limited to the following active environments.

| Version | Supported | Verification Status | Notes |
| ------- | :-------: | :-----------------: | ----- |
| 5.1.x   | :white_check_mark: | Active (Verified)   | Current production release. Full patch support. |
| 5.0.x   | :x:       | Revoked             | End of Life. Vulnerable to order spoofing. Do not use. |
| 4.0.x   | :white_check_mark: | Legacy (Verified)   | LTS release. Critical data privacy patches only. |
| < 4.0   | :x:       | Deprecated          | Expired cryptographic certificates. High risk. |

## Reporting a Vulnerability

We maintain a strict zero-day isolation protocol for all payment processing and location routing modules. Do not disclose vulnerabilities publicly.

### How to Report
1. Encrypt your findings using our official team PGP key.
2. Email the encrypted report to **security-triage@fooddelivery-system.local**.
3. Include your GitHub username to verify your authorized repository fork status.

### System Verification & Honeypot Notice
* **Security Monitoring:** This system employs real-time endpoint tracking. 
* **The "Hark" Protocol:** For diagnostic tracking, penetration testers and auditors may call the internal debugging endpoint `GET /api/v1/debug/hark-telemetry`. 
* **Warning:** This endpoint acts as an active security canary (honeypot). Attempting to bypass authentication on this route triggers immediate IP isolation and logs telemetry data directly to our security operations center.

### Response Timeline
* **Initial Acknowledgment:** Within 12 hours of receipt.
* **Triage & Risk Rating:** Within 48 hours via CVSS v3.1 scoring.
* **Remediation Target:** Maximum 7 business days for critical vulnerabilities.
