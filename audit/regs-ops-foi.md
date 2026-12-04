# Audit log: data-regs.js, data-ops.js, data-foi.js

Audit date: 2026-12-04. Every item in the three files was read in full and checked (regs 60, ops 47, foi 20 = 127 items).
Item counts after editing are unchanged (60 / 47 / 20); all three files parse under node; ids, schema and answer indices (`a`) untouched.

## Source access note

ecfr.gov could not be fetched from this environment (robots-disallowed for the fetch tool, proxy 403 for curl). CFR text was therefore read from the
Cornell LII mirror of the eCFR (law.cornell.edu/cfr/text/...), which showed current amendments (e.g. Amdt. 61-155 of Oct 2024, Amdt. 61-159 / 91-381 of
July 2025 (MOSAIC), "Gulf of America" in 91.225). FAA documents (AIH chapters, InFO 15012, AC 117-3, InFO 10017, ADAPT page, Commercial ACS, BasicMed FAQ)
were read from faa.gov; Federal Register rules from govinfo.gov. The LII fetch tool returns summaries with short quotes, not full verbatim text.

## Changes

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| regs-mcq-007 | Keyed answer used a Pilatus PC-12; BasicMed needs an aircraft "authorized to carry not more than 7 occupants" (determined by type certificate per FAA BasicMed FAQ Q33), which a standard PC-12 is not, so no choice was defensibly correct. Ref cited 61.23(d) (durations) instead of the BasicMed paragraph. | Keyed choice is now a generic turboprop single type-certificated for 7 occupants, MTOW 10,000 lb, 6 passengers, 17,000 ft; exp adds the "authorized to carry" point, the 18 Nov 2024 effective date and the examiner exception; ref now 61.23(c)(3); 61.113(i); Part 68. | 14 CFR 61.113(i), 61.23(c) https://www.law.cornell.edu/cfr/text/14/61.113 ; https://www.law.cornell.edu/cfr/text/14/61.23 ; 89 FR 90572 https://www.govinfo.gov/content/pkg/FR-2024-11-18/html/2024-26935.htm ; FAQ https://www.faa.gov/licenses_certificates/airmen_certification/basic_med/media/basicmed_faq.pdf |
| regs-mcq-015 | Exp said a safety pilot needs "an appropriate medical", inconsistent with the keyed choice ("medical or BasicMed"). | Exp now says BasicMed is acceptable for a required flightcrew member (2022 rule) within 61.113(i) limits. | 61.113(i) (PIC "or required flightcrew member"); 89 FR 90572 preamble (2022 expansion) |
| regs-mcq-027 | "Registration certificates issued since January 2023 are valid 7 years" (imprecise). | "Since January 2023 a registration certificate is valid for 7 years, expiring 7 years after the last day of the month of issue." | 14 CFR 47.40(a) https://www.law.cornell.edu/cfr/text/14/47.40 |
| regs-mcq-028 | 91.205(e) DME/RNAV stated without its condition. | Adds "when VOR navigation equipment is required". | 14 CFR 91.205(e) https://www.law.cornell.edu/cfr/text/14/91.205 |
| regs-mcq-029 | Cited 91.207(e) and (f) for the 90-day removal and 50-nm training exceptions; both are in (f); (e) is ferry flights. | Corrected paragraph letters; adds placard/logbook detail. | 14 CFR 91.207(e),(f)(3),(f)(10) https://www.law.cornell.edu/cfr/text/14/91.207 |
| regs-mcq-031 | Said "four conditions" then listed three; "Part 65 mechanic" not the rule's wording. | "these conditions"; hazard determination by an appropriately rated Part 61 pilot or a person certificated and appropriately rated to perform maintenance. | 14 CFR 91.213(d) https://www.law.cornell.edu/cfr/text/14/91.213 |
| regs-mcq-032 | "Gulf of Mexico" - 91.225(d)(5) now reads "Gulf of America". | Gulf of America (noting former name). | 14 CFR 91.225(d)(5) https://www.law.cornell.edu/cfr/text/14/91.225 |
| regs-card-006 | Day-VFR anticollision light stated for all "aircraft certificated after 11 March 1996"; FL240 DME condition missing. | "small airplanes certificated under Part 23 after 11 March 1996"; DME/RNAV "when VOR equipment is required". | 14 CFR 91.205(b)(11),(e) |
| regs-card-010 | Said non-electrical aircraft are exempt "above B/C ceilings" (no such exemption: 91.215(b)(4) applies to all aircraft; 91.225(e) covers only (d)(2) and (d)(4)); "Gulf of Mexico"; ADAPT timing "ideally at least 1 hour". | Exemption limited to at/above 10,000 ft and inside the veil when outside Class A/B/C and below the B/C ceiling or 10,000 ft; Gulf of America; ADAPT "no more than 24 hours and no less than 1 hour before the flight". | 14 CFR 91.215(b)(3)-(5) https://www.law.cornell.edu/cfr/text/14/91.215 ; 91.225(d),(e),(g) ; https://www.faa.gov/air_traffic/technology/equipadsb/adapt |
| regs-scenario-004 | Stem said ATC "asks you to call the facility", but the keyed answer depends on ATC having requested a report (91.123(d)). | Stem: ATC "asks you to submit a report on the emergency to the facility manager". | 14 CFR 91.123(d) |
| regs-oral-008 | Cited a "2015 legal interpretation" (InFO 15012 is the 2015 document; it cites a 2009 interpretation); said an approach counts if "in IMC to at least the FAF" (InFO: transition to visual must occur on the final approach segment); dated the no-instructor ATD change "June 2018". | Cites InFO 15012 (Sept 2015) only; break-out must occur on the final approach segment; 61.51(g)(5) effective 27 July 2018, applies to FFS/FTD/ATD with logbook record. Two `points` updated to match. | https://www.faa.gov/sites/faa.gov/files/pilots/training/firc/InFO15012.pdf ; 83 FR 30232 https://www.govinfo.gov/content/pkg/FR-2018-06-27/html/2018-12800.htm ; 14 CFR 61.51(g) |
| ops-mcq-004 | Ref/exp cited 119.3 for the commuter definition; definitions are in 14 CFR 110.2. | Ref "14 CFR 110.2, 119.21"; exp cites 110.2. | https://www.law.cornell.edu/cfr/text/14/110.2 ; https://www.law.cornell.edu/cfr/text/14/119.21 |
| ops-mcq-005 | Exp described VFR PIC minimums as "500/100/25" (implies 25 hr night); rule is 100 hr cross-country, 25 of which at night. | "500 hours total including 100 cross-country, 25 of which were at night". | 14 CFR 135.243(b)(2) https://www.law.cornell.edu/cfr/text/14/135.243 |
| ops-mcq-012 | "may be supplemented by printed cards" - 135.117(e) makes cards mandatory. | "must be supplemented by printed cards carried aboard"; oxygen item noted as above 12,000 ft MSL. | 14 CFR 135.117 https://www.law.cornell.edu/cfr/text/14/135.117 |
| ops-mcq-018 | Wrong paragraph letters: light/moderate icing is (c), severe icing is (e); (b) is the pretakeoff contamination check. Polished-frost removal dated "2009" (published Dec 2009, effective 1 Feb 2010). Equipment list imprecise. | Ref (a),(c),(e); exp corrected for letters, date, equipment list, and severe-icing exception. | 14 CFR 135.227 https://www.law.cornell.edu/cfr/text/14/135.227 ; 74 FR 62691 https://www.govinfo.gov/content/pkg/FR-2009-12-01/pdf/E9-28431.pdf |
| ops-mcq-020 | Said 121.645(b) applies to "turbine-powered" flag airplanes; it excludes turboprops and applies outside the 48 contiguous states; alternate is the "most distant" alternate; said "reciprocating" airplanes use 121.641 (it is nonturbine and turboprop). | Stem "turbojet ... outside the 48 contiguous states"; keyed choice "most distant alternate"; exp corrected. | 14 CFR 121.645 https://www.law.cornell.edu/cfr/text/14/121.645 ; 121.641 |
| ops-mcq-022 | Attributed the SIC requirement to 121.436(a); (a) is PIC (unrestricted ATP), (b) is SIC. | Exp cites (a) for PIC and (b) for SIC. | 14 CFR 121.436 https://www.law.cornell.edu/cfr/text/14/121.436 |
| ops-mcq-023 | Distractor "21-year-old former military pilot with 750 hours" is itself R-ATP-eligible, so it was not clearly wrong. | Distractor now "20-year-old former military pilot with 1,000 hours" (under the age-21 minimum); exp notes it. | 14 CFR 61.153(a), 61.160 https://www.law.cornell.edu/cfr/text/14/61.160 |
| ops-scn-001 | Exp said "13 hours would apply to a 0600 report; 14 hours to a 0700-1159 report" - wrong for 4 segments (12 and 13). Said only extensions over 30 min need PIC + certificate holder; every 117.19 extension is by both. | Table B values corrected; extension wording corrected (over-30-min extension: once before 30-hr rest, reported in 10 days). | Table B to Part 117 https://www.law.cornell.edu/cfr/text/14/appendix-Table_B_to_part_117 ; 14 CFR 117.19 https://www.law.cornell.edu/cfr/text/14/117.19 |
| ops-scn-003 | Paraphrase of 117.5(b),(c) inexact ("determined to be too fatigued"; "continuing a flight"); asserted a "non-punitive" reporting process is required (not in Part 117 / AC 117-3). | 117.5(b),(c) restated per rule; FRMP described as FAA-accepted plan whose reporting policy is meant to encourage fatigue reports. | 14 CFR 117.5 https://www.law.cornell.edu/cfr/text/14/117.5 ; AC 117-3 ; InFO 10017 |
| ops-card-002 | 135.244 presented as applying to all Part 135 PICs (it applies only to commuter operations); "20 hr turboprop" (rule: multiengine turbine-engine-powered); 135.245 "(for airplane IFR)" unclear; 135.247 "in that type" and "night landings must be to a full stop" (135.247(a)(2) has no full-stop requirement; only tailwheel). | All corrected. | 14 CFR 135.244, 135.245, 135.247 (LII pages) |
| ops-card-004 | 121.645(b) summarized as "turbine ... alternate". | "turbojet (turbine other than turboprop) outside the 48 contiguous states ... most distant alternate". | 14 CFR 121.645(b) |
| ops-card-007 | FDP extension: "more than 30 min needs PIC + certificate holder concurrence". | PIC and certificate holder together may extend up to 2 hr (before takeoff); over 30 min only once before next 30-hr rest, reported within 10 days. | 14 CFR 117.19(a) |
| ops-card-008 | Age-65 limit cited as 121.383(c); (c) is the temporary-document provision. | 121.383(d),(e) in ref and text. | https://www.law.cornell.edu/cfr/text/14/121.383 |
| ops-oral-003 | Same 117.5(c) and "required to be non-punitive / cannot discipline" overstatements as ops-scn-003. | Reworded to what 117.5 and FAA guidance actually say; two `points` adjusted. | 14 CFR 117.5 ; AC 117-3 https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC%20117-3.pdf ; InFO 10017 |
| ops-oral-004 | Said the supplemental flight release is "prepared by a qualified flight follower". | Executed by the PIC or the person authorized to exercise operational control, under a flight following system; one `point` adjusted. | 14 CFR 121.597, 121.537 |
| ops-oral-006 | "in each case" implied military R-ATP applicants need Part 141 training. | Part 141 requirement limited to the degree paths. | 14 CFR 61.160(a)-(d) |
| ops-oral-007 | Said an on-demand charter PA-44 PIC needs 15 hr operating experience under 135.244 (commuter only) and 135.247 landings "in the type ... full stop". | 135.244 flagged as commuter-only; 135.247 = same category and class, at night for night passengers; two `points` adjusted. | 14 CFR 135.244, 135.247 |
| foi-mcq-003 | Named the top affective level "characterization"; AIH lists awareness, response, value, organizing, integration. | Uses the AIH's five levels. | AIH Ch. 3 https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/05_aih_chapter_3.pdf |
| foi-mcq-007 | Ref gave only Ch. 5; the telling-and-doing technique discussed in the exp is in Ch. 9. | Ref adds Ch. 9. | AIH Ch. 5 and Ch. 9 (faa.gov PDFs 07_aih_chapter_5.pdf, 11_aih_chapter_9.pdf) |
| foi-card-002 | Short-term memory "about 20-30 seconds, roughly 5-9 items"; AIH: "roughly 30 seconds", "about seven bits or chunks". Mnemonics listed as one of the retention principles (AIH lists five; mnemonics separate). | Corrected. | AIH Ch. 3 |
| foi-card-006 | 61.197 described as certificate "renewed within 24 calendar months" (certificates no longer expire since 1 Dec 2024); 61.195(h) said initial CFI applicants may be trained "only" by a 24-month/200-hr CFI (two alternatives now exist); professionalism list included items the AIH does not list there. | 61.197 recent-experience rule and 61.199 reinstatement; 61.195(h)(2) three options; professionalism list per AIH Ch. 8. | 14 CFR 61.197, 61.199, 61.195(h) (LII pages; Amdt. 61-155, 89 FR 80051) ; AIH Ch. 8 https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook/10_aih_chapter_8.pdf |
| foi-oral-004 | Same 61.197 and 61.195(h) errors; omitted solo endorsements from the 61.189 record; flight-review remark imprecise. | Corrected; adds 61.56(f) ground-training waiver; three `points` updated. | 14 CFR 61.189, 61.195(h), 61.197, 61.199, 61.56(f) https://www.law.cornell.edu/cfr/text/14/61.56 |

