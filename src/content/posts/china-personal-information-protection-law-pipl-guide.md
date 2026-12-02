---
title: "China's Personal Information Protection Law (PIPL): Key Translated Articles, Processing Bases & Enterprise Playbook (2026)"
description: "A comprehensive statutory breakdown and translated manual of the PRC Personal Information Protection Law, covering Article 13 lawful processing bases, sensitive personal information, DPO appointments, and employee data compliance."
pubDate: "2026-04-05"
category: "legal-compliance"
categoryLabel: "Legal & Compliance"
tags: ["PIPL", "Personal Information Protection Law", "Data Privacy", "Sensitive Personal Information", "Data Protection Officer", "Employee Data"]
readingTime: "17 min read"
featured: true
cpcTier: "Ultra"
leadMagnet: "Download the 2026 China PIPL Corporate Audit Protocol & DPO Appointment Charter (PDF)"
---

Passed at the 30th Session of the Standing Committee of the 13th National People's Congress, the **Personal Information Protection Law of the People's Republic of China (中华人民共和国个人信息保护法 - PIPL)** is China's first omnibus statutory framework dedicated exclusively to individual privacy and personal data rights.

Comprising 8 chapters and 73 articles, the PIPL fundamentally reshapes how multinational corporations collect, store, process, and transfer personal data generated within Mainland China. While foreign companies often draw parallels to the European Union's General Data Protection Regulation (GDPR), the PIPL introduces unique statutory mechanisms—such as the mandatory appointment of onshore legal representatives for offshore processors, stringent rules on sensitive data, and a distinctive hierarchy of legal bases.

In this operational manual, we provide translated excerpts of core statutory provisions, examine lawful processing grounds beyond consent, demystify employee data compliance under labor agreements, and outline corporate governance duties.

---

## 1. Core Definitions: Data Processor vs. Entrusted Processor

Understanding Chinese legal nomenclature is critical for drafting compliant privacy policies, data processing agreements (DPAs), and corporate governance charters:

| Term in Chinese Law | Standard Legal Translation | GDPR Functional Equivalent | Statutory Definition & Duties (PIPL Art. 73) |
| :--- | :--- | :--- | :--- |
| **个人信息处理者** | **Personal Information Processor** | Data Controller | Entities that independently determine the purposes and means of processing personal information. Bear primary statutory liability. |
| **受托人** | **Entrusted Party (Processor)** | Data Processor | Entities that process personal information strictly according to the agreed instructions of the Personal Information Processor. Cannot sub-delegate without consent. |
| **共同处理者** | **Joint Processors** | Joint Controllers | Two or more entities that jointly determine processing purposes. Bear joint and several liability (连带责任) for privacy violations (Art. 20). |
| **个人信息** | **Personal Information** | Personal Data | Various types of information recorded electronically or through other means related to identified or identifiable natural persons (excluding anonymized data). |
| **敏感个人信息** | **Sensitive Personal Information** | Special Categories of Data | Data that, once leaked or illegally used, may easily cause harm to the dignity of natural persons or endanger personal/property safety (Art. 28). |

---

## 2. Lawful Grounds for Processing: Moving Beyond Consent (Article 13)

A persistent misconception among international legal teams is that PIPL relies *exclusively* on individual consent. In reality, **Article 13** establishes seven distinct statutory legal bases for processing personal information:

```
                  ┌────────────────────────────────────────┐
                  │      PIPL ARTICLE 13 LAWFUL BASES      │
                  └───────────────────┬────────────────────┘
                                      │
         ┌────────────────────────────┼────────────────────────────┐
         ▼                            ▼                            ▼
[ 1. Individual Consent ]    [ 2. Contractual Necessity ]   [ 3. Statutory Duties ]
  - Must be informed,          - Concluding or executing      - Fulfilling statutory
    voluntary and explicit.      a contract with the user.      obligations or duties.
  - Can be withdrawn anytime.  - HR management under labor     - Tax reporting, fraud
                                 rules & collective pacts.       investigations, AML.
         ┌────────────────────────────┼────────────────────────────┐
         ▼                            ▼                            ▼
[ 4. Public Health & Safety ] [ 5. Public Interest News ]    [ 6. Publicly Disclosed Data ]
  - Responding to public       - News reporting and public    - Processing data already
    health emergencies.          interest supervision           lawfully made public,
  - Protecting life/health/      within a reasonable scope.     within reasonable limits.
    property in crises.
```

