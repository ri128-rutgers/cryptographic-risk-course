# Briefing: The Change to Our Cryptography

For team meetings. Two pages. Adapt the last section to your organization.

## What is changing
Two protections sit inside almost every system we use: **encryption**, which keeps information private in transit, and **digital signatures**, which prove a website, update or document is genuine. The methods behind both are being replaced worldwide with **post-quantum** standards published by NIST in 2024 (FIPS 203, 204, 205).

## Why
- A large enough quantum computer would break today's methods. None exists yet; published estimates of the size needed keep falling.
- **Harvest now, decrypt later:** encrypted data copied today can be read when that becomes possible. Information that must stay private for years is exposed now.
- Dates are set: U.S. federal systems move key exchange by the end of 2030; NIST deprecates today's public-key algorithms after 2030 and disallows them after 2035, with a faster schedule announced. Major technology firms have set 2029 targets.

## What stays the same
AES encryption and modern hashing remain sound. No quantum hardware is needed; the new methods run on ordinary computers.

## What it means for us
- Most of our cryptography is inside supplier products. Their dates set ours.
- The work is to **find** where cryptography is used, **change** the most exposed first, **prove** it, and keep the ability to **change again**.
- Past changes of this kind took a decade. This one has about four years.

## What you can do
1. Know who leads this work here: [name].
2. Tell them which of your information must stay private longest.
3. Ask suppliers the five questions (separate card).
4. In new projects and purchases, require current NIST algorithms and the ability to change them.

## Our status
Lead: [ ]   Inventory coverage: [ ]   First systems to change: [ ]   Next update: [ ]
