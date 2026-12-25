# Contract Clauses for Cryptography: Drafts to Adapt With Counsel

These are plain-language starting points, not legal advice. Counsel must fit them to the agreement and governing law.

1. **Standards.** Supplier shall implement key establishment using NIST FIPS 203 (ML-KEM), and digital signatures using NIST FIPS 204 (ML-DSA) or FIPS 205 (SLH-DSA), in the Products listed in Schedule [ ] no later than [date]. Where a hybrid scheme is used, the post-quantum component shall be ML-KEM.

2. **Validated modules.** Where FIPS 140-3 validation is available for an algorithm, Supplier shall use a cryptographic module holding an active validation that lists that algorithm, and shall give Customer the certificate number on request.

3. **Bill of materials.** Supplier shall provide a CycloneDX cryptographic bill of materials for each major release within [30] days of release.

4. **No quantum-vulnerable algorithms after the transition date.** After [date], Supplier shall not use RSA, finite-field Diffie-Hellman or elliptic-curve algorithms as the sole protection for key establishment for Customer Data in transit. After [date], the same applies to digital signatures.

5. **Agility.** Supplier shall be able to add, prefer, and disable cryptographic algorithms by configuration or routine update. Algorithm updates required to follow NIST standards are included in maintenance fees.

6. **Notice.** Supplier shall give [90] days' written notice of any change to, or deprecation of, a cryptographic algorithm or protocol version that affects Customer's use, and [10] business days' notice of any slip to a date in clause 1.

7. **Vulnerabilities.** Supplier shall remediate vulnerabilities in cryptographic libraries rated high or critical within [n] days of a fix being available.

8. **Testing.** Customer may test Supplier's Customer-facing endpoints with standard, non-intrusive tools to confirm the protocols and algorithms negotiated.

9. **Sub-suppliers.** Supplier shall flow down clauses 1 to 7 to sub-suppliers that process or carry Customer Data, and shall identify any that control a date in clause 1.

10. **Remedy.** If Supplier misses a date in clause 1 by more than [n] days, Customer may [receive service credits / terminate the affected service without penalty].
