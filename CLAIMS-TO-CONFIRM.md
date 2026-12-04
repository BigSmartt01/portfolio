# Claims that need Smart's confirmation

Nothing here has been invented or deleted. Each item is either text carried over
from the original page that I could not verify, or a classification I had to
assign. Confirm, correct, or tell me to cut it.

## 1. Highest priority

| # | Claim | Where | Status |
|---|---|---|---|
| 1 | EcoMini AutoCloser was previously labelled **"PRODUCTION · VECTAR"** and "Production Deployment" | project `ecomini` | **Changed** to `self-initiated` / "Demonstration build", as instructed. Confirm it really is not a paid deployment. |
| 2 | ecoWise dMRV covers a **"59-site"** fleet | project `ecowise`, hero diagram, execution section | Kept. Confirm the number and that it can be public. |
| 3 | Hardware **"V2"** and **"V3 multi-radio ... 50-unit build"** | `ecowise` architecture bullets | Kept the V2 hardware description; dropped the V3 enclosure line and the "50-unit build" figure. Confirm whether the 50 units were shipped or planned, and whether you want V3 back. |
| 4 | Fall detection **">95% accuracy / >97% recall"** | was hero metric + project card | **Removed from the card and hero.** Only a note remains in `evidence` saying the figures need re-verification against the dataset. Confirm the real numbers before restoring them. |
| 5 | **"Resolved live stack canary crashes"** | `ecowise` architecture | Kept as "automatic rollback on canary failure". Confirm this is accurate. |
| 6 | **"Zero carbon credit loss"** | dMRV simulation console copy | Kept. It is simulation copy, but it reads as a factual claim. |

## 2. Project classification I had to assign

The prompt asked me to distinguish professional work from self-initiated,
academic, prototype and experimental builds. These were my calls. Fix any that
are wrong by editing `projectType` in `assets/js/projects.js`.

| Project | Assigned | Why |
|---|---|---|
| ecoWise dMRV | `professional` | Described as Vectar Energy work |
| OTA release pipeline | `professional` | Built for the solar gateway fleet |
| EcoMini AutoCloser | `self-initiated` | Per your instruction |
| Crawl4AI lead pipeline | `self-initiated` | Your own infrastructure |
| Automation infrastructure | `self-initiated` | Your own environment |
| Neonatal phototherapy | `academic` | Marked B.Eng. capstone |
| Fall detection | `engineering` | Unclear. Personal, coursework, or client? |
| Patient monitoring PCB | `engineering` | Unclear. Coursework or fabrication order? |
| PSA oxygen monitor | `prototype` | "Tested against simulated drops" |
| Afrovax cooler node | `prototype` | Hardware prototype |

`engineering` is the neutral label I used where the origin is unknown. It makes
no claim either way. Reassign those two once you confirm.

## 3. Credentials and standing

| Claim | Where | Note |
|---|---|---|
| CGPA **4.44 / 5.00**, "First-Class Calibre / Upper Division" | hero strip | The dual wording is ambiguous. Pick one. |
| **CEFR C2**, EF SET 73/100 | was a hero metric | **Removed** from the hero to make room for automation content. Still nowhere else on the page. Say if you want it back. |
| B.Eng. Biomedical Engineering, University of Ilorin | timeline | Unverified by me |
| Clinical Engineering Intern, Ekiti State University Teaching Hospital | timeline | Unverified by me |
| Biomedical Engineering Intern, Federal Teaching Hospital | timeline | Unverified by me |
| Founder & Electronics Engineer, Smart Fix | timeline | Unverified by me |

## 4. Deleted or changed text

- Hero paragraph rewritten to lead with automation. The original claimed
  "1000V/500A DC sensing", KiCad, TinyML and medical devices in one sentence.
  That content now lives in the projects, where it can be evidenced.
- The phrase "decade-level grounding" I wrote initially was **removed** — I have
  no basis for a seniority claim and should not have written it.
- Section title "Selected Hardware, Firmware & AI Systems" changed to
  "AI Automation Systems & Engineering Builds".
- "Live Hardware & Firmware Test Bench" changed to "Interactive Engineering
  Simulations", with a visible note that nothing connects to real hardware.
- Fourth hero metric tile (CEFR) replaced with an automation-stack tile.

## 5. Still unverified by me

- That `ayosmart129@gmail.com` and `+234 903 664 4559` are the contacts you want
  public.
- That `github.com/BigSmartt01` and `linkedin.com/in/bigsmartt` resolve to your
  profiles.
- Any claim on the execution pipeline and skills sections that I did not touch.
