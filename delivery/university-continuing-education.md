# University Continuing Education (Rutgers LLI or another institution)

## What a continuing-education office typically asks for, and where it is

| Request | Where to find it |
|---|---|
| Course description, audience, outcomes, outline, hours | `exports/syllabus-c1.md`, `-c2.md`, `-c3.md` |
| Three tiers: awareness, practitioner, board accountability | Courses 1, 2 and 3 |
| Asynchronous, synchronous and on-site formats | `instructor/README.md`, section 1 |
| Assessment plan and criteria for a credential | Syllabus assessment section; rubrics in each lesson's self-check; `instructor/grading-sheet.csv` |
| Evidence of rigor and currency | Standards page (62 standards and rules), references (peer-reviewed marked), review date |
| Market drivers and who needs the capability | The one-page summary prepared earlier; triggers table in the first unit of each course |

## Configure the edition

In `content/config.js` set `provider`, `providerNote` (for example "Non-credit professional program"), `edition: "university"`, the institution's accent color, and the credential wording the institution approves. Do not use the institution's name or marks on a public site until it has agreed in writing.

## Badges and credentials

The program awards certificates of completion (`certificate-program.md`); a digital badge is how most institutions represent one. Do not describe holders as certified.

The institution issues credentials through its own process and platform. Supply, for each badge: the earning criteria (below), the evidence a learner submits, and who assesses it.

| Credential | Suggested earning criteria |
|---|---|
| Awareness | All lessons complete; workshop action note submitted; final check at 80 percent |
| Practitioner | Six weekly work products at "partly meets" or better; two case work products; capstone at 70 percent; final assessment at 80 percent |
| Board accountability | Pre-read complete; attendance at the facilitated session; a completed decision record for the learner's own organization or the teaching case |

Contact hours are the designer's estimates until a first cohort is measured. Whether continuing-education units are awarded, and how many, is the institution's decision under its own policy.

## Hosting options

1. **Link out** to the hosted site (GitHub Pages or the institution's web server) from the learning-management system, and collect work products in the LMS.
2. **Import the question banks** as QTI 1.2 (`exports/question-banks/*-qti/`, zip each folder first) so graded quizzes live in the LMS. The QTI files are well-formed XML but have not been test-imported; import one into a sandbox course first.
3. **SCORM packages** (`exports/scorm/`) if the LMS tracks completion that way. Not yet tested in an LMS.

## Before you propose

- Confirm who owns course material developed for or with the institution, and whether you may offer it elsewhere (`licensing-and-ip.md`).
- Agree who is instructor of record and how a second instructor is approved.
- Keep `instructor/` out of any public repository.
