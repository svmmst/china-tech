---
title: "China's Cybersecurity Law (CSL): Key Translated Articles, MLPS 2.0 & Critical Infrastructure Playbook (2026)"
description: "A comprehensive statutory breakdown and translated manual of the PRC Cybersecurity Law, covering Network Operator duties, MLPS 2.0 security grading, CIIO designations, and mandatory log retention."
pubDate: "2026-04-10"
category: "legal-compliance"
categoryLabel: "Legal & Compliance"
tags: ["Cybersecurity Law", "CSL", "MLPS 2.0", "CIIO", "Network Security", "Data Localization", "CAC Compliance"]
readingTime: "17 min read"
featured: true
cpcTier: "Ultra"
leadMagnet: "Download the 2026 China MLPS 2.0 Level 2/3 Certification & CIIO Compliance Readiness Checklist (PDF)"
---

Enacted on June 1, 2017, the **Cybersecurity Law of the People's Republic of China (中华人民共和国网络安全法 - CSL)** serves as the constitutional bedrock of China's national cyberspace governance and digital sovereignty (*Wangluo Zhuquan*).

While subsequent legislation—namely the **Data Security Law (DSL)** and the **Personal Information Protection Law (PIPL)**—elaborated on data asset protection and individual privacy rights, the CSL remains the primary statutory authority governing **network infrastructure, multi-level security scheme (MLPS 2.0) certifications, critical information infrastructure (CII), and operational network monitoring**.

For multinational corporations operating enterprise networks, local web applications, or cloud deployments within Mainland China, treating the CSL as an obsolete precursor to PIPL is a critical compliance hazard.

In this operational guide, we provide translated statutory excerpts of essential provisions, detail the **Multi-Level Protection Scheme (MLPS 2.0)** classification process, analyze Critical Information Infrastructure Operator (CIIO) obligations, and outline corporate defensive duties.

---

## 1. Statutory Scope: Who Qualifies as a "Network Operator"?

The foundational scope of the CSL hinges on the definition of a **"Network Operator" (网络运营者)** under Article 76(3). Foreign businesses often assume this applies only to major telecom carriers (like China Telecom or China Mobile) or Internet service providers (ISPs).

### Statutory Definition (Article 76(3)):
> *"Network Operators refers to network owners, managers, and network service providers."*

### Practical Enterprise Application:
Under regulatory interpretations by the Ministry of Public Security (MPS) and the Cyberspace Administration of China (CAC), **almost any commercial entity that operates an enterprise local area network (LAN), hosts a corporate website, provides a mobile application, or delivers a B2B SaaS service in Mainland China is statutorily classified as a Network Operator**.

```
┌────────────────────────────────────────────────────────────────────────┐
│                   CSL ENTITY REGULATORY HIERARCHY                      │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  [ Tier 1: General Network Operators (网络运营者) ]                     │
│  - Corporate offices, e-commerce stores, internal ERP systems,         │
│    SaaS platforms, local web hosting providers.                        │
│  - Must implement baseline MLPS 2.0 security, retain network logs      │
│    for at least 6 months, and enforce real-name verification.          │
│                                                                        │
│  [ Tier 2: Critical Information Infrastructure Operators (CIIO) ]      │
│  - Financial institutions, energy grids, telecommunication hubs,       │
│    transportation systems, cloud data centers, public healthcare.      │
│  - Subject to strict on-soil data localization, mandatory annual       │
│    security assessments, and national cybersecurity procurement reviews│
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Multi-Level Protection Scheme (MLPS 2.0 / 等保 2.0 - Article 21)

Article 21 codifies China's **Classified Cybersecurity Protection Scheme (网络安全等级保护制度)**, universally known as **MLPS 2.0** (standardized under GB/T 22239-2019). Every Network Operator must certify their information systems under one of five statutory protection levels:

```
                  ┌────────────────────────────────────────┐
                  │          THE 5 MLPS 2.0 LEVELS         │
                  └───────────────────┬────────────────────┘
                                      │
         ┌────────────────────────────┼────────────────────────────┐
         ▼                            ▼                            ▼
[ Level 1: Minimal ]        [ Level 2: Moderate ]       [ Level 3: Substantial ]
  - Harms individuals,        - Harms public interest     - Threatens social order,
    no harm to social           or enterprises upon         national economy or
    order or national           infraction.                 national security.
    security.                 - Standard corporate        - E-commerce, core SaaS,
  - Internal compliance       - Self-grading + PSB        - Mandatory annual third-
    only; no filing.            local filing.               party certification audit.
                                                                   │
                                      ┌────────────────────────────┘
                                      ▼
                   ┌──────────────────────────────────────┐
                   │ Levels 4 & 5: Extreme & National     │
                   │ - Level 4: Severe national threat.   │
                   │ - Level 5: Vital state survival.     │
                   └──────────────────────────────────────┘