### Full Translation of Article 13:
> *"A personal information processor may process personal information only under one of the following circumstances:*
> 1. *Obtaining the consent of the individual;*
> 2. *Where necessary for the conclusion or performance of a contract to which the individual is a contracting party, or where necessary for the conduct of human resources management in accordance with lawful labor rules and systems formulated and collective contracts concluded in accordance with the law;*
> 3. *Where necessary for the performance of statutory duties or statutory obligations;*
> 4. *Where necessary to respond to public health emergencies, or to protect the life, health, and property safety of natural persons in emergency situations;*
> 5. *Processing personal information within a reasonable scope for news reporting, public opinion supervision, and other activities conducted for the public interest;*
> 6. *Processing personal information that has been disclosed by the individual or other lawfully disclosed personal information within a reasonable scope in accordance with this Law;*
> 7. *Other circumstances provided for by laws and administrative regulations."*

> **Critical Comparative Insight:** Notice that PIPL Article 13 **does not contain a "Legitimate Interests" ground** (which exists under GDPR Article 6(1)(f)). Foreign enterprises cannot rely on commercial interest or operational convenience to bypass explicit consent.

---

## 3. Human Resources & Employee Data Compliance (Article 13(2))

For multinational employers with subsidiaries in China, Article 13(2) provides vital operational relief:

### When Individual Consent is NOT Required for Employees:
Employers may process employee personal data **without consent** if two conditions are met:
1. **Contractual Necessity:** The processing is strictly necessary to perform the employment contract (e.g., payroll processing, social security registration, income tax withholding).
2. **Lawful Labor Governance:** The processing is grounded in internal labor rules and systems (*Gongsi Guizhang Zhidu*) that were enacted through democratic statutory consultation procedures (e.g., employee representative congress consultations under Article 4 of the PRC Labor Contract Law) and formally published to all staff.

### When Separate Consent is STILL Mandatory for Employees:
* Conducting cross-border transfer of employee data (e.g., synchronizing HR profiles to global platforms like Workday, BambooHR, or overseas headquarters servers).
* Processing employee sensitive personal data (e.g., fingerprint or facial biometric clock-in, medical examinations, or criminal background checks where statutorily permitted).

---

## 4. Sensitive Personal Information Protections (Articles 28 & 29)

The PIPL treats "Sensitive Personal Information" with extraordinary regulatory scrutiny. Article 28 defines sensitive personal data as:
* Biometrics (facial geometry, fingerprints, voiceprints)
* Religious beliefs and specific social identities
* Medical and health records
* Financial accounts and transaction credentials
* Real-time location tracking telemetry
* Personal information of minors under the age of 14

```
                  ┌────────────────────────────────────────┐
                  │  PROCESSING SENSITIVE PERSONAL DATA?   │
                  └───────────────────┬────────────────────┘
                                      │
                                      ▼
             ┌──────────────────────────────────────────────────┐
             │ 1. SPECIFIC PURPOSE & STRICT NECESSITY TEST      │
             │    Must have a specific purpose and sufficient   │
             │    necessity, with strict protection measures.   │
             └────────────────────────┬─────────────────────────┘
                                      │
                                      ▼
             ┌──────────────────────────────────────────────────┐
             │ 2. MANDATORY SEPARATE CONSENT (单独同意)         │
             │    Obtain independent opt-in consent; written    │
             │    consent required if mandated by regulations.  │
             └────────────────────────┬─────────────────────────┘
                                      │
                                      ▼
             ┌──────────────────────────────────────────────────┐
             │ 3. ENHANCED IMPACT ASSESSMENT (PIPIA)            │
             │    Pre-processing Personal Information Impact    │
             │    Assessment; record retained for 3 years.      │
             └──────────────────────────────────────────────────┘
```

### Full Translation of Article 29:
> *"A personal information processor shall process sensitive personal information only where it has a specific purpose and sufficient necessity, and has adopted strict protective measures.*  
> *Processing of sensitive personal information shall be subject to the separate consent of the individual; where laws and administrative regulations provide that written consent shall be obtained for processing sensitive personal information, such provisions shall prevail."*

---

## 5. Automated Decision-Making & Algorithmic Governance (Article 24)

For e-commerce marketplaces, digital advertising networks, and recommendation algorithms, Article 24 introduces strict algorithmic transparency standards:

### Key Requirements:
1. **Algorithmic Fairness:** Automated decision-making (including programmatic bidding, personalized feed generation, and dynamic user profiling) must be transparent, fair, and impartial.
2. **Anti-Price Discrimination (大数据杀熟):** Platforms are explicitly prohibited from applying unreasonable differential treatment regarding transaction prices, discounts, and payment terms to individuals based on their user profiles.
3. **Mandatory Opt-Out:** Processors utilizing automated recommendation engines must provide individuals with a convenient option that is **not targeted to their individual characteristics** (e.g., a simple chronological feed) or provide a mechanism to easily decline personalized targeting.

