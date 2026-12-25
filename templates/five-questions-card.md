# Five Questions to Ask Any Technology Supplier

Use at purchase, renewal and review. Ask for evidence with each answer.

1. **Which algorithms and standards?** Do you use NIST's post-quantum standards: ML-KEM (FIPS 203) for key exchange, ML-DSA (FIPS 204) or SLH-DSA (FIPS 205) for signatures?
2. **In which version, from what date?** Does that cover the product and version we run?
3. **Is it validated?** Which cryptographic module, and what is its NIST validation certificate number?
4. **Can it change again?** Can algorithms be updated by configuration or routine update, at no extra charge?
5. **Will you put it in writing?** A cryptographic bill of materials and a dated roadmap, in the contract.

A good answer names algorithms, versions, dates and documents. "Quantum-safe" or "quantum-ready" on its own is not an answer.

Why it matters: U.S. federal systems must move key exchange by the end of 2030; NIST deprecates today's public-key algorithms after 2030 and disallows them after 2035, and has announced a faster schedule. Data copied today can be read later.
