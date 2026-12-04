# Audit log: data-ifr.js and data-airspace.js

Audit date: 2026-12-04. Reference edition: AIM effective 7/9/2026 (Change 3), FAA-S-ACS-8C (Nov 2023), 14 CFR as currently published.
Items reviewed: data-ifr.js 117 of 117 (ifr 63, charts 27, nav 27); data-airspace.js 48 of 48. Item counts unchanged; both files parse; ids unique; every mcq/scenario still has 4 choices and a valid `a`.
Items edited: data-ifr.js 15; data-airspace.js 17. No keyed answer (`a`) changed.

Source abbreviations: AIM = https://www.faa.gov/air_traffic/publications/atpubs/aim_html/ (chapN_section_M.html). CFR text read via https://www.law.cornell.edu/cfr/text/14/<section> (ecfr.gov blocked automated reads except 61.57 and 91.225, which were read on ecfr.gov).

## Changes: data-airspace.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| airspace-mcq-020 | Stem and explanation said the ILS critical area hold sign shows a ladder graphic. The hold sign is red with white "ILS"; the ladder graphic is on the yellow boundary sign. | Stem: "red sign with white 'ILS' lettering". Explanation distinguishes the mandatory ILS sign from the yellow ladder boundary sign. Ref now AIM 2-3-5; 2-3-8; 2-3-9; 1-1-9. | AIM 2-3-5, 2-3-8, 2-3-9 (chap2_section_3.html); 800 ft/2 mi in AIM 1-1-9 |
| airspace-mcq-022 | Said displaced-threshold arrows lead to a "demarcation bar". They lead to the white threshold bar; the yellow demarcation bar separates the runway from a preceding blast pad/stopway/taxiway. | Arrows lead to "a 10-ft-wide white threshold bar"; demarcation bar sentence corrected. | AIM 2-3-3 |
| airspace-mcq-023 | Ref AIM 2-1-11 does not exist (taxiway lights are 2-1-10). Wording "notify ATC" loosened. | Ref AIM 2-1-6; 2-1-10. "contact ATC to resolve the conflict". | AIM 2-1-6, 2-1-10 (chap2_section_1.html) |
| airspace-mcq-025 | Ref AIM 2-1-10 (beacons are 2-1-9). | Ref AIM 2-1-9. | AIM 2-1-9 |
| airspace-mcq-026 | Ref AIM 2-1-9 (pilot control of lighting is 2-1-8). | Ref AIM 2-1-8. | AIM 2-1-8 |
| airspace-card-004 | Said CTAF is shown by a "solid blue circle with a 'C'". The symbol colour is not always blue. | "a 'C' in a solid circle next to the frequency" (colour claim removed). | Could not open the Chart Users' Guide PDF; colour claim removed rather than restated. |
| airspace-card-005 | Ref AIM 5-1-3 is the NOTAM paragraph, unrelated to flight following. | Ref AIM 4-1-15. | AIM 4-1-15; 5-1-3 (chap5_section_1.html) |
| airspace-card-006 | Listed "SAA NOTAMs for special activity airspace" as a NOTAM type; the current AIM has no such type (SUA is a NOTAM (D) airspace subject). | "special use airspace (SUA) activations outside published times are issued as NOTAM (D)s"; Pointer and International wording tightened. | AIM 5-1-3 |
| airspace-card-008 | Ref AIM 5-1-4 is now the Operational Information System; VFR flight plans are 5-1-5. | Ref AIM 5-1-5; 5-1-14. | AIM chap5_section_1.html |
| airspace-card-010 | Ref AIM 5-6-1 is "National Security"; ADIZ requirements are 5-6-4. | Ref AIM 5-6-4; 14 CFR Part 99; AIM 3-5-3. | AIM chap5_section_6.html |
| airspace-scn-002 | Explanation said LAHSO "is designed for dry runways"; not found in AIM 4-3-11 and JO 7110.118 could not be read. | Replaced with the AIM facts: 1,000 ft/3 SM minimum and PIC checks performance against the published ALD. | AIM 4-3-11 |
| airspace-scn-003 | Vortex sink rate "300-500 fpm" not in current FAA text. | "several hundred feet per minute". | AIM 7-4-4; AC 90-23G |
| airspace-oral-002 | "Class D is roughly a 4 NM radius" stated as a rule; the AIM gives no radius. | "individually tailored, commonly about a 4 NM radius". | AIM 3-2-5 |
| airspace-oral-003 | "SAA NOTAMs on sua.faa.gov" (obsolete term); ref stopped at 3-4-8 though status is 3-4-9. | "NOTAMs for SUA activated outside its published times, and the FAA SUA website (sua.faa.gov)"; point updated; ref AIM 3-4-1 through 3-4-9. | AIM 3-4-9 |
| airspace-oral-004 | Ref AIM 4-3-20 is Standard Taxi Routes; exiting the runway is 4-3-21. | Ref AIM 4-3-21. | AIM chap4_section_3.html |
| airspace-oral-005 | Ref AIM 2-1-10 (beacons are 2-1-9). | Ref AIM 2-1-9. | AIM 2-1-9 |
| airspace-oral-006 | "sink at 300-500 fpm and level off roughly 500 to 900 ft below" not in current AIM/AC (AC 90-23G says heavy/super wakes can descend more than 1,000 ft). | "sink at several hundred feet per minute, and once within about 100-200 ft of the ground they move laterally at about 2-3 kt in calm wind"; point updated. | AIM 7-4-4; AC 90-23G |