---

## 6. Corporate Governance & Designated Representatives (Articles 52 & 53)

Foreign companies operating inside or outside China face organizational compliance mandates:

### Data Protection Officer (DPO / 个人信息保护负责人 - Article 52)
* Entities that process personal information reaching statutory thresholds (typically exceeding 1 million individuals) must designate a **Personal Information Protection Officer** responsible for supervising data processing activities and protective measures.
* The DPO's name and contact information must be publicly disclosed and submitted to the competent cyberspace and regulatory authorities.

### Mandatory Domestic Representative for Offshore Entities (Article 53)
Foreign organizations that reside outside Mainland China but process personal data of Chinese residents under Article 3(2) (offering goods/services or analyzing behavior) **must**:
1. Establish a dedicated operational legal entity inside Mainland China, OR
2. Appoint an authorized representative residing in China to be responsible for data protection affairs;
3. Submit the designated representative's name, registered address, and contact details to the local Cyberspace Administration office.

---

## 7. Comparative Framework: PIPL vs. GDPR vs. CCPA

| Dimension | China PIPL | EU GDPR | California CCPA / CPRA |
| :--- | :--- | :--- | :--- |
| **Statutory Scope** | All electronic & physical personal data in China | All personal data relating to identified/identifiable natural persons | Personal information of California consumers/households |
| **Legitimate Interests** | ❌ Not recognized | ✅ Article 6(1)(f) | ❌ Conceptually distinct (focus on opt-out) |
| **Separate Consent** | ✅ Statutorily required for 5 distinct processing scenarios | ❌ Not explicitly codified as "separate consent," but must be granular | ❌ Notice at collection + Opt-out of sale/sharing |
| **Offshore Representative** | ✅ Mandatory under Article 53 for extraterritorial scope | ✅ Mandatory under Article 27 for non-EU controllers | ❌ Not required |
| **Maximum Fines** | Up to **50M RMB or 5% of prior year's turnover** | Up to **€20M or 4% of global annual turnover** | Up to **$7,500 per intentional violation** |
| **Executive Personal Fines** | ✅ Up to **1M RMB** and managerial bans for responsible persons | ❌ Fines target corporate entities (limited personal liability) | ❌ Civil penalties target businesses |

---

## 8. Actionable Corporate Compliance Roadmap

- [ ] **Data Ingestion Audit:** Catalog all digital touchpoints collecting Chinese resident personal information across web, mobile apps, Mini Programs, and IoT endpoints.
- [ ] **Consent Architecture Overhaul:** Ensure terms of service separate general terms from cross-border transfers and sensitive data processing toggles.
- [ ] **HR Democratic Formalization:** Review Chinese employee handbooks and HR policies to confirm they were enacted via formal employee representative consultations to leverage the Article 13(2) consent exemption.
- [ ] **Algorithm Transparency Implementation:** Add a one-click toggle to disable personalized profiling and targeted advertising within your consumer-facing software.
- [ ] **Offshore Representative Appointment:** If your corporate entity processes Chinese consumer data without a local subsidiary, execute a formal power of attorney with a qualified domestic representative under Article 53.
- [ ] **PIPIA Audit Logs:** Maintain structured Personal Information Protection Impact Assessment documentation for sensitive processing, cross-border transfers, and automated decisions for a minimum of 3 years.

---

## Bilingual Statutory Glossary

| Chinese Legal Term | Standard Legal Translation | PIPL Reference |
| :--- | :--- | :--- |
| 个人信息保护法 (PIPL) | Personal Information Protection Law | Statute effective Nov 1, 2021 |
| 个人信息处理者 | Personal Information Processor | Article 73(1) (equivalent to Controller) |
| 单独同意 | Separate Consent | Mandatory under Articles 23, 25, 26, 29, 39 |
| 敏感个人信息 | Sensitive Personal Information | Article 28 definition & Article 29 rules |
| 个人信息保护影响评估 (PIPIA) | Personal Information Protection Impact Assessment | Mandatory assessment under Article 55 |
| 个人信息保护负责人 (DPO) | Personal Information Protection Officer | Article 52 designation requirement |
| 自动化决策 | Automated Decision-Making | Article 24 algorithmic transparency rules |
| 连带责任 | Joint and Several Liability | Article 20 joint processing rule |
| 撤回同意 | Withdrawal of Consent | Article 15 statutory individual right |
