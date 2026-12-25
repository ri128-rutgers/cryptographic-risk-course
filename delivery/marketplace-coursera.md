# Course Marketplaces (Coursera and Similar)

Written from general knowledge of how large course marketplaces work. Confirm current partner requirements, formats and terms with the platform or the partner institution before planning production.

## How the material maps

| Marketplace element | Source in this program |
|---|---|
| Specialization or series of courses | The three courses; or the Practitioner course split into three (Find and Rank; Verify and Change; Prove and Sustain) |
| Weekly modules | Each unit |
| Short videos (typically 5 to 10 minutes) | Each "Learn" section of a lesson is one video. Scripts: `exports/lessons/` |
| Readings | The assigned-reading tables, linked to the public sources |
| Practice and graded quizzes | `exports/question-banks/` (CSV for manual entry; check which import format the platform accepts) |
| Hands-on labs | The lab kit runs on a learner's own machine. A platform-hosted lab environment would need the kit packaged for it |
| Peer-reviewed assignment | Weekly work products and the capstone, with the self-check tables as the peer rubric |

## What you would have to produce that does not exist yet

- **Video.** The program is text and interactive tools. A marketplace course is video-led. The lesson exports are a script base, not finished scripts.
- **A fresh graded item bank.** Practice items ship with the public site.
- **Platform-specific lab packaging**, if labs are to run on the platform.

## Route to market

Large marketplaces generally publish courses from partner universities and companies, not from individuals. The realistic routes are through a partner institution's agreement (a continuing-education office is the natural sponsor) or a platform that accepts individual instructors. Ask the institution who owns a course it publishes there and how revenue is shared.

## Keep the interactive site

The tools (Discovery Workbench, Standards Mapper, Change Planner and the rest) can stay on your hosted site and be linked from marketplace lessons as "course tools". That keeps the hands-on value that a video platform cannot provide.