## Changes: data-ifr.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| ifr-mcq-003 | Explanation said "1,000-3 is the VFR-based figure used for the destination exemption" (the exemption test is 2,000-3; contradicted ifr-mcq-002). | "1,000-3 is basic VFR, not an alternate-filing standard (the destination exemption test is 2,000-3)". | 14 CFR 91.169(b)(2)(i) |
| ifr-mcq-010 | Stem said "expect 9,000 in 10 minutes" then keyed 9,000 without saying the time had passed. Per the AIM note, until the stated time you hold the higher of assigned/MEA. | Stem now says the expect time has passed; explanation adds the AIM 6-4-1 time/fix rule; ref adds AIM 6-4-1. | 14 CFR 91.185(c)(2); AIM 6-4-1 note |
| ifr-mcq-028 | Ref AIM 5-3-4 does not contain the MOCA 22 NM rule. | Ref 14 CFR 91.177(a)(1); P/CG (MOCA). | 14 CFR 91.177(a)(1) |
| ifr-mcq-029 | Ref AIM 5-3-5 is "Airway or Route Course Changes", not MCA. | Ref 14 CFR 91.177(b); P/CG (MCA, MRA). | 14 CFR 91.177(b); AIM chap5_section_3.html |
| ifr-mcq-030 | Cited AIM 5-4-7 for "maintain until established"; verified location is 5-4-6 Approach Clearance. | Ref and explanation cite AIM 5-4-6. | AIM 5-4-6 |
| ifr-card-010 | Ref included AIM 5-3-5 (unrelated). | Ref 14 CFR 91.177; AIM 5-3-4; IPH Ch. 2; P/CG. | as above |
| ifr-scn-004 | "LNAV MDA 600 ft HAA" (HAA is for circling; straight-in uses HAT). | "(LPV DA 250 ft HAT, LNAV MDA 600 ft HAT)". | 14 CFR 97.3 definitions |
| ifr-oral-007 | Said VFR-on-top lets you fly "above a cloud layer" only. | "pilot-requested IFR clearance ... in VFR conditions (above, below, or between layers)". | AIM 4-4-8 |
| charts-mcq-015 | Said a "visual segment obstacle" note means the segment is "not obstacle-free to 34:1"; the AIM gives no such meaning. | "'Visual Segment - Obstacles' note in the profile view (published in place of the VDA/TCH) ... obstacles lie between the MDA and the runway and must be avoided visually". | AIM 5-4-5 |
| charts-scn-001 | Cited 91.169(c)(1)(i)(A) (that is the 600-2 line) for "minimums specified in the procedure". | Cites 91.169(c)(1)(i). | 14 CFR 91.169(c)(1)(i) |
| nav-mcq-005 | "negligible at more than about 3 times your altitude in NM" is not the FAA rule. | "negligible when you are 1 NM or more from the station for each 1,000 ft of altitude above it". | IFH Ch. 9 (not re-read online); same rule confirmed in FAA AC 170-3B Att. 1 |
| nav-mcq-012 | "not amended since the database was issued". | "not amended since the database expired". | AIM 1-1-17 table note |
| nav-mcq-013 | Choice/explanation said "excluding below 2,500 ft AGL" and "above FL180". | "excluding at and below 2,500 ft AGL"; "In Class A (18,000 ft MSL and above) ... below 18,000 ft MSL either". | 14 CFR 91.225(a), (b), (d)(4) (ecfr.gov) |
| nav-card-006 | Same two imprecisions. | "(not ≤2,500 AGL)"; "1090ES required in Class A; UAT (978) acceptable below 18,000 MSL". | 14 CFR 91.225 |
| nav-oral-003 | Quoted chart note did not match chart wording. | "For uncompensated Baro-VNAV systems, LNAV/VNAV NA below −15°C or above 48°C". | AIM 7-3-3 (wording "For uncompensated Baro-VNAV systems, ... NA below"); the "LNAV/VNAV" wording is from chart practice, not re-read on a plate |

