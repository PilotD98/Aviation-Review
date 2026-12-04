# Audit log: data-weather.js, data-aero.js, data-systems.js, data-aeromed.js

Audit date: 2026-12-04. Every item in the four files was read in full (weather 49, aero/multi 92, systems 41, aeromed 38 = 220 items).
Item counts are unchanged and all four files parse. Items changed: weather 40 (17 content + 23 citation-only), aero/multi 25 (21 + 4), systems 6 (5 + 1), aeromed 9.

## Sources used (abbreviations in the tables)

| Key | Source |
|---|---|
| AIM 7-1 | https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_1.html (current AIM; paragraphs 7-1-1 to 7-1-29) |
| AIM 7-4 | https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_4.html |
| AIM 7-6 | https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_6.html |
| AIM 8-1 | https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap8_section_1.html |
| AIM 6-2 | https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap6_section_2.html |
| SCN 26-85 | NWS Service Change Notice 26-85, Convective SIGMET changes effective 1 Dec 2026: https://www.weather.gov/media/notification/pdf_2026/scn26-85_Convective_SIGMET_Changes.pdf ; also https://aviationweather.gov/help/upcoming/ ; live bulletin 04 Dec 2026 1555Z "VALID UNTIL 1655Z" at https://mesonet.agron.iastate.edu/wx/afos/p.php?pil=SIGC |
| SCN 24-92 | NWS notice retiring CONUS text AIRMETs on 27 Jan 2025: https://weather.gov/media/notification/pdf_2023_24/scn24-92tac_airmet_retirement.pdf |
| AWH | Aviation Weather Handbook. Current edition FAA-H-8083-28B (2 Apr 2026; table of contents seen at https://cdn11.bigcommerce.com/s-m5qljysoqy/content/look-inside/8083-28B.pdf). Body text read from the 2022 edition (same chapter numbering): https://skybrary.aero/sites/default/files/bookshelf/34773.pdf |
| AFH 13 | Airplane Flying Handbook FAA-H-8083-3C Ch. 13: https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/14_afh_ch13.pdf ; chapter list: https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook |
| PHAK 5 | PHAK FAA-H-8083-25C Ch. 5: https://www.faa.gov/sites/faa.gov/files/07_phak_ch5_0.pdf |
| AC 90-23G | https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_90-23G.pdf |
| PA-44 POH | Piper PA-44-180 POH, Report VB-1942 (S/N 4496174 and up), copy at https://www.andrews.edu/cp/aviation/resources/seminole-poh.pdf |
| 172S POH | Cessna 172S Nav III POH copy at https://sanfernando35.cap.gov/media/documents/c172gfc700poh_F8505EA32059C.pdf |
| AME Guide | FAA AME Guide medication pages (updated 09/30/2026): https://www.faa.gov/ame_guide/media/DNI_DNF_tables.pdf and https://www.faa.gov/ame_guide/media/AllergyAntihistamineImmunotherapyMedication.pdf ; FAA OTC guide: https://www.faa.gov/sites/faa.gov/files/ame_guide/pharm/dni_dnf/OTCMedicationsforPilots.pdf |
| CFR | 14 CFR 91.17, 91.207, 91.211, 91.527 read at https://www.law.cornell.edu/cfr/text/14/ (ecfr.gov refused automated access) |

## Content changes

### data-weather.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| weather-mcq-028 | Convective SIGMET "valid 2 hours"; "large areas of strong thunderstorms"; exp implied text AIRMETs still exist in CONUS; SIGMET 6-hour exception listed for volcanic ash only | Valid for up to 1 hour (shortened from 2 hours on 1 Dec 2026); "areas of thunderstorms with heavy or greater precipitation"; CONUS AIRMETs are G-AIRMET only since Jan 2025 (text remains for AK/HI), snapshots no more than 3 h apart out to 12 h; 6 h for volcanic ash and tropical cyclones | AIM 7-1 (7-1-6); SCN 26-85; SCN 24-92 |
| weather-oral-006 | "valid two hours"; "VIP level 4 or greater" criterion (obsolete wording) | Valid up to one hour (two until Dec 2026); "heavy or greater precipitation affecting 40% of 3,000 sq mi" | AIM 7-1 (7-1-6); SCN 26-85 |
| weather-mcq-013 | Said AIM 7-1-27 tells pilots to clear tops by 1,000 ft per 10 kt of wind | Rule removed; now cites the current items (no flight beneath or under the anvil; tops 35,000 ft or higher are extremely hazardous) and notes the old rule is gone | AIM 7-1 (7-1-27 list read in full); AWH 22.8.2 |
| weather-card-004 | Same 1,000 ft per 10 kt rule | Replaced with tops 35,000 ft+ extremely hazardous; circumnavigate 6/10 coverage | AIM 7-1 (7-1-27) |
| weather-oral-002 | Same rule in answer and key points | Replaced as above | AIM 7-1 (7-1-27) |
| weather-mcq-014 | "most intense winds in the first 2–4 minutes" | Winds increase for about the first 5 minutes; peak lasts about 2–4 minutes | AIM 7-1 (7-1-24) |
| weather-card-005 | "Horizontal extent ~1–2.5 miles, vertical depth ~1,000 ft; peak intensity in first 2–4 min" | Downdraft under ~1 mile across, outflow up to ~2.5 miles; winds build ~5 min, peak ~2–4 min | AIM 7-1 (7-1-24) |
| weather-mcq-017 | Rime band given as −10 to −20°C | Rime typically colder than about −15°C; mixed about −10 to −15°C; clear warmer than −10°C (unchanged) | AWH Ch. 20 |
| weather-card-006 | Same rime band; icing intensities cited to AIM 7-1-20 | Rime colder than ~−15°C, mixed ~−10 to −15°C; intensities cited to AIM 7-1-19 | AWH Ch. 20; AIM 7-1 |
| weather-oral-003 | Same rime band in answer and points | Corrected as above | AWH Ch. 20 |
| weather-mcq-021 | Keyed answer said mountain wave needs 40 kt, attributed to cancelled AC 00-6B | About 20 kt or more at ridge level; exp cites the handbook's 20 kt and the AIM's 15 kt, and flags 40 kt as old study material | AWH Ch. 16; AIM 7-6 (7-6-7) |
| weather-mcq-002 | Moist adiabatic rate given as 1.2–1.5°C/1,000 ft | About 1.2°C (very warm air) to nearly 3°C (very cold air), 2°C typical | AWH Ch. 12 |
| weather-card-001 | Same | Same correction | AWH Ch. 12 |
| weather-oral-001 | Same (answer and points); "AIRMET/SIGMET" | Corrected; "G-AIRMET/SIGMET" | AWH Ch. 12; AIM 7-1 |
| weather-scen-001 | Said both TEMPO and PROB30 apply to the ETA window; PROB30 2201/2204 starts 2 hours after the 2300Z ETA | TEMPO (2200Z–0100Z) covers the ETA; PROB30 begins at 0100Z. Keyed answer unchanged | Arithmetic on the TAF in the stem |
| weather-mcq-010 | "A flight toward a low with a tailwind ... drifts you to the right" (self-contradictory) | Flying toward lower pressure in the Northern Hemisphere the wind is from the left, so you drift right | Internal consistency (circulation described in the same item) |
| weather-oral-004 | Key point named the Flight Service contractor | Now "Flight Service (1800wxbrief.com or 1-800-WX-BRIEF)". Standard/abbreviated/outlook briefings and the VFR-not-recommended statement were confirmed still current | AIM 7-1 (7-1-5) |

Citation-only changes (cancelled AC 00-6B / AC 00-45H / AC 00-54 replaced by the Aviation Weather Handbook chapter; AIM paragraph numbers corrected): weather-mcq-002, 003, 007, 008, 011, 012, 015, 016, 017, 019, 021, 022, 023, 024, 025, 026, 027, 028; weather-card-001, 003, 004, 006, 007, 008, 009; weather-scen-001 to 005; weather-oral-001 to 006. Chapter mapping used: stability Ch. 12–13, fronts Ch. 11, mountain weather Ch. 16, fog Ch. 18, turbulence Ch. 19, icing Ch. 20, thunderstorms Ch. 22, METAR/PIREP Ch. 24, advisories Ch. 26, TAF/FB Ch. 27 (source: AWH table of contents, 28B).

### data-aero.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| multi-mcq-008 | Said zero sideslip gives "the lowest Vmc"; bank "2–3°"; ">5° bank" as the point where performance falls | Zero sideslip (about 2° bank; AFH 1½–2½°, Seminole POH 2–3°) gives best climb only; Vmc is lower at the 5° certification bank; AFH wants at least 5° initially, then ~2°; climb suffers beyond ~2–3° | AFH 13 (OEI climb performance; low-altitude engine failure); PA-44 POH Sec. 4 |
| multi-card-005 | Same "lowest Vmc" and ">5°" claims | Corrected as above | AFH 13 |
| multi-oral-005 | Same, in answer and points | Corrected as above | AFH 13 |
| multi-card-006 | Initial bank "2–3° toward the good engine" | At least 5° initially, reducing to ~2° zero sideslip for the climb | AFH 13 |
| multi-scen-002, multi-oral-006, multi-oral-008 | "slight bank" at the moment of failure; scen-002 stem had a nonsensical "1,200 ft of altitude to pattern altitude" at 600 ft AGL | "about 5° of bank"; stem now "Pattern altitude is 1,000 ft AGL" | AFH 13 |
| multi-mcq-010 | Called the windmilling prop the single greatest drag item and ranked gear, then flaps, next | Question now specifies gear and flaps already up; exp gives AFH wording and the Seminole POH climb penalties (windmilling 200 fpm, gear 250, gear + flaps 25° 490, gear + full flaps 525) | AFH 13; PA-44 POH Sec. 3.9 |
| multi-mcq-016 | Feather forces given as spring + counterweights; exp said nitrogen is only for unfeathering; one distractor ("nitrogen charge drives the blades toward feather...") was partly true for the Seminole | Keyed answer: nitrogen (air) charge + spring, aided by counterweights; distractor replaced; exp separates the hub nitrogen charge from the unfeathering accumulator | PA-44 POH Sec. 7 (propellers); AFH 13 |
| multi-card-007, multi-oral-004, multi-scen-004 | Same omission of the nitrogen charge; scen-004 said terrain was "1,000–1,500 ft" above a 5,500 ft ceiling with 6,000–7,000 ft terrain | Nitrogen charge added; "500–1,500 ft" | PA-44 POH Sec. 7; arithmetic |
| multi-oral-003 | Illustration said a twin needs 60–70% of total power for level flight (which would make one-engine level flight impossible and contradicts the 80–90% figure) | Illustrative ~40% required / ~60% excess; about 10% or less left after a failure | AFH 13 (80–90% loss); arithmetic |
| multi-card-010 | "configure early but keep drag items (full flaps) until landing is assured" (ambiguous) | "hold off on full flaps until landing is assured" | AFH 13 |
| aero-mcq-010 | Attributed "about 7 percent at half a wingspan" to the PHAK | PHAK figures: 47.6% at 1/10 span, 23.5% at 1/4 span, 1.4% at one span | PHAK 5 |
| aero-mcq-012 | Asked which left-turning tendency is "strongest"; the torque distractor was a true statement and no FAA source ranks them | Asks which tendency exists because of high angle of attack; exp no longer claims P-factor is "dominant" | PHAK 5 (tightened for a single defensible answer) |
| aero-mcq-017, aero-card-005 | "about 300–500 fpm" and "up to roughly 900 ft below", cited to AIM 7-4-4, which contains neither | Several hundred fpm; typically ~500–1,000 ft below (PHAK figure), more behind heavies/supers; crosswind stated as 1 to 5 kt | AIM 7-4 (7-4-4); PHAK 5 Fig. 5-13; AC 90-23G |
| aero-mcq-018 | exp: "2-minute interval behind a departing heavy or super" | 2 minutes behind a heavy, 3 behind a super; from an intersection 3 behind a heavy, 4 behind a super | AIM 7-4 (7-4-9) |
| aero-scen-002 | "about 14 knots above" Va (104 vs ~91) | "about 13 knots" | Interpolation of 172S POH Va table |
| aero-oral-002 | Computed Va as 48 KIAS × √3.8 ≈ 94 and explained the POH's 105 as the manufacturer choosing a higher value | Calculation done in calibrated airspeed: 53 KCAS × √3.8 ≈ 103 KCAS, matching the POH 105 KIAS | 172S POH (Va table verified; see doubts for the 53 KCAS figure) |

Citation-only: aero-mcq-022 (AFH Ch. 9 → Ch. 7, eights-on-pylons), aero-card-006 (→ AFH Ch. 7 and Ch. 10), aero-scen-001 (AFH Ch. 4 → Ch. 6), aero-oral-005 (added AFH Ch. 5); aero-mcq-017 and aero-card-005 gained PHAK Ch. 5. Source: AFH chapter list (FAA-H-8083-3C).

### data-systems.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| systems-mcq-013 | Said the Nav III 172S has an electric standby attitude indicator and "no vacuum system" | Vacuum-driven standby attitude indicator from one engine-driven vacuum pump (LOW VACUUM annunciation, GYRO flag); pitot-static standby ASI/altimeter | 172S POH Sec. 7 and Sec. 3 |
| systems-card-007 | Same | Same correction | 172S POH Sec. 7 |
| systems-mcq-009, systems-card-005 | Seminole feather forces listed as spring/counterweights only | Nitrogen charge + spring (+ counterweights) | PA-44 POH Sec. 7 |
| systems-mcq-005 | "partial heat ... can move the mixture into the icing range" | "...can leave the carburetor in, or move it into, the icing temperature range" | Wording fix |
| systems-mcq-019 (citation) | Cited AIM 8-1-1 (Fitness for Flight) for fuel identification | PHAK Ch. 7 | AIM 8-1 |

### data-aeromed.js

| Item id | What was wrong | What it now says | Source |
|---|---|---|---|
| aeromed-mcq-014 | Keyed answer: 30 hours after diphenhydramine (5 × dosing interval) | 60 hours (FAA's published wait for diphenhydramine, 5 × max half-life); 5 × dosing interval is the fallback when half-life is unknown; cetirizine/levocetirizine noted as sedating; citation updated | AME Guide (updated 09/30/2026); FAA OTC guide |
| aeromed-oral-003 | "at least five dosing intervals" | 5 × maximum half-life (60 h for diphenhydramine) or 5 × dosing interval | AME Guide |
| aeromed-mcq-013 | Said the AIM states the body needs about 3 hours to clear one drink | AIM wording: one ounce of liquor, one bottle of beer, or four ounces of wine can impair, detectable in breath and blood for at least 3 hours | AIM 8-1 (8-1-1) |
| aeromed-mcq-015 | Stem ("I've flown in worse than this...") fit macho as well as invulnerability | Stem now unambiguously invulnerability | Tightened |
| aeromed-card-005 | Autokinesis "after 6–12 seconds" (not an FAA figure) | "when stared at for many seconds" | AIM 8-1 (8-1-5) |
| aeromed-mcq-003, aeromed-card-006 | "Rapid decompression roughly halves" TUC | "can cut these by as much as half" | Tightened (see doubts) |
| aeromed-scn-004 | "two paying passengers" on a Part 91 trip (would be an illegal charter) | "two colleagues as passengers" | Internal consistency |
| aeromed-oral-001 | Saturation "falling into the high 80s" at 11,500 ft (no FAA source) | "around 90 percent or lower for many people" | Softened; no FAA figure found |

## Verified and left unchanged (highlights)

- AIM paragraph numbers 7-1-5, 7-1-6, 7-1-18, 7-1-21, 7-1-24, 7-1-27, 7-1-28, 7-4-4/6/9, 8-1-1 to 8-1-6, 6-2-4 match the current AIM.
- TAF/METAR coding (PROB30 not in first 9 hours, TEMPO, no BECMG in NWS TAFs, WS to 2,000 ft, VC 5–10 sm, FG < 5/8 sm, BR, VV, AO2, SLP); FB coding rules; PIREP format and urgent criteria; 20-mile thunderstorm avoidance; microburst 6,000 fpm / 45 kt / 90 kt shear / 15 min.
- 14 CFR 91.211, 91.17, 91.207, 91.527; AIM scuba, oxygen, night-vision, illusion and ELT guidance.
- AFH Ch. 13: Vmc certification conditions, weight/CG/gear/altitude effects, >3 kt per degree of bank, 80–90% climb loss, 50 fpm single-engine service ceiling, accelerate-stop/go definitions, Vsse rule, 50% of Vmc, 3,000 ft AGL limits, ~800 RPM start locks, crossfeed guidance, gear-down takeoff rejection.
- PA-44 POH: Vmc 56, Vyse 88, Vxse 82, Vsse 82, Vr 75, Vfe 111, Vlo 109/140, Vle 140, Vno 169, Vne 202, Va 135/112, 17 kt crosswind, 3,800/3,816 lb, 110/108 gal, 950 RPM feathering lock, gear system, horn conditions (14 in, second/third flap notch, selector up on ground) and mute, stall warning detectors and squat switch, crossfeed procedure, flaps 10/25/40.
- 172S POH: mag check 150/50 at 1,800 RPM, Va 105/98/90, Vfe 110/85, Vno 129, Vne 163, Vx 62, Vy 74, glide 68, 15 kt crosswind, 56/53 gal, LOW FUEL at 5 gal for 60 s, 28 V / 60 A / 24 V, standby battery at least 30 min, pneumatic stall warning 5–10 kt, 5 qt minimum oil, preheat below 20°F.

## Items not fully verified, and why

- PHAK chapters other than Ch. 5 (Ch. 2, 7, 8, 10, 11, 12, 17) could not be opened as text; items citing them (TUC table, 10% weight = 21% takeoff distance, risk matrix terms, DECIDE/3P/5P, hazardous attitudes, pitot-static blockage behaviour, carb-ice range, fuel colours) were checked against my knowledge of the handbook only.
- weather-mcq-020: the moderate-turbulence wording and the occasional/intermittent/continuous fractions sit in AIM Table 7-1-21, which did not come through in the fetch; the paragraph number was confirmed, the table text was not.
- weather-oral-005, weather-mcq-015: the wind-shear cues (±15 kt, ±500 fpm, ±5° pitch, 1 dot) come from the former AC 00-54. The handbook confirmed 15 kt and 500 fpm; the 5° and 1-dot cues were not located in the handbook text I could read.
- Aviation Weather Handbook body text was read from the 2022 edition; only the table of contents of the current 28B (April 2026) was available. Chapter numbers match, but section-level wording in 28B was not compared.
- Commercial ACS wording for the Vmc demonstration (multi-mcq-019, multi-card-009) was not opened.
- multi-mcq-009, multi-oral-003: Seminole climb rates (about 1,200 fpm two-engine, about 200 fpm single-engine) and the "few thousand feet" single-engine service ceiling were not checked against POH Section 5 charts (charts did not extract).
- PA-44 stall speeds (Vso 55, Vs1 57) and Vx/Vy 82/88 for all engines: Vx 82 and Vy 88 confirmed in Sec. 4; the stall speeds are from SPEC.md and were not found in the extracted text. The POH does state Vmca 56 "is a stalled condition".
- aero-oral-002: the 53 KCAS clean stall speed for the 172S is from memory of the POH; the Va table itself was verified.
- systems-mcq-012, systems-card-006, systems-scen-001, systems-oral-003: the list of what is on the 172S essential bus (and that transponder and flaps are not) was not found in the POH text that extracted. The items already say to verify against the airplane's POH.
- systems-mcq-017: the count of 13 fuel drains was not in the extracted POH text (SPEC.md value).
- multi-mcq-016 and related: blade counterweights on the Seminole's propellers are described by the AFH for light twins in general; the Seminole POH names only nitrogen pressure and a spring. Wording reflects both.
- aeromed-mcq-019, aeromed-card-008, aeromed-oral-005: AC 120-51E and the TEM definitions were not re-opened.
- aeromed-mcq-014: the statement that sedating antihistamines figure in a significant share of fatal-accident toxicology findings was not sourced.
- aeromed TUC "as much as half" after rapid decompression: not located in a fetched FAA source.
- 14 CFR 61.53 was not opened (ecfr.gov blocked automated access; other sections were read on Cornell LII).

## Notes for the owner (outside my files)

- SPEC.md says later Seminoles have a 28 V system. The 2006 POH (VB-1942, S/N 4496174 and up) describes two 14-volt, 60-amp alternators and a 12-volt battery. No item in my files depends on this, but the SPEC line is questionable.
- SPEC.md still lists "AC 00-6B" and "AC 00-45H" as example citations; both are cancelled and consolidated into the Aviation Weather Handbook.
- The PA-44 POH is internally inconsistent on the stall-warning preflight: Sec. 4.9d and 7.33 say a squat switch prevents activation on the ground; Sec. 4.41 says to lift the vanes with the battery on to hear the horn. systems-mcq-015 follows 4.9d/7.33 and was left as is.
