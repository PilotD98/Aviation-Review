# Lesson audit log (data-lessons-a.js, data-lessons-b.js)

Audit date: 2026-12-04. All 46 lessons read in full. 68 text edits in 32 lessons. Both files parse; `window.LESSONS.length` is still 46, ids unchanged, every table row still matches its header width.

Source access note: ecfr.gov and federalregister.gov refused automated fetches, so CFR text was read from Cornell LII (law.cornell.edu/cfr/text/14/...), which showed amendments through 2025 (e.g. 119.1 as amended 24 July 2025). AIM text was read from faa.gov/air_traffic/publications/atpubs/aim_html (current 2026 edition).

## Corrections

| Lesson / section | What was wrong | What it now says | Source |
|---|---|---|---|
| regs-getting-current / refs | Cited AC 61-98D, cancelled 30 Oct 2024 | AC 61-98E | faa.gov AC document page for 61-98D ("Canceled per AC 61-98E") |
| regs-6157-currency / Instrument 61.57(c) | Credited a "2015 Chief Counsel interpretation"; said you had to be in IMC "from at least the FAF" | InFO 15012 (Sept 2015); transition from IMC to visual must happen on the final approach segment; established on each required segment | faa.gov/sites/faa.gov/files/pilots/training/firc/InFO15012.pdf (its footnote cites the 2009 Murphy interpretation) |
| regs-6157-currency / Safety pilot | Said a BasicMed pilot can be safety pilot only if acting PIC | Since Dec 2022, 61.113(i) covers serving as a required flightcrew member, PIC or not | law.cornell.edu/cfr/text/14/61.113 ("act as pilot in command or serve as a required flightcrew member"); 87 FR 71218 (22 Nov 2022) |
| regs-6157-currency / Check yourself | "What four things must be logged" (text and 61.51(g) list three) | "What must be logged" | 14 CFR 61.51(g)(3) |
| regs-commercial-privileges / 119.1(e) | "hot-air balloons" only; "helicopter" for (e)(4)(v) and (e)(7) | "hot-air balloons or gliders"; "rotorcraft or powered-lift" | law.cornell.edu/cfr/text/14/119.1 (Amdt. 119-22, 90 FR 35222) |
| regs-equipment-inspections / 91.205(e) (2 places) | "Above FL240" | "At and above FL240" | 14 CFR 91.205(e) |
| ifr-fuel-alternates / TEMPO warning | Attributed the TEMPO/PROB reading to "the FAA Chief Counsel" (could not be verified for Part 91) | Based on the wording of 91.169 itself; described as the standard conservative reading | 14 CFR 91.169(b)(2) |
| ifr-holding / speeds | "slow to holding speed within 3 minutes of ETA" | start the speed reduction when 3 minutes or less from the fix | AIM 5-3-8 |
| ifr-holding / timing | Outbound timing "abeam or wings level, whichever later" | over/abeam the fix whichever is later; wings level only if abeam cannot be determined | AIM 5-3-8 |
| ifr-holding / thumb-rule memo | Described sectors wrongly (parallel called the "small" sector; referenced inbound course) | Outbound course within 70 deg right of nose = teardrop, 110 deg left = parallel, rest = direct (mirror for left turns) | AIM 5-3-8 entry sectors (70 deg line); consistent with the lesson's own worked example |
| ifr-lost-comms / VFR conditions | Garbled paraphrase of the AIM note on "as soon as practicable" | Not "as soon as possible"; not required to land at an unauthorized/unsuitable airport or minutes short of destination | AIM 6-4-1 note |
| charts-approach-plate / lighting icon | "inverse 'A' with a number" (inverse/negative means pilot-controlled lighting) | "circled 'A' with a number" | FAA TPP legend / Chart Users' Guide |
| charts-enroute / T-routes | "IFR-approved GPS/WAAS receiver" | GPS (GNSS) required; WAAS not required | AIM 5-3-4 |
| charts-enroute / navaid boxes | Shadow box = "FSS or voice capability" | Shadow box = navaid and associated FSS share the same name | FAA Chart Users' Guide, IFR Enroute |
| nav-gps-waas / CDI table, Missed row | "0.3 NM until first missed waypoint, then 1.0" for all units | WAAS: 0.3 NM to the turn initiation point only if first leg is a TF within 3 deg of final, else 1.0 NM; TSO-C129: 1.0 NM immediately | AIM 1-1-17, 1-1-18 |
| ops-135-duty-pic / 135.243 table | VFR PIC "25 night" | 25 of the 100 XC hours at night | law.cornell.edu/cfr/text/14/135.243 (b)(2) |
| ops-135-duty-pic / 135.244 | Presented as applying to all 135 PICs; "check pilot or qualified PIC" | Commuter passenger ops only; make and basic model; supervised by a qualified check pilot | law.cornell.edu/cfr/text/14/135.244 |
| ops-135-duty-pic / 135.247 | Said the landings are "at night to a full stop" | 3 takeoffs/3 landings in 90 days, category/class/type; night ops need them in the night period; full stop only for tailwheel | law.cornell.edu/cfr/text/14/135.247 |
| ops-135-duty-pic / 135.297 (and Check yourself) | "135.297 check satisfies 61.57(c)" | 61.57 does not apply on company flights to a PIC meeting 135.243/135.247 (61.57(e)(2)) | 14 CFR 61.57(e)(2) |
| ops-part-117 / extensions | Implied PIC + certificate holder concurrence only above 30 min | Every extension is a joint PIC/certificate-holder decision, max 2 h, >30 min once before 30-h rest, cumulative limits, 10-day report | law.cornell.edu/cfr/text/14/117.19 |
| ops-part-117 / extensions | "Augmented FDPs may be extended up to 3 hours" | Table C FDPs also 2 hours; no 3-hour extension | 14 CFR 117.19(a)(1) |
| ops-part-117 / fitness for duty | FRMP cited to 117.7/117.9 | FRMP required by Pub. L. 111-216 sec. 212(b); 117.9 is the training program; 117.7 is the optional FRMS | law.cornell.edu/cfr/text/14/117.7, 117.9 |
| ops-atp-path / refs and body | Age 65 cited as 121.383(c) | 121.383(d),(e) | law.cornell.edu/cfr/text/14/121.383 |
| ops-atp-path / after hire | "121.411 recurrent cycle" (121.411 is check airman qualifications); blanket first-class statement | 121.427 recurrent, 121.441 proficiency check, 121.440 PIC line check; first-class every 6 months at 40+ as a captain | 14 CFR 121.427, 121.440, 121.441, 61.23(a)(1) |
| ops-atp-path / R-ATP table | 61.160(f) row said "standard experience" | 61.159 experience but only 200 XC; restriction removed at 23 with 500 XC | law.cornell.edu/cfr/text/14/61.160 (f),(g) |
| comms-emergency-atc / making the call | 121.5 guarded by "every tower, center and FSS" | military towers, most civil towers and radar facilities | AIM 6-3-1 |
| weather-stability, weather-fronts, weather-thunderstorms, weather-metar-taf / refs | Cited AC 00-6B, AC 00-45H, AC 00-54, all cancelled 22 Dec 2022 | Aviation Weather Handbook FAA-H-8083-28B (2026); AC 00-54 kept as a labelled historical source | faa.gov AC pages for 00-6B, 00-45H, 00-54; faa.gov handbooks page |
| weather-fronts / occluded front | "Cold-type occlusions are most common in the U.S." (not in FAA sources) | Sentence removed | FAA-H-8083-28B Ch. 11 |
| weather-fronts / dry line | "no temperature change" | defined by the moisture change rather than a temperature contrast | FAA-H-8083-28B sec. 11.5 |
| weather-icing / carb ice | Ice "as high as 21 C (70 F)" as the upper limit | Most likely below 70 F with RH above 80%; possible up to 100 F (38 C) at 50% RH | FAA-H-8083-28B sec. 20.4.1; PHAK Ch. 7 |
| weather-icing / 91.527 | Severe-icing ban stated without its exception | Added the SFAR 23 sec. 34 / transport-category exception | law.cornell.edu/cfr/text/14/91.527 (c) |
| weather-metar-taf / AIRMET | Implied text Sierra/Tango/Zulu AIRMETs still issued for CONUS; "30 kt or more" | CONUS is G-AIRMET only since Jan 2025 (issue times, 3-h snapshots to 12 h); surface winds greater than 30 kt; text AIRMETs remain for Alaska/Hawaii | NWS SCN 24-92 (weather.gov); AIM 7-1-6 |
| weather-metar-taf / Convective SIGMET | "valid 2 hours" | valid up to 1 hour (changed about 1 Dec 2026; outlook removed) | NWS SCN 26-85 (weather.gov); AIM 7-1-6 |
| aero-aoa-stalls / stall table and recovery paragraph | Commercial ACS said to require recovery after the full stall | Recover at first indication or after full stall, as the evaluator specifies | FAA-S-ACS-7B, CA.VII.B.S8 and CA.VII.C.S8 |
| aero-commercial-maneuvers / eights on pylons | "Enter on the downwind leg, 45 deg to the pylons, bank 30-40" | Diagonally crosswind between the pylons to a point downwind of the first pylon; bank not over 40 deg | AFH Ch. 7; FAA-S-ACS-7B CA.V.E.S5 |
| multi-vmc / demonstration step 2 | "airspeed at or above Vsse" | single-engine climb attitude about 10 kt above Vsse | FAA-S-ACS-7B CA.X.B.S2 |
| multi-feather-zero-sideslip / zero sideslip and tip | "lowest actual Vmc" at zero sideslip; wrong-way sideslip "beyond about 5 deg" | Vmc keeps decreasing with more bank; sideslip reverses beyond the zero-sideslip bank | AFH Ch. 13 |
| systems-c172s / electrical and limits (2 places) | "electric standby attitude indicator"; "No vacuum system on a Nav III airplane" | Most Nav III airplanes have an engine-driven vacuum pump for the standby attitude indicator; later airplanes use an electronic standby | Cessna 172S Nav III Information Manual (2005), Sec. 2 and 3 (VAC indicator, vacuum pump failure note) |
| systems-pa44 / crossfeed | Wrong explanation of why both selectors must not be on X-FEED | POH prohibition; each engine would draw only from the opposite tank | PA-44-180 POH Sec. 7 (not re-fetched; logic correction) |
| airspace-classes / Class B entry | "student/sport/recreational with the 61.95 endorsement" | student (61.95), sport (61.325), recreational (61.101(d)) | 14 CFR 91.131(b)(1) |
| airspace-classes / ADS-B | "Gulf of Mexico" | "Gulf of America" as 91.225 now reads | law.cornell.edu/cfr/text/14/91.225 (d)(5) |
| airspace-classes / ADS-B exemption | No-electrical-system aircraft said to be exempt above Class B/C | Exempt only from the veil and high Class E, outside A/B/C and below the B/C ceiling or 10,000 MSL | 14 CFR 91.225(e), 91.215(b)(3),(b)(5) |
| airspace-classes / deviations | Inoperative unit needs a request "at least an hour" ahead | Inoperative: any time; not equipped: at least 1 hour before | 14 CFR 91.225(g), 91.215(d) |
| airspace-signs-incursions / signs | "lower number on the left (27-9)"; invented meaning for "27 ->" | Numbers arranged to match thresholds; single number at runway beginning; yellow arrow sign is a destination sign | AIM 2-3-8 |
| airspace-signs-incursions / incursion step 3 | Single crossing instruction for centerlines "less than 1,000 ft" apart | 1,300 ft or less, at approved airports | FAA JO 7110.65 para. 3-7-2 |
| airspace-sua-tfr-notam / 91.137(a)(3) | Entry "on a flight plan filed with FSS and in radio contact" | The four conditions in 91.137(d) | law.cornell.edu/cfr/text/14/91.137 |
| airspace-sua-tfr-notam / intercept warning | "AIM 5-6-2 has the signals" | AIM 5-6-13 and 5-6-14 | AIM Ch. 5 Sec. 6 |
| airspace-sua-tfr-notam / NOTAM table | Keyword "(O) other" | "GPS TESTING, PRN (GPS)" | AIM 5-1-3 keyword table |
| airspace-sua-tfr-notam / sources | "Notices to Air Missions Publication"; no mention of the name change | "Notices to Airmen Publication (NTAP)"; NOTAM is again Notice to Airmen | AIM 5-1-3 |
| perf-takeoff-landing / refs | AC 91-79A (cancelled 28 Aug 2023) | AC 91-79B | faa.gov AC page for 91-79A |
| emerg-single-engine / restart flow | Selector before shutoff valve | Shutoff valve ON, then selector BOTH | C172S Nav III Information Manual Sec. 3 |
| emerg-single-engine / fire during start | "about 1,700 rpm" | 1,800 rpm | C172S Nav III Information Manual Sec. 3 |
| emerg-single-engine / forced landing | "above about 500 fpm is injurious" | flat touchdown well in excess of 500 fpm on a hard surface can be injurious | AFH Ch. 18 |
| emerg-single-engine / declaring | 121.5 "guarded by ATC, FSS and most airliners" | military towers, most civil towers, radar facilities; many airliners monitor | AIM 6-3-1 |
| emerg-imc-ice-electrical / step 3 | Standard-rate 180 contradicted the 10 deg bank limit in step 2 | AFH shallow bank for non-instrument pilots; standard rate for a current instrument pilot | AFH Ch. 18 |
| emerg-imc-ice-electrical / warning | 178-second figure attributed to the AFH | Attributed to the 1954 University of Illinois study; "not an AFH figure" | AFH Ch. 18 (figure absent) |
| hialt-pressurization / Part 121 | Said the 2020 amendment raised the large-airplane quick-don threshold from FL350 | 2020 amendment changed 121.333(c)(3): remaining pilot dons mask above FL410 (was FL250) | law.cornell.edu/cfr/text/14/121.333; 85 FR 16900 |