```

### The 5-Stage MLPS 2.0 Compliance Lifecycle:
1. **System Identification & Grading (定级):** The enterprise identifies its independent information systems (e.g., Chinese customer portal, warehouse management system, cloud VPC) and assigns an initial target level (typically Level 2 or Level 3).
2. **Expert Review & Bureau Filing (备案):** For Level 2 and above, submit the grading report and system architecture blueprints to the local **Public Security Bureau (PSB / 公安局) Cybersecurity Division** within 30 days of initial grading.
3. **Security Construction & Remediation (建设整改):** Upgrade technical infrastructure to satisfy statutory baseline criteria (firewalls, identity authentication, vulnerability patch management, zero-trust access).
4. **Graded Assessment (等级测评):** Contract an accredited third-party MLPS testing agency (测评机构) to execute rigorous penetration testing and documentation auditing.
5. **Periodic PSB Inspection (监督检查):** Level 3 systems must undergo an **annual third-party recertification** and submit annual assessment reports to the PSB.

---

## 3. Mandatory Baseline Obligations: The 6-Month Log Rule (Article 21)

Article 21 outlines the non-negotiable operational duties of all Network Operators:

### Full Translation of Article 21:
> *"The State shall implement a classified cybersecurity protection scheme. Network operators shall perform the following security protection obligations in accordance with the requirements of the classified cybersecurity protection scheme to ensure that the network is free from interference, disruption, or unauthorized access, and to prevent network data from being leaked, stolen, or altered:*
> 1. *Formulate internal security management systems and operating procedures, designate cybersecurity responsible persons, and implement cybersecurity protection responsibilities;*
> 2. *Adopt technical measures to prevent computer viruses, network attacks, network intrusions, and other actions endangering cybersecurity;*
> 3. ***Adopt technical measures to monitor and record network operational status and cybersecurity events, and retain relevant network logs for not less than six months in accordance with regulations;***
> 4. *Adopt measures such as data classification, key data backup, and encryption;*
> 5. *Other obligations provided for by laws and administrative regulations."*

> **Critical Engineering Rule:** Article 21(3) requires that all network logs—including web server access logs, firewall connection state tables, system audit logs, and SSH/RDP bastion authentication records—**must be retained in an accessible, tamper-proof state for a minimum of 180 calendar days (6 months)**. Inability to produce 6 months of historical access logs during a PSB inspection is an automatic regulatory violation.

---

## 4. Critical Information Infrastructure Operators (CIIO - Articles 31–39)

Under Article 31, sectors where network failure would cause catastrophic systemic damage are designated as **Critical Information Infrastructure (CII / 关键信息基础设施)**.

### Target Industries:
* Public communications and information services (telecoms, major cloud providers)
* Energy (power grids, petroleum, nuclear)
* Transportation (civil aviation, rail, maritime)
* Water conservancy and finance (banking, stock exchanges)
* Public services, e-government, and national defense science

### Enhanced Statutory Mandates for CIIOs:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      ENHANCED STATUTORY CIIO MANDATES                  │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  [ Mandate 1: Mandatory On-Soil Data Localization (Article 37) ]       │
│  Personal information and important data gathered and produced during  │
│  operations within Mainland China MUST be stored domestically.         │
│  Outbound transmission requires mandatory CAC security assessment.     │
│                                                                        │
│  [ Mandate 2: National Cybersecurity Procurement Review (Article 35) ]  │
│  Purchasing network products or services that may impact national      │
│  security must undergo a formal national cybersecurity review          │
│  orchestrated by the CAC, MIIT, and Ministry of State Security (MSS).  │
│                                                                        │
│  [ Mandate 3: Security Clearances & Periodic Audits (Article 34 & 38) ] │
│  Background security background checks for key personnel; annual       │
│  mandatory third-party security audits submitted to relevant bureaus.   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Real-Name Identity Verification System (网络实名制 - Article 24)

Article 24 mandates the enforcement of the **National Real-Name System**:

### Full Translation of Article 24:
> *"Network operators handling network access or domain registration services for users, handling formalities for fixed-line or mobile phone network access, or providing users with information publication, instant messaging, and other services, shall require users to provide true identity information when concluding agreements or confirming service provision with users.*  
> *Where users do not provide true identity information, network operators shall not provide them with relevant services."*

* **Operational Reality:** Any digital product deployed in China that allows user comments, content uploads, forum discussions, or account registrations must bind the account to verified credentials—typically via **Mainland Chinese mobile SMS verification (+86)** (which links directly to the telecom carrier's real-name identity database) or domestic Chinese resident identity card verification.

---

## 6. Incident Reporting & Vulnerability Disclosure (Articles 22 & 25)

The CSL strictly regulates how technical bugs, zero-day vulnerabilities, and security breaches are handled:

### 1. Emergency Incident Response (Article 25)
* Network Operators must draft comprehensive **Cybersecurity Emergency Response Plans**.
* When a cybersecurity incident occurs, the operator must immediately execute emergency countermeasures, adopt remediation measures, and **promptly report the incident to the relevant regulatory authority (PSB & CAC)** and affected users.

### 2. Strict Vulnerability Reporting Rules (Article 22)
Under the CSL and subsequent *Provisions on the Management of Network Product Security Vulnerabilities*:
* Discovering a vulnerability in network products requires immediate patching.
* **Enterprises are strictly prohibited from publishing or selling zero-day vulnerabilities to foreign organizations or overseas databases** (such as overseas CVE registries or bounty platforms) before notifying Chinese regulatory authorities (specifically the MIIT National Cyber Threat Intelligence Platform) within statutory deadlines.

---

## 7. Administrative Sanctions & Executive Liabilities (Chapter 6)

The CSL features substantial punitive measures against non-compliant enterprises and responsible personnel:

| Violation Scenario | Corporate Statutory Fine | Direct Personal Liability for Executives |
| :--- | :--- | :--- |
| **Failure to implement MLPS 2.0 or 6-month log retention (Art. 59)** | Rectification order; warning; fines between **10,000 and 100,000 RMB**; suspension of business. | Directly responsible management personnel fined between 5,000 and 50,000 RMB. |
| **Failure to enforce real-name user verification (Art. 61)** | Fines between **50,000 and 500,000 RMB**; revocation of business license or website closure. | Responsible individuals fined between 10,000 and 100,000 RMB. |
| **CIIO storing data overseas without statutory clearance (Art. 66)** | Fines between **50,000 and 500,000 RMB**; revocation of business permit. | Responsible managers fined between 10,000 and 100,000 RMB. |
| **Purchasing unapproved network products affecting state security (Art. 65)** | Fine of **1 to 10 times the procurement price**; order to discontinue usage. | Directly liable personnel fined between 10,000 and 100,000 RMB. |

---

## 8. Actionable CSL Compliance Checklist for Engineering Leaders

- [ ] **MLPS 2.0 Grading & PSB Record Filing:** Perform system inventory, determine target protection levels (Level 2 or Level 3), and execute formal registration with the local Public Security Bureau.
- [ ] **180-Day Tamper-Proof Log Archiving:** Configure automated log aggregation pipelines (e.g., Elasticsearch, CloudWatch with S3 retention, or Aliyun SLS) ensuring at least 6 months of historical operational and security telemetry is preserved.
- [ ] **Mainland SMS Real-Name Gateways:** Integrate accredited Chinese SMS providers to enforce real-name mobile verification prior to unlocking interactive, user-generated content features.
- [ ] **Annual Third-Party Graded Assessment:** If operating a Level 3 system, engage an officially accredited Chinese MLPS testing facility to complete statutory annual audits.
- [ ] **Vulnerability Disclosure Protocol:** Ensure local IT security teams report zero-day vulnerabilities discovered in Chinese commercial software to domestic regulatory bodies before sharing with global security groups.
- [ ] **Cyber Incident Notification Drill:** Maintain tested emergency response documentation with designated liaison lines to the local municipal Public Security Bureau Cyber Defense Division.

---

## Bilingual Statutory Glossary

| Chinese Legal Term | Standard Legal Translation | CSL Reference |
| :--- | :--- | :--- |
| 网络安全法 (CSL) | Cybersecurity Law | Effective June 1, 2017 |
| 网络运营者 | Network Operator | Article 76(3) definition |
| 网络安全等级保护制度 (等保 2.0) | Multi-Level Protection Scheme (MLPS 2.0) | Article 21 statutory framework |
| 关键信息基础设施 (CII) | Critical Information Infrastructure | Article 31 protected assets |
| 关键信息基础设施运营者 (CIIO) | Critical Information Infrastructure Operator | Articles 31–39 |
| 网络实名制 | Real-Name Identity Verification System | Article 24 requirement |
| 网络日志留存六个月 | Mandatory Six-Month Network Log Retention | Article 21(3) technical standard |
| 网络安全审查 | National Cybersecurity Review | Article 35 procurement security review |
| 网络主权 | Cyber Sovereignty | Article 1 foundational principle |