(15 items edited in data-ifr.js: ifr-mcq-003, 010, 028, 029, 030; ifr-card-010; ifr-scn-004; ifr-oral-007; charts-mcq-015; charts-scn-001; nav-mcq-005, 012, 013; nav-card-006; nav-oral-003.)

## Verified unchanged (primary text read during this audit)

- 61.57(c)/(d) currency and IPC (ecfr.gov); IPC task table III.B, IV.B, V.A, VI all, VII.B/C/D, VIII.A, with B and C multiengine only (FAA-S-ACS-8C).
- 91.117, 91.129, 91.131 and Part 91 App. D Sec. 3/4 (12 airports), 91.155, 91.157 (incl. Alaska 6 degrees), 91.161, 91.167, 91.169, 91.171, 91.175(c)(3), (e), (h) table and CAT II/III exclusion, (i), (j), 91.177, 91.185, 91.215(b), 91.225, 97.3 categories.
- AIM: 1-1-3, 1-1-7, 1-1-8 service volumes, 1-1-9 (LOC coverage, LDA 30 degrees, GS 1.4 degrees, ILS category minimums), 1-1-17/1-1-18 (RAIM prediction, database, non-WAAS either/or, WAAS LNAV/circling alternate planning, CDI scaling, RAIM loss before/after FAWP, LPV 200 ft), 1-2-1/1-2-2, 2-1-2 (VASI 4 NM, PAPI 3.4 NM), 2-1-8 (7/5/3 clicks, 15 min), 2-1-9, 2-3-x signs and markings, 3-2-2 to 3-2-6, 3-4-1 to 3-4-9, 3-5-3, 3-5-8, 4-1-9, 4-1-11, 4-1-20, 4-3-3, 4-3-4, 4-3-11, 4-3-13, 4-3-18, 4-4-3, 4-4-6, 4-4-7, 4-4-8, 4-4-10, 5-1-3 ("Notice to Airmen"), 5-1-14, 5-1-15, 5-2-6, 5-2-9, 5-3-3 (2 minutes), 5-3-4 T-routes, 5-3-6, 5-3-8 holding (speeds, timing, entries, triple drift), 5-4-5, 5-4-6, 5-4-7, 5-4-9, 5-4-20 (negative C), 5-4-21, 5-4-23, 5-4-25, 5-6-4, 6-4-1 to 6-4-3, 7-3-1 to 7-3-5, 7-4-x.
- Stadium TFR: 3 NM, 3,000 ft AGL, 1 hour before/after, 14 CFR 99.7 (FAA handout citing FDC 4/3621).

## Not fully verified, and why

- Chart Users' Guide symbology (charts-mcq-003, -004, -006, -007, charts-card-006, Class D ceiling box in airspace-mcq-004, CTAF symbol in airspace-card-004): the CUG PDF (cug-complete_20260709.pdf, 54 MB) could not be fetched. Content matches my knowledge; not re-read.
- Handbook-only items (IFH/PHAK/IPH): pitot-static and vacuum failures (ifr-mcq-033, ifr-card-011, ifr-scn-007), compass errors (nav-mcq-014, nav-card-005), standard-rate bank rule (ifr-mcq-024), CDI/HSI/RMI items (nav-mcq-001 to -003, nav-oral-004), 1-in-60 (nav-mcq-015), DME rule (nav-mcq-005), Jeppesen vs FAA comparison (charts-oral-003). Handbooks were not opened; checked by reasoning and arithmetic only.
- Approach-light system lengths and light counts (charts-mcq-014, charts-card-003), marker beacon tones and distances, glideslope frequency band and antenna distances (nav-mcq-008, nav-card-002): AIM 2-1-1 detail and tone values not individually re-read.
- TAA "30 NM" (charts-mcq-005, charts-oral-004): the AIM text retrieved did not show the 30 NM figure in prose; items already say "typically/usually".
- airspace-card-006: notams.aim.faa.gov is still the address in the current AIM, but the FAA moved to the NOTAM Management Service on 2026-04-18; whether that address stays long-term is unknown. NTAP "replaced in 2020" not re-verified.
- airspace-scn-002/-mcq-029 LAHSO: JO 7110.118 not readable; wet-runway and night criteria in that order not verified (unverified claim removed from scn-002).
- airspace-scn-003 statement that no ATC interval applies for a small aircraft departing full length behind a large (non-B757) aircraft: consistent with AIM 7-4-9 as summarized; JO 7110.65 CWT tables not read.
- airspace-mcq-028: AC 90-66C not opened (pattern altitudes confirmed in AIM 4-3-3; the 45-degree entry is from the AC/AIM figure).
- ifr-oral-007: ref still lists 91.157(b)(4) and one key point is about night SVFR, which the question does not ask. Not wrong, left unchanged.
- ifr-mcq-014 and ifr-scn-006 holding entries: worked from the AIM 5-3-8 70-degree rule by hand; both keyed answers hold.
