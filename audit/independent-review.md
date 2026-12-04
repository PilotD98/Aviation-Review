# Independent review of the auditors' edits (data-*.js)

Review date: 2026-12-04. Scope: the full `git diff -- 'data-*.js'` (12 files, 342 changed lines, about 190 changed items/lesson passages), read end to end as a word-level diff, plus the full text of every changed MCQ/scenario whose stem, choices or key-relevant explanation changed. data-examiner.js and index.html were read-only for me and were not touched.

## Result in one line

No auditor edit was found to be wrong. Three small corrections were made (one imprecision introduced by an edit, two cross-bank inconsistencies the edits left behind). All files parse; 700 bank ids and 46 lesson ids are unique; every mcq/scenario has 4 choices and a valid `a`.

## Corrections I made

| Item | Problem | Now | Source |
|---|---|---|---|
| ops-scn-001 (data-ops.js), exp | New text said that with four segments a 13-hour FDP "would require a 0700-1159 report". Table B also gives 13 h for four segments at 1200-1259. | "0700-1259 report" | Table B to Part 117, read at law.cornell.edu/cfr/text/14/appendix-Table_B_to_part_117 (all ten rows) |
| weather-mcq-028 (data-weather.js), keyed choice and exp | Still said AIRMET Tango surface winds "30 kt or more", while the edited weather-mcq-104, the weather-metar-taf lesson and data-examiner.js say "greater than 30". | "greater than 30 kt" in both places | AIM 7-1-6 (CONUS G-AIRMET list: "Sustained surface winds greater than 30 knots"). Note AIM 7-1-4 and the Alaska text example say "30 knots or more/greater", so the old wording was not strictly false, only inconsistent. |
| airspace-mcq-007 area, data-airspace.js line 158 (item not touched by the auditors), exp | Still said "Gulf of Mexico" while regs-mcq-032, regs-card-010, nav-mcq-013 and the airspace-classes lesson were changed to "Gulf of America". | "Gulf of America (formerly Gulf of Mexico)" | 14 CFR 91.225(d)(5) at law.cornell.edu/cfr/text/14/91.225 |

No auditor edit was reverted.

## Verified against a source I fetched myself today