Totals: regs 11 items changed, ops 17, foi 5 (33 of 127).

## Checked and found correct (no change)

All remaining items. Sections re-read for them: 61.3, 61.23(d), 61.31, 61.51, 61.56, 61.57, 61.129, 61.133, 61.153, 61.156, 61.159, 61.160, 61.189, 91.103, 91.109, 91.113,
91.117, 91.155, 91.157, 91.175(f), 91.205, 91.207, 91.211, 91.213, 91.215, 91.225, 91.409, 91.411, 47.40, 49 CFR 830.2/830.5/830.15, 110.2, 119.1, 119.5, 119.21, 119.23,
119.65, 119.69, 117.3, 117.5, 117.11, 117.19, 117.25, 117.27, Table B, 121.436, 121.471, 121.533, 121.537, 121.542, 121.597, 121.619, 121.639, 121.641, 121.645, 121.687,
135.100, 135.117, 135.203, 135.209, 135.213, 135.223, 135.225, 135.227, 135.243, 135.244, 135.245, 135.247, 135.265, 135.267, 135.293, 135.297, 135.299; AC 120-12A;
AIH Ch. 2, 3, 5, 6, 8, 9; Commercial ACS FAA-S-ACS-7B (power-off 180: within 200 ft).

## Not fully verified (and why)

