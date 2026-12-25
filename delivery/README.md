# Delivering the Program Through Different Channels

The content, tools, labs and templates are the same everywhere. What changes per channel is the name on it, how learners are assessed, how completion is recorded, and the format the host needs. Three mechanisms make that practical:

1. **`content/config.js`**: program name, subtitle, provider, accent color, credential wording, edition label. One file.
2. **`node tools-export.mjs`**: writes `exports/` with a syllabus per course, every lesson as Markdown, question banks (CSV, GIFT, Aiken, QTI 1.2), an exam blueprint, and one SCORM 1.2 package per course.
3. **Modular content**: each unit is a separate object; units can be dropped, reordered or sold separately without touching the others.

| Channel | Who the buyer is | What they need from you | Use | Guide |
|---|---|---|---|---|
| University continuing education (Rutgers LLI or another) | A program director | Syllabus, outcomes, contact hours, assessment plan, badge criteria, instructor of record | Hosted site or LMS import; syllabi; QTI bank | `university-continuing-education.md` |
| Corporate training | A CISO, head of risk or learning lead | Tailoring to their sector and stack, private delivery, completion records | SCORM packages or a private copy of the site; on-site intensive | `corporate-training.md` |
| Certificate now, certification later | Learners and employers; later a credentialing body | Certificate rules today; a staged, gated route to an independent certification | Certificate criteria; exam blueprint; scheme templates in `certification/` | `certificate-program.md` (now) and `certification-pathway.md` (staged) |
| Course marketplace (Coursera and similar) | The platform, through a partner institution | Video-led modules, graded items, platform-native format | Lesson Markdown as scripts; question banks | `marketplace-coursera.md` |
| Live cohort platform (Maven and similar) | Individual professionals and their employers | A short, live, project-based course with a clear outcome | Practitioner units as a 4 to 6 week cohort; templates as the take-away | `cohort-maven.md` |

Platform rules, formats and commercial terms change. Each guide says what was written from general knowledge and must be confirmed with the platform before you commit.

`competency-framework.md` states what a holder of each credential can do and the evidence for it; use it for badge criteria, corporate skills matrices and a certification job-task analysis.

Read `licensing-and-ip.md` before offering the material through more than one channel.

## What stays fixed in every edition

- Public standards and open-source tools only. No vendor products.
- Every claim of fact traces to a cited source; every lab output shown was produced by the lab kit.
- The site tracks progress on the learner's device and does not issue credentials. The host issues credentials after its own assessment.
- Dates and rules are reviewed quarterly and on any NIST or regulator announcement (`instructor/README.md`, section 6).
