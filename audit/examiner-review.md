# Independent review of data-examiner.js (Practice Examiner)

Reviewed 4 December 2026. All 100 lines of questioning (530 key points) were read in full, not sampled.
Only data-examiner.js was edited. `node /home/claude/pw-test/validate.js` ends with `errors: 0` after the edits.

## Corrections made (7 lines, 9 edits)

| Line id | What was wrong | What it says now | Source |
|---|---|---|---|
| ex-cur-03 | Model said the pilot would need "3 day and 3 night full-stop landings". Night full-stop landings in the same category/class also meet 61.57(a), so six landings are not required. | "3 takeoffs and 3 full-stop landings at night in a single-engine airplane ...; those night landings also satisfy the general 90-day requirement." | 14 CFR 61.57(a), (b) (law.cornell.edu, fetched) |
| ex-cur-07 | "I need a second-class medical to be paid at all" is overbroad (the same answer lists flight instruction, which does not need a second class). | "To exercise commercial pilot privileges I need at least a second-class medical." | 14 CFR 61.23(a)(2), (a)(3) (reasoning; rule text not re-fetched) |
| ex-aw-03 | "A landing light is not required for day VFR when I'm not flying for hire" implied it is required for day VFR for hire. | "91.205 does not require a landing light for day VFR at all (it is a night, for-hire item)". | 14 CFR 91.205(b), (c)(4) (reasoning) |
| ex-pa44-03 (model + key point) | Gear warning horn stated as "about 15 inches" of manifold pressure (from a training supplement). The POH and the audited question bank say 14 inches. | "manifold pressure on either engine falls below about 14 inches"; key point text and keyword pattern changed from 15 to 14. | PA-44-180 POH Sec. 7.9 (andrews.edu copy, fetched); bank systems-pa44 lesson; audit/weather-aero-systems-aeromed.md |
| ex-mea-06 (model + key point) | VMC demonstration described as set up "at least 3,000 feet AGL". The standard is an entry altitude that lets the task be completed no lower than 3,000 ft AGL (or the manufacturer's altitude if higher). | "At an entry altitude that lets me finish the maneuver no lower than 3,000 feet AGL"; key point reworded the same way. | Commercial ACS FAA-S-ACS-7B, Task X.B and Appendix 2 (faa.gov, fetched) |
| ex-ifr-01 | "annual, altimeter, static and transponder tests within 24 calendar months" read as if the annual were a 24-month item. | "a current annual, the altimeter, static system and transponder tests within 24 calendar months" | 14 CFR 91.409, 91.411, 91.413 (reasoning) |
| ex-af-01 | TAF change group written "FM1900" (pre-2008 four-digit form; ex-wx-05 in the same file uses the correct six-digit form). | "FM041900" | AIM 7-1-28 TAF key (format; reasoning) |

## Checked and found correct (no change)

Verified from sources fetched in this review:
- 61.56(a), (c), (d), (e), (h) lettering and content; 61.57(c)(1), (d) (6 calendar months, 6 approaches, holding, intercepting/tracking, IPC after more than 6 further calendar months, who may give it).
- Instrument ACS FAA-S-ACS-8C Appendix 1 IPC table: III.B, IV.B, V.A, VI all, VII.B/C/D (B and C multiengine only), VIII all; Area II Task C is "Instrument Flight Deck Check".
- 91.129(i): current text is the general "appropriate clearance" rule (the old "taxi to" sentence is gone), consistent with ex-as-06.
- AIM 7-1: G-AIRMET issued every 6 h, snapshots no more than 3 h apart to 12 h; Tango "sustained surface winds greater than 30 knots"; SIGMET valid 4 h; Convective SIGMET criteria (the 1-hour validity now in the AIM is not stated in the examiner data, so no conflict with the bank); 7-1-27 Thunderstorm Flying (do not fly under, 20 miles); 7-1-24 microburst figures (under 1 mile, 2 1/2 miles outflow, 6,000 fpm, 45 kt / 90 kt shear, seldom over 15 minutes).
- AIM 7-3: snowflake icon and temperature, corrections on designated segments, advise ATC except for the final segment, do not change the altimeter setting.
- PA-44-180 POH: gear held up by hydraulic pressure, squat switch on left main, emergency extension 100 KIAS max, feathering lock 950 rpm, feathering about 6 seconds, nitrogen pressure and spring toward feather, Janitrol heater about 1/2 gph from the left tank, cool-down 15 s in flight / 2 min on the ground, single-engine final 90 KIAS with 25 degrees flap, 75 KIAS abort heading.
- MOSAIC sport pilot facts (59 KCAS VS1, four seats, one passenger, night needs medical or BasicMed plus training, no instrument privileges, effective Oct. 22, 2025) against the EAA FAQ.

Checked by reasoning / own knowledge of the rules (not re-fetched here): 61.23 durations and BasicMed limits, 61.113(i), 61.133/119.1(e), 61.3, 61.51, 91.3, 91.17, 91.103, 91.107, 91.109, 91.117, 91.119, 91.151, 91.155, 91.157, 91.159, 91.167, 91.169, 91.171, 91.175(c)-(k), 91.177, 91.185, 91.205, 91.207, 91.211, 91.213(d), 91.215/91.225, 91.409-91.417, NTSB 830; AIM holding (teardrop entry geometry in ex-ifr-05 re-derived: inbound 315, holding side southwest, heading 180 lies in the 70-degree teardrop sector, teardrop heading 165), additional reports (2 minutes), lost-comm worked example (6,000 / 8,000 / 9,000 / back to 8,000), alternate 1-2-3 and 600-2 / 800-2, GPS/WAAS alternate planning, RAIM satellite counts, VOR MON, ILS dimensions, circling radii and categories, visual/contact approach, LAHSO, wake turbulence, special use airspace; all arithmetic (crosswinds in ex-wx-05 and ex-perf-05, fuel 50+10+15=75 and 33 gal margin, 200 ft/NM at 90 kt = 300 fpm, 1.3 x 55 = 72, 600/300 = 2 NM, 60-degree bank 1.41); all C172S and PA-44 V-speeds, weights and fuel figures against SPEC values and the bank; VMC factors, critical engine/PAST, zero sideslip (stated as best climb, not lowest VMC), OEI climb loss, engine-out flows.

No contradiction with the audited bank remains. The listed bank facts (Convective SIGMET up to 1 hour, G-AIRMET CONUS only, zero sideslip, BasicMed limits, Nav III vacuum standby attitude indicator) are either matched or not stated in the examiner data. Instructor-certificate expiry, the 60-hour diphenhydramine wait and "Gulf of America" in 91.225 do not appear in the examiner data.

## Open doubts (not changed)

1. ex-wx-03: datalink NEXRAD "15 to 20 minutes old"; the bank says "5-20 minutes". Both are defensible readings of AIM/NTSB guidance; the age statement itself was not located in the part of AIM 7-1 fetched.
2. ex-pa44-03: the POH wording for the flap trigger is "gear selector UP and flaps in the second or third notch"; the examiner paraphrases this as gear not down with flaps at 25 or 40 degrees. Later-serial POHs may differ slightly; the line carries the "confirm in your POH" flag.
3. ex-c172-05 / ex-c172-06: the LOW VOLTS checklist items, 27.5 V, the 20 V standby-battery changeover and "at least 30 minutes", and the vacuum standby attitude indicator are from the Nav III manual the author fetched and from the bank; the C172S manual was not re-fetched in this review. Later Nav III airplanes have an electronic standby instrument, so this is serial-number dependent.
4. ex-in-02: suction "about 4.5 to 5.5 in. Hg" is the PHAK generic range; the Seminole's own gauge range was not found in the POH text fetched.
5. ex-pa44-04: crossfeed "level flight only" and electric pump usage (start, takeoff, landing, selector changes) were not in the POH portion fetched; they match the bank and the ATP supplement cited by the author.
6. ex-cur-10: AC 61-98E date and FAA Order 7930.2U were taken from the author's source list and the bank's audit notes; not re-fetched.
7. ex-perf-03: "three adults, bags and full fuel will very likely be over gross in a 172S" depends on the airframe's empty weight; it is close to the limit rather than certainly over.
8. The file header comment points to "audit-logs/examiner-sources.md"; the file is actually at audit/examiner-sources.md in the repo. Comment only; left untouched.