- Convective SIGMET 1 hour: AIM 7-1-6 now reads "The forecast is valid for up to 1 hour", issued H+55, no outlook described. NWS SCN 26-85 says 2 h to 1 h "on or about December 1, 2026, at 1200 UTC". Live bulletins from aviationweather.gov issued 041755Z read "VALID UNTIL 1855Z", so the change is in effect. Criteria wording (heavy or greater precipitation over 40% of 3,000 sq mi) matches the AIM.
- SIGMET 4 h, 6 h for tropical cyclones and volcanic ash; G-AIRMET issue times 0245/0845/1445/2045Z, snapshots no more than 3 h apart to 12 h; LLWS below 2,000 ft AGL (AIM 7-1-6).
- AIM 7-1-27: full Do/Don't list read; the "1,000 ft per 10 kt" overflight item is gone; 20 miles, 6/10 coverage and tops 35,000 ft items are present. AIM 7-1-24 microburst size, 6,000 fpm, 45 kt/90 kt, 15 min, 2-4 min peak.
- AIM 7-4-4 and 7-4-9: several hundred fpm; 100-200 ft of the ground, 2-3 kt lateral; 1-5 kt crosswind; 2 min behind heavy, 3 behind super; 3 and 4 min for intersection/opposite direction; small behind large intersection 3 min waivable.
- AIM paragraph renumbering: 2-1-7 Control of Lighting, 2-1-8 Pilot Control, 2-1-9 Beacons, 2-1-10 Taxiway Lights; 4-3-20 Standard Taxi Routes, 4-3-21 Exiting the Runway; 5-1-3 "Notice to Airmen (NOTAM) System", 5-1-4 OIS, 5-1-5 Flight Plan VFR, 5-1-14 Closing; keyword list ends GPS TESTING, PRN (GPS); no SAA NOTAM type; 5-6-4 ADIZ, 5-6-13/5-6-14 interception; 7-1-22 to 7-1-29 titles.
- AIM 7-6-7: mountain wave "15 knots or better". Aviation Weather Handbook (2022 text) 16.2.6.5: "whenever the wind flow at ridge level exceeds about 20 kt"; 20.3.4: rime colder than -15 C, clear warmer than -10 C, mixed between.
- AIM 1-1-18 WAAS missed-approach scaling (0.3 NM to the turn initiation point when the first leg is a TF within 3 degrees; otherwise 1 NM).
- 14 CFR 91.225(d)(5) "Gulf of America", (e), (g) (inoperative: any time; not equipped: 1 hour before).
- 14 CFR 61.195(h): the three alternatives for training initial CFI applicants (24 months + 200 h; 5 applicants at 80%; FIEQTP after the hours).
- 14 CFR 135.247(a)(1),(a)(2),(b): category/class/type, sole manipulator, night period, full stop only for tailwheel in (b). (The turbine multi-pilot alternative in (a)(3) does use full-stop night landings; the cards' "only in tailwheel airplanes" is accurate for the basic rule and for the PA-44.)
- 14 CFR 121.333(c)(2),(c)(3): FL410/FL350 quick-don exception; one pilot leaving the controls above FL410.
- 14 CFR 119.1(e): balloons or gliders; powered-lift or rotorcraft in (e)(4)(v) and (e)(7).
- Table B to Part 117 (all cells).
- AFH Ch. 13 (FAA PDF): at least 5 degrees (max 10) initially; climb suffers beyond about 2 or 3 degrees; zero sideslip varies 1.5 to 2.5 degrees; ball one-third to one-half; windmilling prop drag as great as the whole airframe's parasite drag; full flaps more drag than gear; counterweights plus spring or high-pressure air; about 800 rpm lock pins; Vmc rises more than 3 kt per degree of bank less than 5.
- PA-44-180 POH (VB-1942 copy): climb penalties 200 / 250 / 490 / 525 fpm; 2 to 3 degree bank, half ball; 950 rpm; emergency gear extension 100 KIAS and steps; Vmca 56.
- FAA AME Guide DNI/DNF table (dated 09/30/2026): diphenhydramine 60 hours; 5 x max half-life, else 5 x max dosing interval.

## Checked by reasoning or memory only (not re-fetched)

- "Vmc is lower at 5 degrees of bank than at zero sideslip": follows from the AFH statements above; the AFH does not say it in one sentence.
- Hold-entry sector wording (ifr-mcq-101, ifr-card-101, ifr-holding thumb rule): worked through geometrically; the three descriptions agree with each other and with the worked example.
- weather-scen-001 TAF times, aero-scen-002 (13 kt), aero-oral-002 (53 KCAS x sqrt 3.8 = 103), multi-oral-003 percentages, emerg-scn-001 groundspeed: arithmetic rechecked.
- From memory, consistent with what I know of the rules: BasicMed 61.113(i) limits; 47.40; 91.205(b)(11),(e); 91.207(e),(f); 91.213(d); InFO 15012; 61.197/61.199/61.56(f); 110.2; 135.117; 135.227 lettering; 135.243(b); 135.244 (commuter only); 135.245; 121.383(d),(e); 121.436; 121.645; 121.597; 117.5; 117.19; 61.160; 91.129(d); 91.137; Appendix G Sec. 2 (no transponder) and AIM 4-6-9 contingencies; AIM 8-1-1 alcohol wording; AIM 8-1-2 scuba; PHAK ground-effect and carb-ice figures; 172S Nav III vacuum standby attitude indicator and restart/fire-on-start steps; Seminole POH propeller description (nitrogen pressure and a large spring); spin aileron effects (AFH Ch. 5).
- Moist adiabatic 1.2 to 3 C per 1,000 ft: matches my recollection of the handbook; the chapter text did not come through the fetch.

## Contradictions found

- The two fixed above (30 kt wording; Gulf of Mexico).
- None remaining that I could find for: zero-sideslip bank, Vmc, Convective SIGMET validity, 135.244/135.247, CFI non-expiry, feathering forces, standby attitude indicator, icing bands, lapse rates, mountain wave, diphenhydramine, wake figures, Jet A weight, cancelled ACs. data-examiner.js (read only) agrees with the bank on these points.
- Cosmetic difference only: the multi-feather-zero-sideslip lesson says "about 2-3 degrees" (POH figure) where the questions say "about 2 degrees (AFH 1.5-2.5; POH 2-3)". Not a conflict.
- hialt-mcq-010 keeps the transponder in the keyed choice (attributed to AC 91-85B) while the hialt-pressurization lesson lists only the three Appendix G items. Both are correctly attributed.

## Open doubts (no edit made)

1. Convective SIGMET dating: items say "on December 1, 2026"; the notice says "on or about". Live bulletins confirm the change is in effect but I could not confirm the exact day. The lesson also says the outlook section was "dropped"; the notice describes it as replaced by a pointer to other products.
2. Aviation Weather Handbook: handbook body text was available only in the 2022 edition; items cite chapter numbers of FAA-H-8083-28/28B. Chapter numbers and the quoted figures were not compared against the April 2026 28B text.
3. weather-mcq-021 keyed choice now says "about 20 kt or more at ridge level". The handbook sentence is a rule for suspecting hazards downwind of terrain rather than a wave-formation threshold, and the AIM says 15 kt. The choice is still the only defensible one, but the number is softer than it looks.
4. Cetirizine/levocetirizine "treated as sedating" (aeromed-mcq-014): not on the DNI/DNF table I fetched; the auditor cites the AME Guide allergy page, which I did not open.
5. AC 61-98E and AC 91-79B as current editions, AC 91-85B Appendix A transponder item, 121.427/121.440/121.441 numbers, Pub. L. 111-216 sec. 212(b), JO 7110.65 3-7-2 "1,300 ft": not re-fetched.
6. 172S: which serial ranges have the electronic standby instead of the vacuum gyro is not stated anywhere I could check; items correctly say "check your airplane".
7. BasicMed effective date "18 November 2024" (regs-mcq-007) is the rule's publication/effective date as the auditor cites it; not re-fetched.