## Checked and found correct (no change)

61.56 incl. (f) as amended 2024; 61.57(c),(d) and IPC task table (ACS-8C Appendix 1); 61.23 durations; BasicMed limits; 91.155/91.157/91.159/91.179/91.151 tables; 91.167/91.169; GPS/WAAS alternate rules; holding speeds, clearance items, entry example; 91.185; 91.175(c)-(k) incl. RVR table; 135.225(e); departure 35/400/200 and 152 ft/NM; 97.3 categories; expanded circling ("negative C"); VOR service volumes, MON, 91.171; RAIM/FDE, LOI actions, cold-temperature rules; 135.265/135.267 numbers and worked example; Part 117 Table A, Table B (all 60 cells), 117.21, 117.23, 117.25, 117.27; 61.153/61.156/61.159/61.160(a)-(e)/61.39(a)(1)(ii); 121.434(g); 121.436; AIM 4-4-7, 4-3-18 readbacks, 5-2-2/5-2-5/5-2-6/5-2-7 numbering and content; minimum fuel; emergency message order; lapse rates, stability; microburst numbers; thunderstorm rules; icing PIREP scale; METAR/TAF/PIREP decoding (NWS does not use BECMG, PROB40); SIGMET criteria; all load-factor, Va, density-altitude, crosswind, interpolation, hydroplaning and weight-and-balance arithmetic (recomputed); Commercial ACS tolerances; Vmc conditions and factors; C172S and PA-44 numbers against SPEC.md; pitot-static table; airspace table; lights and markings; PAPI 3.4 NM / VASI 4 NM; 91.211; 135.89; RVSM; AFH jet figures (10 s spool-up, 51,000 ft/0.73 M/1.4 G, 107% shaker); AIH items.

