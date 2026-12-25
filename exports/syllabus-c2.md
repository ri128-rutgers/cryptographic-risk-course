# Cryptographic Risk and Agility: Practitioner

Post-quantum migration as the worked case

**Summary.** Build the capability to find cryptography across the enterprise, rank the risk, test claims, change it and prove it. Run it on post-quantum migration, then on two other triggers.

**Audience.** Security, IT operations, vendor management, IT audit and payments teams. No cryptography background needed.

**Time (designer's estimate).** Eight units plus a capstone, 7 to 10 hours each

**Credential.** Certificate of completion: Practitioner

## Learning outcomes

- Build and maintain a cryptographic inventory across network, code, certificates, cloud and vendors, expressed as a CBOM
- Rank systems for any cryptographic change using data lifetime, exposure, role and changeability
- Test a supplier's cryptographic claims against published standards and validation lists
- Plan, run and verify a cryptographic change in a lab, with a rollback path
- Engineer for cryptographic agility using NIST CSWP 39 and measure it with a drill
- Produce a plan and a verification record an executive can sign and an auditor can test
- Apply the same cycle to a scheduled change (certificate lifetimes) and an emergency (a library flaw)

## Assessment

Weekly checks, six graded work products, two case exercises, a capstone package tested by a peer, and a final assessment of 20 questions drawn from the course bank. Pass mark for checks: 80 percent.

## Outline

| # | Unit | Minutes | Work product | Assigned reading |
|---|---|---|---|---|
| 1 | Week 1 · Set up the program | 420 | Work product 1: program charter (one page) | NIST IR 8547; NIST CSWP 39; Joseph, D., and others 2022; Quantum-Readiness factsheet |
| 2 | Week 2 · Discover across the whole footprint | 540 | Work product 2: inventory and CBOM | NIST SP 1800-38; CISA ACDI strategy; CycloneDX CBOM Guide; Heninger, N., Durumeric, Z., Wustrow, E., and Halderman, J. A. 2012 |
| 3 | Week 3 · Rank by risk | 420 | Work product 3: ranked risk register | Mosca, M. 2018; NIST IR 8547; NIST SP 800-57 Part 1; BIS Paper 158 |
| 4 | Week 4 · Vendors and the supply chain | 420 | Work product 4: vendor assessment | NIST SP 800-161 Rev. 1; FIPS 140-3; PKI Consortium PQC Capabilities Matrix; Westerbaan, B. 2024 |
| 5 | Week 5 · Migrate, and build in agility | 600 | Work product 5: test evidence and agility plan | NIST SP 1800-38; NIST CSWP 39; RFC 7696 (BCP 201); Sikeridis, D., Kampanakis, P., and Devetsikiotis, M. 2020; Bernstein, D. J., and others 2025 |
| 6 | Week 6 · Plan, verify and attest | 480 | Work product 6: migration plan and verification record | NIST CSWP 48; NIST CSF 2.0; ETSI TR 103 619; BIS Paper 158 |
| 7 | Case 2 · A scheduled change: certificate lifetimes | 300 | Case 2 work product: certificate automation plan |  |
| 8 | Case 3 · An emergency: a flaw in a cryptographic library | 300 | Case 3 work product: emergency runbook |  |
| 9 | Capstone and final assessment | 600 | Capstone package |  |

## Standards and guidance used

- [NIST CSWP 39](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final): Considerations for Achieving Crypto Agility: Strategies and Practices (NIST, Dec 2025, updated Jun 2026)
- [RFC 7696 (BCP 201)](https://www.rfc-editor.org/rfc/rfc7696): Guidelines for Cryptographic Algorithm Agility and Selecting Mandatory-to-Implement Algorithms (IETF, Nov 2015)
- [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final): Transition to Post-Quantum Cryptography Standards (NIST, Oct 27, 2026, final)
- [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final): Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM) (NIST, Aug 2024, final)
- [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final): Module-Lattice-Based Digital Signature Algorithm (ML-DSA) (NIST, Aug 2024, final)
- [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final): Stateless Hash-Based Digital Signature Algorithm (SLH-DSA) (NIST, Aug 2024, final)
- [NIST SP 1800-38](https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc): Migration to Post-Quantum Cryptography (NCCoE practice guide) (NIST NCCoE, Volumes A to C, drafts)
- [NIST CSWP 48](https://csrc.nist.gov/pubs/cswp/48/mapping-migration-to-pqc-project-capabilities-to-r/ipd): Mappings of Migration to PQC Project Capabilities to Risk Framework Documents (NIST NCCoE, Sep 2025, draft)
- [NIST CSF 2.0](https://www.nist.gov/cyberframework): Cybersecurity Framework 2.0 (NIST, Feb 2024)
- [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final): Security and Privacy Controls for Information Systems and Organizations (NIST, Rev. 5)
- [NIST SP 800-227](https://csrc.nist.gov/pubs/sp/800/227/final): Recommendations for Key-Encapsulation Mechanisms (NIST, Sep 2025, final)
- [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446): The Transport Layer Security (TLS) Protocol Version 1.3 (IETF, Aug 2018)
- [RFC 10024](https://datatracker.ietf.org/doc/rfc10024/): Post-quantum hybrid ECDHE-MLKEM Key Agreement for TLSv1.3 (IETF, 2026, Proposed Standard)
- [NIST SP 800-30 Rev. 1](https://csrc.nist.gov/pubs/sp/800/30/r1/final): Guide for Conducting Risk Assessments (NIST, Sep 2012)
- [NIST SP 800-37 Rev. 2](https://csrc.nist.gov/pubs/sp/800/37/r2/final): Risk Management Framework for Information Systems and Organizations (NIST, Dec 2018)
- [CISA quantum readiness](https://www.cisa.gov/quantum): Post-quantum cryptography initiative and discovery strategy (CISA, Ongoing)
- [CycloneDX CBOM](https://cyclonedx.org/capabilities/cbom/): Cryptography Bill of Materials (CycloneDX 1.6 and 1.7, ECMA-424) (OWASP, 1.6 in 2024; 1.7 expands it)
- [CISA ACDI strategy](https://www.cisa.gov/resources-tools/resources/strategy-migrating-automated-post-quantum-cryptography-discovery-and-inventory-tools): Strategy for Migrating to Automated Post-Quantum Cryptography Discovery and Inventory Tools (CISA, 2024)
- [CycloneDX CBOM Guide](https://cyclonedx.org/guides/): Authoritative Guide to CBOM (OWASP CycloneDX, Maintained)
- [NIST SP 800-218](https://csrc.nist.gov/pubs/sp/800/218/final): Secure Software Development Framework (SSDF) v1.1 (NIST, Feb 2022)
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html): Cryptographic Storage Cheat Sheet (OWASP, Maintained)
- [NIST SP 800-131A](https://csrc.nist.gov/pubs/sp/800/131/a/r2/final): Transitioning the Use of Cryptographic Algorithms and Key Lengths (NIST, Rev. 2, 2019)
- [NIST SP 800-57 Part 1](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final): Recommendation for Key Management: General (NIST, Rev. 5, 2020)
- [NIST SP 800-208](https://csrc.nist.gov/pubs/sp/800/208/final): Recommendation for Stateful Hash-Based Signature Schemes (NIST, Oct 2020, final)
- [CNSA 2.0](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF): Commercial National Security Algorithm Suite 2.0 and FAQ (NSA, 2022, FAQ updated 2024)
- [FIPS 140-3](https://csrc.nist.gov/pubs/fips/140-3/final): Security Requirements for Cryptographic Modules (NIST, In force)
- [CMVP](https://csrc.nist.gov/projects/cryptographic-module-validation-program): Cryptographic Module Validation Program: validated modules search (NIST and CCCS, Live list)
- [CAVP / ACVP](https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program): Cryptographic Algorithm Validation Program (NIST, Ongoing)
- [PKI Consortium PQC Capabilities Matrix](https://pkic.org/pqccm/): Post-Quantum Cryptography Capabilities Matrix (PKI Consortium, Maintained)
- [OpenSSL 3.5 release](https://github.com/openssl/openssl/blob/openssl-3.5/NEWS.md): OpenSSL 3.5 (long-term support): ML-KEM, ML-DSA and SLH-DSA (OpenSSL project, Apr 2025)
- [OpenSSH post-quantum notes](https://www.openssh.com/pq.html): OpenSSH: Post-Quantum Cryptography (OpenSSH project, Maintained)
- [NIST SP 800-161 Rev. 1](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final): Cybersecurity Supply Chain Risk Management Practices (NIST, May 2022, updated Nov 2024)
- [SOC 2 Trust Services Criteria](https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022): CC6.1, CC6.6, CC6.7 (logical access, transmission and encryption) (AICPA, 2017, revised points of focus 2022)
- [ISO/IEC 27001:2022](https://www.iso.org/standard/27001): Information security management systems, Annex A control 8.24 Use of cryptography (ISO/IEC, Oct 2022)
- [NIST SP 800-52](https://csrc.nist.gov/pubs/sp/800/52/r2/final): Guidelines for the Selection, Configuration, and Use of TLS Implementations (NIST, Rev. 2, 2019)
- [RFC 9794](https://www.rfc-editor.org/rfc/rfc9794): Terminology for Post-Quantum Traditional Hybrid Schemes (IETF, Jun 2025)
- [CA/Browser Forum Baseline Requirements](https://cabforum.org/working-groups/server/baseline-requirements/): Baseline Requirements for TLS Server Certificates, incl. Ballot SC-081v3 (CA/Browser Forum, Maximum validity 200 days from Mar 15, 2026; 100 days from Mar 15, 2027; 47 days from Mar 15, 2029)
- [RFC 8555](https://www.rfc-editor.org/rfc/rfc8555): Automatic Certificate Management Environment (ACME) (IETF, Mar 2019)
- [RFC 9881](https://www.rfc-editor.org/rfc/rfc9881): Algorithm Identifiers for ML-DSA in X.509 Public Key Infrastructure (IETF, Oct 2025)
- [RFC 9935](https://www.rfc-editor.org/rfc/rfc9935): Algorithm Identifiers for ML-KEM in X.509 Public Key Infrastructure (IETF, Mar 2026)
- [NIST SP 800-230 (draft)](https://csrc.nist.gov/pubs/sp/800/230/ipd): Additional SLH-DSA Parameter Sets for Limited Signature Use Cases (NIST, Apr 2026, draft)
- [PCI DSS v4.0.1](https://www.pcisecuritystandards.org/document_library/): Payment Card Industry Data Security Standard, req. 12.3.3 (PCI SSC, Required since Mar 31, 2025)
- [HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/index.html): 45 CFR Part 164 Subpart C, and the proposed update at 90 FR 898 (HHS, Update proposed Jan 2025, not final)
- [23 NYCRR Part 500](https://www.dfs.ny.gov/industry_guidance/cybersecurity): New York DFS Cybersecurity Regulation (NYDFS, Amended Nov 2023)

## Delivery

Asynchronous, synchronous online or on-site. See delivery/README.md.

Content reviewed 2026-12-24. Educational material, not legal advice.