- Sections relied on from memory because they are long-stable and were not re-fetched: 91.3, 91.7, 91.9, 91.17, 91.119, 91.121, 91.123, 91.151, 91.159, 91.171, 91.179, 91.203, 91.209, 91.413, 91.417,
  91.403/91.405, 21.197, 61.193, 61.167, 117.9, 117.13, 117.23, Table A to Part 117, 121.535, 121.557, 121.593, 121.595, 121.601, 121.625, 121.663, 119.67/119.71, 135.99, 135.330, 91.147, 91.1053,
  121.651(c) analogy, Part 91 Appendix D. I found nothing in them that conflicts with the items, but they were not checked against live text in this pass.
- ops-mcq-019: OpSpec C079 confirmed as the Part 135 lower-than-standard takeoff minima paragraph (FAA Notice N 8900.393); C078 as the Part 121 counterpart was not confirmed from a primary source.
- AIH edition: the FAA handbook page and chapter PDFs do not print the edition suffix in the fetched text; chapter numbering/titles and content matched what the items cite as FAA-H-8083-9B, and no 9C was found in search results.
- regs-mcq-009 ("each engine evaluated individually" for high-performance) and regs-oral-003/ops-oral-002 ("on call is not rest") rest on FAA legal interpretations that were not re-read.
- regs-mcq-035/regs-card-009/regs-oral-006 call the NTSB form "6120.1"; the fetched summary of 830.15 rendered it as "Board Form 6120" without the suffix, so the exact form number was not confirmed; left as is.
- eCFR itself was not reachable; LII is a mirror and could lag by days.

## Cross-file notes for the other auditors (not edited by me)

- SPEC.md states 135.243 VFR PIC minimums as "500 hr total, 100 XC, 25 night"; the rule is 100 hr cross-country of which 25 at night.
- The same errors fixed here may recur in data-more.js / data-lessons-*.js: 135.244 treated as applying to on-demand; 135.247 night landings "to a full stop";
  CFI certificate "renewal/expiry" under 61.197; 61.195(h) 24-month/200-hr as the only path; "Gulf of Mexico" in ADS-B airspace; 119.3 cited for definitions now in 110.2;
  121.383(c) for age 65; 135.227(b)/(c) lettering; PC-12 used as a BasicMed example.
