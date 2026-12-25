# Supplier Cryptography Questionnaire

Supplier:        Product and version:        Date sent:        Reply by:
Please attach evidence for each answer. "Evidence" means a document, certificate number, test output or URL with a date.

## A. Algorithms and standards
1. Which algorithms does the product use for key establishment, digital signatures, symmetric encryption and hashing? Name the standard for each (for example ML-KEM, FIPS 203).
2. Which parameter sets are supported (for example ML-KEM-768, ML-DSA-65)?
3. Does the product use any algorithm that is not a NIST standard for key establishment or signatures? If so, why?

## B. Validation
4. Which cryptographic module does the product use? Give the NIST CMVP certificate number, module version and status.
5. Are ML-KEM and ML-DSA on that certificate's approved algorithm list? If not, when will a validated module be used?
6. Give CAVP algorithm certificate numbers for the post-quantum algorithms.

## C. Protocols and behavior
7. Which TLS versions and key-exchange groups does each endpoint offer, in preference order? Is a hybrid group such as X25519MLKEM768 offered?
8. If a client does not offer a post-quantum group, does the endpoint fall back to a classical group? Can we disable the fallback for our tenant?
9. Which signature algorithms are used in the certificates presented to us and in software updates?
10. For data at rest, how are data-encryption keys wrapped? With which algorithm?

## D. Scope and dates
11. Which products, versions, regions and deployment models does your answer cover? Which does it not?
12. From what date is post-quantum key establishment available in the version we run? Signatures?
13. Provide your dated roadmap for removing quantum-vulnerable algorithms.
14. Which of your own suppliers control parts of that timeline?

## E. Agility
15. Can algorithms be changed by configuration or routine update, without a new purchase or re-architecture?
16. How long did your last algorithm or protocol deprecation take from decision to completion?
17. How quickly do you ship fixes for vulnerabilities in cryptographic libraries? Give your last two examples.

## F. Evidence in writing
18. Will you provide a CycloneDX cryptographic bill of materials for each major release?
19. Will you commit to the dates in question 12 in our contract, with notice of any change?
20. Who is your named contact for cryptographic questions, and may we test your endpoints with standard tools?

## Scoring (acquirer use)
For each question: 2 = answered with rank 1 to 3 evidence; 1 = answered with a document or attestation; 0 = no answer or marketing language. Maximum 40. Record open items with an owner and date. A score never replaces the seven checks in the Vendor Claim Checker.

Mapping: NIST SP 800-161 Rev. 1 (SR-3, SR-5, SR-6); NIST CSF 2.0 GV.SC-05, GV.SC-07; ISO/IEC 27001 A.5.19 to A.5.22; SOC 2 CC9.2.