## Could not fully verify

| Lesson | Claim | Why |
|---|---|---|
| ifr-fuel-alternates | TEMPO/PROB groups count against 91.169 | No Part 91 legal interpretation found; I removed the Chief Counsel attribution and left it as the conservative reading |
| weather-metar-taf | Convective SIGMET now valid 1 hour | SCN 26-85 says "on or about" 1 Dec 2026 and the AIM already says 1 hour, but FAA-H-8083-28B (April 2026) still says 2 hours; actual implementation date not confirmed |
| weather-metar-taf | PROB30 not used in the first 9 hours of an NWS TAF | NWS Instruction 10-813 not fetched; the handbook section read did not state it |
| weather-thunderstorms | Air-mass cell life "20 minutes to an hour and a half"; ±15 kt/±500 fpm/±5°/1 dot triggers | From cancelled AC 00-6/AC 00-54; current handbook says "about 30 minutes" and I did not find the trigger list in a current FAA document |
| weather-fronts | Squall lines "50-300 mi ahead"; friction layer "roughly 2,000 ft" | Legacy AC 00-6 figures; current handbook gives no distance and says "few thousand feet" |
| charts-enroute | Victor airway number "in a box" | Chart Users' Guide text does not describe it; legend graphics not readable by the fetch tool |
| airspace-sua-tfr-notam | SAA NOTAM row; stadium TFR details; DC SFRA/FRZ radii | AIM 5-1-3 no longer describes SAA NOTAMs (JO 7930.2U still has an SAA section heading); the stadium FDC NOTAM and 14 CFR 93 Subpart V were not fetched |
| systems-c172s / systems-pa44 / multi-* | POH details beyond SPEC.md (start-lock 950 rpm, gear horn 14 in Hg, emergency extension 100 KIAS, LOW VACUUM annunciator name, which serial numbers have the electronic standby) | No PA-44 POH fetched; only a 2005 C172S Nav III manual was available |
| ops-part-117 | FRMP statutory citation (Pub. L. 111-216 sec. 212(b)); "fatigue call is not something the company may discipline" | Statute not fetched; the non-discipline statement is policy, not rule text |
| regs-commercial-privileges | Glider sightseeing added by the 2025 amendment | Text confirmed current; which amendment added it not confirmed (edit makes no attribution) |
| ops-atp-path | 121.427/121.440/121.441 section numbers | From knowledge, not fetched today |
| aeromed-hypoxia-illusions | TUC table mixes AC 61-107B and PHAK values | Each value matches one of the two sources, but they were not re-fetched today |
| foi-learning-theory | Bloom's revised level names as in AIH 9B | AIH not fetched |

## Pending rule to watch (no edit made)

FAA NPRM "Flight Operations; Pilot Requirements; Use of Oxygen" (Docket FAA-2026-12145, published 24 Sep 2026) proposes removing the FL410 cap on the 91.211(b) quick-donning exception, deleting 91.211(b)(2), and raising the 135.89(b)(3)/(b)(4) thresholds to FL410/FL350. It is a proposal only; hialt-pressurization and aeromed-hypoxia-illusions state the current rule correctly.

## Follow-up pass (items raised by the question-file auditors, checked against the lessons)

10 further edits in 6 lessons (total 78 edits, 34 lessons).

| Lesson / section | What was wrong | What it now says | Source |
|---|---|---|---|
| weather-stability / lapse-rate table | Moist adiabatic "1.1-2.8 C, 1.5 working figure" | about 1.2-3 C per 1,000 ft; handbook uses 2 C in examples | FAA-H-8083-28B Ch. 13 (fetched) |
| weather-icing / type table | Rime "-15 to -20 C" | Colder than about -15 C | FAA-H-8083-28B Ch. 20 (fetched) |
| multi-feather-zero-sideslip and systems-pa44 / propeller | Feather forces given as spring and counterweights only | nitrogen charge and feathering spring, helped by counterweights | Coordinator's POH finding; PA-44 POH not fetched by me |
| multi-feather-zero-sideslip / windmilling drag (3 places) | Windmilling prop called the single largest drag item, bigger than gear or flaps | AFH statement (drag comparable to whole-airframe parasite drag); Seminole POH penalties 200 / 250 / 525 fpm quoted as "verify in your POH"; no ranking | AFH Ch. 13 (fetched); POH figures from coordinator, not fetched by me |
| systems-pa44 / electrical | "2000-and-later airframes 28 V" | many Seminoles incl. mid-2000s are 14 V; some later airframes 28 V | Coordinator's 2006 POH finding; not fetched by me |
| airspace-classes / Class D row | "about 4 NM radius" | individually tailored (often about 4 NM) | AIM 3-2-5 |
| hialt-pressurization / RVSM | Listed an altitude-reporting transponder as RVSM equipment | two independent altitude measurement systems, altitude alert, automatic altitude control | law.cornell.edu/cfr/text/14/appendix-G_to_part_91, sec. 2(c) |

Already correct or not present in the lessons: Convective SIGMET 1 hour, G-AIRMET, weather AC citations, 135.243/244/247, 121.383(d),(e), Gulf of America, hold timing, zero sideslip, 172S vacuum standby (all fixed in the first pass); no lesson mentions VIP levels, "1,000 ft per 10 kt", mountain wave, diphenhydramine, Jet A, wake turbulence, super departure intervals, 61.195(h), 119.3/110.2, 135.227 paragraph letters, PC-12, DME slant range, or the shifted AIM 2-1/4-3-21/5-1-5/5-6-4 paragraphs; scuba text already refers to flight altitude; the ILS critical-area sign is already listed under white-on-red mandatory signs; CFI non-expiry already reflected.
