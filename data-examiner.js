/* Recurrent — Practice Examiner: lines of questioning.
   Each entry is one line of questioning an examiner or CFI would run in a flight review, IPC or aircraft oral.
     id      unique id
     area    key into the examiner AREAS table in index.html
     exams   which orals draw on it: "fr" flight review, "ipc" instrument proficiency check,
             "me" multi-engine (PA-44), "c172" Cessna 172S. The full checkride draws on everything.
     ref     FAA / POH source
     poh     true when the line quotes aircraft numbers (the app adds a "confirm in your POH" note)
     q       the examiner's opening question
     model   a model answer
     points  3-7 key points: t = the point, kw = patterns that ALL must match the normalized answer
             (lower case, numbers as digits, no commas or hyphens), ask = the follow-up asked when missed
     wrong   common wrong answers: kw = pattern, say = what was claimed, fix = the correction
   Facts verified against current sources, December 2026: see audit/examiner-sources.md.
   Aircraft numbers are POH values for a typical airframe; confirm against the POH for the serial number flown. */
window.EXAMINER = (window.EXAMINER || []).concat([
/* ---------------- Currency & privileges ---------------- */
{ id: "ex-cur-01", area: "currency", exams: ["fr"], ref: "14 CFR 61.56(a), (c); AC 61-98E",
  q: "Let's start with you. You told me it's been about two years since you last flew. Before you act as pilot in command again, what does 61.56 require, and what will that event actually consist of?",
  model: "A flight review within the preceding 24 calendar months, given by an authorized instructor in an aircraft I'm rated for. It is a minimum of 1 hour of ground training and 1 hour of flight training. The ground portion reviews the current Part 91 general operating and flight rules; the flight portion is whatever maneuvers and procedures the instructor decides are necessary to show I can safely exercise my certificate. It is not a pass/fail test: when it's satisfactory the instructor endorses my logbook, and if it isn't, it's logged as dual instruction and we keep training.",
  points: [
    { t: "Required within the preceding 24 calendar months to act as PIC", kw: [/\b24\b|24th|\b2 years\b/, /month|year/], ask: "How many calendar months is a flight review good for?" },
    { t: "Minimum 1 hour of ground training and 1 hour of flight training", kw: [/\b1 hour|\ban hour|hour of|hour each|\b1 and 1\b/, /ground/], ask: "What is the minimum amount of ground training and of flight training?" },
    { t: "Ground: current Part 91 operating and flight rules. Flight: maneuvers and procedures the instructor judges necessary", kw: [/part 91|\b91\b|operating (and flight )?rules|flight rules/, /maneuver|procedures/], ask: "What does the regulation say the instructor has to cover on the ground, and what in the air?" },
    { t: "Completed with a logbook endorsement from an authorized instructor", kw: [/endors/], ask: "How do you show that you completed it?" },
    { t: "Not a pass/fail test: an unsatisfactory flight is logged as dual instruction, with no failure recorded", kw: [/not (a )?(pass|test|checkride)|no (fail|pass)|cant fail|cannot fail|isnt (a )?(pass|test|checkride)|dual (instruction|given)|keep training|more training/], ask: "Suppose the flight goes badly. What ends up in your logbook?" }
  ],
  wrong: [
    { kw: /\b12 (calendar )?months|every year|once a year|annually/, say: "Every 12 months", fix: "The flight review is 24 calendar months. Twelve calendar months is the second-class medical for commercial privileges and the aircraft's annual inspection." },
    { kw: /\b(fail|failed|failure) (is|gets|goes|would be) (logged|recorded|entered)/, say: "A failed flight review is recorded", fix: "There is no failure entry. AC 61-98E has the instructor log the flight as dual instruction given and recommend more training." }
  ] },

{ id: "ex-cur-02", area: "currency", exams: ["fr"], ref: "14 CFR 61.56(d), (e), (h); AC 61-98E",
  q: "Say you'd rather not do a stand-alone flight review. What else could you complete that takes its place? And since you need an IPC anyway, does the IPC count?",
  model: "A pilot proficiency check or a practical test for a certificate, rating or operating privilege, given by an examiner, check airman or the military, resets the 24 calendar months. So does satisfactorily completing a phase of an FAA-sponsored pilot proficiency program, which is WINGS. An IPC by itself does not count as a flight review. The instructor may combine the flight review with the IPC in the same session, but then the flight review elements have to be covered too and I need both endorsements.",
  points: [
    { t: "A practical test or pilot proficiency check for a certificate, rating or operating privilege substitutes", kw: [/practical test|checkride|check ride|proficiency check|new rating|add on rating|additional rating/], ask: "If you passed a checkride for a new rating next month, would you still need a flight review?" },
    { t: "Completing a phase of the FAA WINGS pilot proficiency program substitutes", kw: [/wings|pilot proficiency program/], ask: "Is there an FAA-sponsored program that takes the place of a flight review?" },
    { t: "An IPC alone is not a flight review", kw: [/ipc|instrument proficiency/, /not (count|satisf|a flight review|by itself|automatic|on its own|enough)|doesnt (count|satisf)|does not (count|satisf)|alone|by itself|on its own/], ask: "You complete an IPC and nothing else. Are you legal to act as PIC on a VFR flight with regard to 61.56?" },
    { t: "The instructor may combine the two in one session, with both sets of content and both endorsements", kw: [/combin|same (session|flight|day)|both endorsements|2 endorsements|together/], ask: "Can one instructor take care of the flight review and the IPC in a single session? What has to be true?" }
  ],
  wrong: [
    { kw: /ipc (counts|satisfies|covers|takes care|is a flight review|will count)/, say: "The IPC counts as the flight review", fix: "It does not on its own. 61.56(h) only lets the instructor combine the two; the flight review content must be done and endorsed separately." }
  ] },

{ id: "ex-cur-03", area: "currency", exams: ["fr"], ref: "14 CFR 61.57(a), (b)",
  q: "Your flight review is done in the Seminole on a Tuesday. On Friday evening you want to take a friend up in the 172, landing about an hour and a half after sunset. Are you legal to carry that passenger? Talk me through the recent-experience rules.",
  model: "To carry a passenger I need 3 takeoffs and 3 landings within the preceding 90 days as the sole manipulator of the flight controls, in the same category and class, and type if a type rating is required. The Seminole is multiengine land and the 172 is single-engine land, so landings in the Seminole do not count for the 172. For the night portion, from 1 hour after sunset to 1 hour before sunrise, I need 3 takeoffs and 3 landings to a full stop during that period in the preceding 90 days, again in the same category and class. So before Friday I would need 3 takeoffs and 3 full-stop landings at night in a single-engine airplane, flown solo or with an instructor; those night landings also satisfy the general 90-day requirement.",
  points: [
    { t: "3 takeoffs and 3 landings within the preceding 90 days", kw: [/\b3\b/, /\b90\b/], ask: "How many takeoffs and landings, within how many days?" },
    { t: "As sole manipulator of the flight controls", kw: [/sole manipulator|only (one|person|pilot) (manipulating|flying|on the controls)|i (was|am) (the one )?(flying|manipulating)/], ask: "You and another pilot shared the flying on those landings. Who gets to count them?" },
    { t: "Same category and class (and type if required): Seminole landings do not count for the 172", kw: [/category|class/, /seminole|multi|single|172|same/], ask: "Do your landings in the Seminole make you current to carry a passenger in the 172? Why?" },
    { t: "Night currency applies from 1 hour after sunset to 1 hour before sunrise", kw: [/\b1 hour|\ban hour/, /sunset|sunrise/], ask: "For passenger currency, when does 'night' begin and end, in terms of sunset and sunrise?" },
    { t: "Night landings must be to a full stop", kw: [/full stop/], ask: "Do touch-and-goes count for the night requirement?" }
  ],
  wrong: [
    { kw: /civil twilight/, say: "Night currency runs from the end of civil twilight", fix: "Civil twilight defines night for logging night time. Passenger currency under 61.57(b) uses 1 hour after sunset to 1 hour before sunrise." }
  ] },

{ id: "ex-cur-04", area: "currency", exams: ["ipc", "fr"], ref: "14 CFR 61.57(c), (d)",
  q: "Now your instrument currency. Your last approach in the logbook is about two years old. What does it take to be instrument current, and where exactly does that leave you today?",
  model: "To act as PIC under IFR or in weather below VFR minimums I need, within the preceding 6 calendar months, 6 instrument approaches, holding procedures and tasks, and intercepting and tracking courses with electronic navigation systems, performed and logged in actual or simulated conditions. If that lapses I have a further 6 calendar months to get current again on my own, with a safety pilot or in an approved simulator or training device, but I can't act as PIC under IFR during that time. Once I have been out of currency for more than 6 calendar months, which is 12 months since I was last current, the only way back is an instrument proficiency check. At two years I am well past that, so I need an IPC.",
  points: [
    { t: "Within the preceding 6 calendar months", kw: [/\b6\b/, /month/], ask: "The instrument experience has to be within the preceding how many calendar months?" },
    { t: "6 instrument approaches", kw: [/\b6\b.{0,30}approach|approaches/], ask: "How many instrument approaches are required?" },
    { t: "Holding procedures and tasks", kw: [/hold/], ask: "Besides approaches and course work, what other procedure has to be logged?" },
    { t: "Intercepting and tracking courses using electronic navigation systems", kw: [/intercept|track/], ask: "There is a third task besides approaches and holding. What is it?" },
    { t: "A second 6 calendar months to regain currency with a safety pilot or approved device, without acting as PIC under IFR", kw: [/safety pilot|simulator|training device|\batd\b|grace|additional 6|another 6|next 6|second 6|further 6/], ask: "Your 6 months just ran out last week. How can you get current again without an instructor?" },
    { t: "Not current for more than 6 more calendar months (12 total): an IPC is the only way back", kw: [/\bipc\b|instrument proficiency check|proficiency check/], ask: "After two years away, what is the only way to regain instrument currency?" }
  ],
  wrong: [
    { kw: /\b90 days/, say: "Instrument currency is a 90-day rule", fix: "Ninety days is the takeoff-and-landing rule for carrying passengers. Instrument experience is 6 calendar months." },
    { kw: /(fly|do|shoot|log) (the )?6 approaches (with|and) a safety pilot (and|to) (be|get|regain)/, say: "After two years, six approaches with a safety pilot will do it", fix: "Only inside the second 6 calendar months. After more than 6 calendar months out of currency, 61.57(d) requires an IPC." }
  ] },

{ id: "ex-cur-05", area: "currency", exams: ["ipc"], ref: "Instrument Rating Airplane ACS (FAA-S-ACS-8C), Appendix 1 IPC table; 14 CFR 61.57(d)",
  q: "You're planning the IPC itself. What is the instructor required to have you do, and who is allowed to give it? Suppose we fly it in the Seminole.",
  model: "61.57(d) says the IPC must include the areas of operation in the Instrument Rating ACS, and the ACS has an IPC table that lists them. I should expect holding procedures, recovery from unusual flight attitudes, intercepting and tracking navigation systems and DME arcs, and every approach task: a nonprecision approach, a precision approach, a missed approach, a circling approach and a landing from an instrument approach. Under emergency operations there is an approach with loss of primary flight instrument indicators, and because we are in a multiengine airplane, one engine inoperative in straight-and-level flight and turns and an instrument approach and landing with one engine inoperative. It finishes with checking instruments and equipment after the flight. It can be given by a CFII, an examiner, or another person the rule authorizes, and it ends with a logbook endorsement.",
  points: [
    { t: "Content is set by the IPC table in the Instrument Rating ACS", kw: [/\bacs\b|airman certification standards/], ask: "Where is the required content of an IPC written down?" },
    { t: "Holding procedures", kw: [/hold/], ask: "Which ATC procedure from Area III is on the IPC table?" },
    { t: "Recovery from unusual flight attitudes", kw: [/unusual (flight )?attitude/], ask: "What task from basic instrument flying is required?" },
    { t: "All approach tasks: nonprecision, precision, missed approach, circling, and landing from an approach", kw: [/precision/, /missed|circl/], ask: "Which kinds of approaches, and what has to follow them?" },
    { t: "Approach with loss of primary flight instrument indicators (partial panel)", kw: [/partial panel|loss of (the )?primary|primary flight instrument|failed (pfd|attitude|ahrs)|standby instruments/], ask: "What instrument failure will be given on one of the approaches?" },
    { t: "In a multiengine airplane: one-engine-inoperative flight and a one-engine-inoperative instrument approach", kw: [/(1|single) engine|engine (inop|out|failure)|\boei\b/], ask: "What is added because the check is in a twin?" }
  ],
  wrong: [
    { kw: /(any|just|only) (3|6) approaches|whatever the (instructor|cfi) wants/, say: "The content is up to the instructor", fix: "The instructor can add to it, but the minimum is fixed by the ACS IPC table: III.B, IV.B, V.A, all of VI, VII.B, C and D, and VIII." }
  ] },

{ id: "ex-cur-06", area: "currency", exams: ["fr", "ipc"], ref: "14 CFR 61.23(a), (d); 61.113(i); 61.23(c)(3)",
  q: "Let's talk about your medical. You hold a commercial certificate. What class of medical do you need for the flying you plan to do, how long is it good for, and what are your options if you only want to fly for yourself?",
  model: "To exercise commercial pilot privileges I need at least a second-class medical, and for those privileges it lasts 12 calendar months at any age. After that it does not expire outright: it is still good for private-pilot privileges for the third-class duration, 60 calendar months if I was under 40 at the exam and 24 calendar months if I was 40 or older. For personal flying I could instead use BasicMed: a physical exam with a state-licensed physician every 48 calendar months and the online medical course every 24 calendar months, having held an FAA medical at some point after July 14, 2006. BasicMed limits me to an aircraft authorized to carry not more than 7 occupants with a maximum takeoff weight of not more than 12,500 pounds, no more than 6 passengers on board, at or below 18,000 feet MSL and 250 knots, and not for compensation or hire.",
  points: [
    { t: "Second-class medical for commercial privileges", kw: [/second class|2nd class|class 2/], ask: "Which class of medical does 61.23 require to exercise commercial pilot privileges?" },
    { t: "Good for commercial privileges for 12 calendar months, at any age", kw: [/\b12\b/, /month/], ask: "For how many calendar months does it support commercial privileges?" },
    { t: "Then valid for private privileges: 60 calendar months under 40, 24 calendar months at 40 or older", kw: [/\b60\b|\b5 years/, /\b24\b|\b2 years/], ask: "After that, how long is the same certificate good for private-pilot privileges, under age 40 and at 40 or over?" },
    { t: "BasicMed: exam every 48 calendar months, online course every 24 calendar months", kw: [/basic ?med/, /\b48\b|\b4 years/], ask: "Under BasicMed, how often is the physical exam and how often is the online course?" },
    { t: "BasicMed limits: 12,500 lb, 6 passengers (7 occupants), 18,000 ft MSL, 250 KIAS, no compensation or hire", kw: [/12500|\b6 passengers|\b7 occupants|18000|\b250\b|not for (compensation|hire)|no (compensation|hire)/], ask: "Name the operating limits that come with BasicMed." }
  ],
  wrong: [
    { kw: /6000 (lb|pounds)|\b5 passengers|\b6 occupants/, say: "BasicMed is limited to 6,000 lb and five passengers", fix: "Those were the limits before November 2024. They are now 12,500 lb maximum takeoff weight, 6 passengers and 7 occupants." },
    { kw: /second class.{0,40}(6|six) months|6 months.{0,40}second class/, say: "A second-class medical lasts 6 months", fix: "Six calendar months is the first-class limit for airline transport privileges at age 40 and over. Second-class is 12 calendar months for commercial privileges." }
  ] },

{ id: "ex-cur-07", area: "currency", exams: ["fr"], ref: "14 CFR 61.133(a); 119.1(e); AC 120-12A",
  q: "A business owner you know hears you're flying again. He says: 'I'll pay you to fly me and a client to a meeting next month. You line up the Seminole.' You have a commercial certificate. Can you take that job?",
  model: "Not the way he describes it. My commercial certificate lets me be paid to act as pilot in command, but it does not make me an air carrier. If I provide both the airplane and the pilot and carry people for compensation, I am operating a charter, and that takes an operating certificate under Part 119 and Part 135. Holding out to the public would make it common carriage. What I can do is fly as a hired pilot when he supplies the airplane himself, for example he owns it or rents it in his own name and keeps operational control, which is a Part 91 flight. I can also be paid for the things 119.1(e) excepts, such as flight instruction, ferry flights, aerial photography or survey, banner towing and crop dusting. And to exercise commercial pilot privileges I need at least a second-class medical.",
  points: [
    { t: "A commercial certificate lets you be paid as a pilot; it is not authority to run a charter", kw: [/paid|compensation|hire/, /pilot/], ask: "What exactly does 61.133 let a commercial pilot do?" },
    { t: "Providing both airplane and pilot for hire requires a Part 119/135 operating certificate", kw: [/\b135\b|\b119\b|operating certificate|air carrier certificate|charter certificate|illegal charter/], ask: "If you supply the airplane and the flying for a fee, what certificate does the operation need?" },
    { t: "Legal if the customer provides the airplane and has operational control: you are only the hired pilot (Part 91)", kw: [/he (rents|owns|provides|supplies)|his (own )?(airplane|aircraft|plane|name)|(customer|owner|passenger) (provides|supplies|rents|owns)|operational control|only the pilot|pilot services|just the pilot/], ask: "How could the same trip be set up so that you may legally be paid for it under Part 91?" },
    { t: "119.1(e) exceptions you may be paid for: instruction, ferry, aerial photography or survey, banner towing, crop dusting and others", kw: [/flight instruct|instruction\b|teach|ferry|banner|photograph|survey|crop|pipeline|powerline|sightseeing|air tour/], ask: "Name some paid flying a commercial pilot can do without any operating certificate." },
    { t: "Holding out to the public is what makes it common carriage", kw: [/holding out|hold out|common carriage|advertis/], ask: "What is 'holding out', and why does it matter here?" }
  ],
  wrong: [
    { kw: /(yes|sure|legal).{0,60}(split|share|pro rata)/, say: "It's fine if we share the cost", fix: "Pro rata cost sharing is a private-pilot provision for flights with a common purpose. It does not make a for-hire passenger flight legal." }
  ] },

{ id: "ex-cur-08", area: "currency", exams: ["fr"], ref: "14 CFR 61.3(a), (c), (l); 61.51(a), (i)",
  q: "A ramp inspector walks up after you land. What personal documents must you have with you, who is entitled to see them, and does your logbook have to be in the airplane?",
  model: "I must have my pilot certificate, a government-issued photo ID such as a driver's license or passport, and my medical certificate, or the BasicMed documents if I'm flying under BasicMed, in my physical possession or readily accessible in the aircraft. I have to present them on request to the FAA, the NTSB, a federal, state or local law enforcement officer, or the TSA. As a rated pilot I do not have to carry my logbook. I only have to log the training and experience I use to show currency or meet requirements, such as the flight review, instrument experience and landings, and present the record on reasonable request.",
  points: [
    { t: "Pilot certificate", kw: [/pilot certificate|pilots? license|\bcertificate\b/], ask: "What FAA-issued document shows your ratings, and must it be with you?" },
    { t: "Government-issued photo identification", kw: [/photo|drivers? license|passport|government (issued )?id/], ask: "What do you need in addition to FAA paperwork to prove who you are?" },
    { t: "Medical certificate (or BasicMed documentation)", kw: [/medical|basic ?med/], ask: "What shows that you are medically qualified?" },
    { t: "Presented on request to the FAA, NTSB, law enforcement or TSA", kw: [/\bfaa\b|administrator|\bntsb\b|law enforcement|police|\btsa\b|inspector/], ask: "Who may ask to inspect those documents?" },
    { t: "Logbook need not be carried by a rated pilot; log only what shows currency or meets requirements", kw: [/log ?book|\blog\b/, /not (required|have to|need)|dont (have|need)|do not (have|need)|only (have|need|log)|currency|recent experience/], ask: "Does your logbook have to be on board? What are you actually required to log?" }
  ],
  wrong: [] },

{ id: "ex-cur-09", area: "currency", exams: ["ipc", "fr"], ref: "14 CFR 91.109(c); 61.51(g); 61.23(c); 61.113(i)",
  q: "Once you're current you plan to stay that way by flying approaches under the hood with a friend in the right seat. What are the requirements for that friend and the airplane, and what goes in your logbook?",
  model: "My friend is a safety pilot and a required crewmember. He or she must hold at least a private pilot certificate with category and class ratings for the airplane, so airplane multiengine land for the Seminole, must occupy the other control seat, and needs adequate vision forward and to each side. As a required crewmember the safety pilot needs a medical certificate or BasicMed. The airplane needs fully functioning dual controls. In my logbook I record the location and type of each approach and the name of the safety pilot, along with the simulated instrument time.",
  points: [
    { t: "Safety pilot holds at least a private certificate with category and class ratings for the aircraft", kw: [/private/, /category|class|rated|rating|multi/], ask: "What certificate and ratings does the safety pilot need for the Seminole?" },
    { t: "Occupies the other control seat with adequate vision forward and to the sides", kw: [/other (control )?seat|right seat|control seat|adequate vision|see (forward|outside)|vision/], ask: "Where does the safety pilot have to sit, and what must they be able to do from there?" },
    { t: "A required crewmember: needs a medical certificate or BasicMed", kw: [/medical|basic ?med/], ask: "Does the safety pilot need a medical? Why?" },
    { t: "Aircraft has fully functioning dual controls", kw: [/dual controls|both sets of controls|2 sets of controls/], ask: "What does 91.109 require of the airplane itself?" },
    { t: "Log the location and type of each approach and the safety pilot's name", kw: [/name/, /location|type|airport|approach/], ask: "What three things about those approaches must be recorded?" }
  ],
  wrong: [
    { kw: /(doesnt|does not|no) need (a )?medical|without a medical/, say: "The safety pilot doesn't need a medical", fix: "A safety pilot is a required flight crewmember, so a medical certificate or BasicMed is required." }
  ] },

{ id: "ex-cur-10", area: "currency", exams: ["fr"], ref: "89 FR 90572 (BasicMed, Nov. 18, 2024); MOSAIC final rule (FR Doc. 2025-13972, July 24, 2025); 14 CFR 61.316; AIM 5-1-3; FAA Order 7930.2U",
  q: "A flight review is supposed to catch you up on what changed while you were away. Name the rule changes of the last two years that matter to a general aviation pilot like you.",
  model: "First, BasicMed was expanded in November 2024: the aircraft limit went from 6,000 to 12,500 pounds, and from 5 passengers and 6 occupants to 6 passengers and 7 occupants. Second, the MOSAIC rule: since October 22, 2025 sport pilot privileges are no longer tied to the old light-sport aircraft definition. They cover airplanes with a clean stall speed, VS1, of 59 knots calibrated or less and up to four seats, still with only one passenger, and a pilot with a higher certificate can fly under those privileges on a driver's license, by day and without instrument privileges; night requires a medical or BasicMed. Third, the terminology: NOTAM again stands for Notice to Airmen. And the guidance for this very review is now AC 61-98E.",
  points: [
    { t: "BasicMed expansion (Nov. 2024): 12,500 lb, 6 passengers, 7 occupants", kw: [/basic ?med/, /12500|\b6 passengers|\b7 occupants|expan|increas|raised/], ask: "What changed about BasicMed in late 2024?" },
    { t: "MOSAIC (effective Oct. 22, 2025): sport pilot privileges now set by performance, VS1 of 59 KCAS or less, up to four seats", kw: [/mosaic|sport pilot|light sport/, /\b59\b|stall speed|4 seat|expan|no longer|bigger|larger|heavier/], ask: "What did the MOSAIC rule do to sport pilot privileges in October 2025?" },
    { t: "Sport pilot privileges: one passenger, driver's license medical by day, no instrument privileges", kw: [/\b1 passenger|single passenger|drivers? licen[sc]e|no (ifr|instrument)|day (only|vfr)/], ask: "If you flew a 172 under sport pilot privileges, what would you be limited to?" },
    { t: "NOTAM stands for Notice to Airmen again", kw: [/notice to airmen|airmen/], ask: "What does the abbreviation NOTAM stand for today?" }
  ],
  wrong: [
    { kw: /notice to air missions?\b(?!.{0,40}(was|used|no longer|back|again|changed|former|old))/, say: "NOTAM means Notice to Air Missions", fix: "That was the name from 2021 to early 2025. The FAA changed it back to Notice to Airmen (FAA Order 7930.2U, AIM 5-1-3)." }
  ] },

/* ---------------- Airworthiness & documents ---------------- */
{ id: "ex-aw-01", area: "airworthiness", exams: ["fr", "c172"], ref: "14 CFR 91.203(a), (b); 91.9(b); 14 CFR 47.40",
  q: "You've rented a 172S you have never seen before. Before you even walk around it, what documents must be in that airplane, and how do you know each one is valid?",
  model: "The usual memory aid is ARROW. The airworthiness certificate must be on board and displayed at the cabin or cockpit entrance so it is legible; it has no expiration date and stays effective as long as the airplane is maintained and operated as the regulations require. The registration certificate must be on board and it does expire, 7 years after issue. The operating limitations must be available: the approved flight manual or POH, plus the required placards and markings. And I need the current weight and balance data and equipment list for that specific airplane. The R for a radio station license only applies to international flights.",
  points: [
    { t: "Airworthiness certificate, displayed where passengers and crew can read it", kw: [/airworthiness (certificate|cert)/], ask: "Which certificate has to be displayed at the cabin or cockpit entrance?" },
    { t: "Registration certificate", kw: [/registration/], ask: "What shows who owns the airplane and that it is registered?" },
    { t: "Registration expires after 7 years", kw: [/\b7\b/, /year|registration/], ask: "How many years is a registration certificate good for?" },
    { t: "Operating limitations: approved flight manual/POH, placards and markings", kw: [/operating limitations|flight manual|\bpoh\b|\bafm\b|placard/], ask: "Where are the airplane's operating limitations found, and must they be on board?" },
    { t: "Weight and balance data for that specific airplane", kw: [/weight (and|&) balance|w and b|equipment list/], ask: "What loading information must be in the airplane?" }
  ],
  wrong: [
    { kw: /registration.{0,40}\b3 years|\b3 years.{0,40}registration/, say: "Registration is good for 3 years", fix: "Since January 2023 an aircraft registration certificate is valid for 7 years." },
    { kw: /airworthiness (certificate|cert).{0,40}(expires|annual|12 months|every year)/, say: "The airworthiness certificate expires", fix: "A standard airworthiness certificate has no expiration date. It remains effective while the aircraft is maintained and inspected as required." }
  ] },

{ id: "ex-aw-02", area: "airworthiness", exams: ["fr", "ipc", "c172", "me"], ref: "14 CFR 91.409(a), (b); 91.411; 91.413; 91.207(c), (d); 91.171; 91.417(a)(2)(v)",
  q: "Same rental airplane, and tomorrow's flight will be IFR. Go through the maintenance logs with me. Which inspections must be current, and how often is each one due?",
  model: "An annual inspection within the preceding 12 calendar months. A 100-hour inspection if the airplane carries persons for hire or is used for flight instruction for hire that the operator provides; it may be overflown by up to 10 hours only to reach a place where it can be done. The transponder must have been tested within the preceding 24 calendar months. For IFR in controlled airspace the altimeter, static system and altitude reporting equipment must have been tested within the preceding 24 calendar months. The ELT must be inspected every 12 calendar months, and its battery replaced after 1 cumulative hour of use or when 50 percent of its useful life has expired. For IFR the VOR must have been checked within the preceding 30 days. And all applicable airworthiness directives must be complied with and recorded.",
  points: [
    { t: "Annual inspection within the preceding 12 calendar months", kw: [/annual/], ask: "Which inspection does every airplane need each 12 calendar months?" },
    { t: "100-hour inspection when carrying persons for hire or giving instruction for hire in an aircraft the instructor provides", kw: [/\b100\b/, /hour|hire|instruction/], ask: "When is a 100-hour inspection required?" },
    { t: "Transponder tested within 24 calendar months", kw: [/transponder/], ask: "Which piece of avionics has its own 24-calendar-month test under 91.413?" },
    { t: "Altimeter, static system and altitude reporting tested within 24 calendar months for IFR", kw: [/altimeter|static/], ask: "What must have been tested within 24 calendar months before you fly IFR in controlled airspace?" },
    { t: "ELT inspected every 12 calendar months; battery at 1 cumulative hour of use or 50% of useful life", kw: [/\belt\b|emergency locator/], ask: "What emergency equipment has a 12-calendar-month inspection and a battery rule?" },
    { t: "Airworthiness directives complied with and recorded", kw: [/\bads?\b|airworthiness directive/], ask: "Apart from scheduled inspections, what mandatory FAA items must the records show as complied with?" }
  ],
  wrong: [
    { kw: /(rent|rental).{0,60}(needs|requires|must have) (a )?100 hour/, say: "Any rental airplane needs a 100-hour", fix: "Renting an airplane to a pilot is not carrying persons for hire. The 100-hour applies when the operator carries passengers for hire or provides the aircraft for paid instruction." },
    { kw: /vor.{0,30}\b(60|90) days|transponder.{0,30}12 (calendar )?months/, say: "Wrong interval", fix: "VOR check: 30 days for IFR. Transponder and altimeter/static tests: 24 calendar months. Annual and ELT inspection: 12 calendar months." }
  ] },

{ id: "ex-aw-03", area: "airworthiness", exams: ["fr", "c172"], ref: "14 CFR 91.213(d); 91.205; 91.405(c)",
  q: "On the preflight for a day VFR flight in the 172 you find that the landing light doesn't work. The airplane has no minimum equipment list. Can you go? Walk me through how you decide, step by step.",
  model: "Without an MEL I use 91.213(d). The item can be inoperative only if it is not required by any of four things: the VFR-day type certification requirements, the equipment list or Kinds of Operations Equipment List in the POH for the kind of flight, 91.205 or another rule for that operation, and any airworthiness directive. 91.205 does not require a landing light for day VFR at all (it is a night, for-hire item), so if the KOEL agrees I can continue. Then the item must be removed, or deactivated and placarded INOPERATIVE, with a maintenance record entry if deactivating it involves maintenance. Finally I, as a rated pilot, or a mechanic must decide that the inoperative item is not a hazard. If any of those tests fails the airplane is unairworthy and needs repair or a special flight permit.",
  points: [
    { t: "No MEL: the rule is 91.213(d)", kw: [/91\.?213|213/], ask: "Which regulation tells you how to handle inoperative equipment without an MEL?" },
    { t: "Check 91.205 and any other rule for that kind of operation", kw: [/91\.?205|\b205\b|required equipment|day vfr (required|equipment)|tomato|atomato/], ask: "Which regulation lists the equipment required for day VFR?" },
    { t: "Check the equipment list / Kinds of Operations Equipment List in the POH", kw: [/koel|kinds of operation|equipment list/], ask: "What list in the POH do you have to check?" },
    { t: "Check the type certificate (VFR-day) requirements and airworthiness directives", kw: [/type cert|\btcds\b|airworthiness directive|\bads?\b/], ask: "What two other sources could require the item to work?" },
    { t: "Remove it, or deactivate and placard it INOPERATIVE (with a maintenance entry when needed)", kw: [/placard|inop/], ask: "The item is allowed to be inoperative. What must physically be done before flight?" },
    { t: "A pilot or mechanic determines it is not a hazard; otherwise repair or special flight permit", kw: [/hazard|safe|special flight permit|ferry permit/], ask: "What final judgment has to be made, and by whom?" }
  ],
  wrong: [
    { kw: /(just|simply) (go|fly|write it up)|squawk it and (go|fly)/, say: "Just write it up and go", fix: "Flying with it inoperative is legal only after the four 91.213(d) checks, deactivation and an INOPERATIVE placard, and a determination that it is not a hazard." }
  ] },

{ id: "ex-aw-04", area: "airworthiness", exams: ["fr", "c172"], ref: "14 CFR 91.205(b), (c)",
  q: "That evening flight in the 172 will end after dark. What equipment does 91.205 require for day VFR, and what gets added for night?",
  model: "For day VFR: airspeed indicator, altimeter and magnetic direction indicator; for the engine a tachometer, oil pressure gauge and oil temperature gauge, plus a manifold pressure gauge for an altitude engine and a temperature gauge for a liquid-cooled one; a fuel quantity gauge for each tank; a landing gear position indicator if the gear retracts; anticollision lights on airplanes certificated after March 11, 1996; seat belts and shoulder harnesses; and an ELT. For night I add position lights, an anticollision light system, an adequate source of electrical energy, and spare fuses, one spare set or three of each kind, if the airplane uses fuses. A landing light is required at night only when the airplane is operated for hire.",
  points: [
    { t: "Flight instruments: airspeed indicator, altimeter, magnetic compass", kw: [/airspeed/, /altimeter/, /compass|magnetic direction/], ask: "Which three flight instruments are required for day VFR?" },
    { t: "Engine and fuel: tachometer, oil pressure, oil temperature, fuel gauge for each tank", kw: [/tach|oil pressure|oil temp/, /fuel (gauge|quantity|indicator)|oil/], ask: "Which engine and fuel indications are required?" },
    { t: "Night: position (navigation) lights", kw: [/position lights?|nav(igation)? lights?/], ask: "Which lights must be on from sunset to sunrise?" },
    { t: "Night: anticollision light system", kw: [/anti ?collision|beacon|strobe/], ask: "Besides position lights, what light system is required at night?" },
    { t: "Night: adequate source of electrical energy, and spare fuses if fuses are used", kw: [/electrical (energy|source|power)|alternator|generator|fuses?/], ask: "What does night VFR require of the electrical system?" },
    { t: "Landing light is required at night only for hire", kw: [/landing light/, /hire/], ask: "Is a landing light required for your night flight with a friend? When is it?" }
  ],
  wrong: [
    { kw: /landing light (is )?(always )?required (at|for) night(?!.{0,30}(only|if|when|for hire))/, say: "A landing light is always required at night", fix: "91.205(c)(4) requires a landing light only when the aircraft is operated for hire. It is still a very good idea." }
  ] },

{ id: "ex-aw-05", area: "airworthiness", exams: ["ipc"], ref: "14 CFR 91.205(d)",
  q: "Before we file, tell me what equipment the airplane must have for IFR, over and above what's required for VFR day and night.",
  model: "In addition to the day VFR equipment, and the night equipment at night, 91.205(d) requires: two-way radio communication and navigation equipment suitable for the route to be flown; a gyroscopic rate-of-turn indicator; a slip-skid indicator; a sensitive altimeter adjustable for barometric pressure; a clock showing hours, minutes and seconds; a generator or alternator of adequate capacity; a gyroscopic pitch and bank indicator, the attitude indicator; and a gyroscopic direction indicator, the heading indicator.",
  points: [
    { t: "Two-way radio communication and navigation equipment suitable for the route", kw: [/radio|\bcomm?\b|communication/, /nav/], ask: "What radio equipment is required, and suitable for what?" },
    { t: "Gyroscopic attitude indicator and heading indicator", kw: [/attitude indicator|artificial horizon|pitch and bank/, /heading indicator|directional gyro|direction indicator|\bdg\b|\bhsi\b/], ask: "Which two gyroscopic instruments show pitch and bank, and direction?" },
    { t: "Rate-of-turn indicator and slip-skid indicator", kw: [/rate of turn|turn coordinator|turn indicator|turn and (slip|bank)/, /slip|skid|ball|inclinometer|coordinator/], ask: "What instruments show rate of turn and coordination?" },
    { t: "Sensitive altimeter adjustable for barometric pressure", kw: [/sensitive altimeter|adjustable (altimeter|for barometric)|altimeter adjustable|kollsman/], ask: "What kind of altimeter does IFR flight require?" },
    { t: "Clock with hours, minutes and seconds", kw: [/clock|second hand|sweep second/], ask: "What timing instrument is required?" },
    { t: "Generator or alternator of adequate capacity", kw: [/generator|alternator/], ask: "What does the rule require as a source of electrical power?" }
  ],
  wrong: [
    { kw: /\bvsi\b.{0,20}required|vertical speed indicator.{0,20}required|required.{0,20}(\bvsi\b|vertical speed)/, say: "A VSI is required for IFR", fix: "The vertical speed indicator is not on the 91.205(d) list." }
  ] },

{ id: "ex-aw-06", area: "airworthiness", exams: ["fr"], ref: "49 CFR 830.2, 830.5, 830.10, 830.15",
  q: "On rollout a gust takes you off the side of the runway. Nobody is hurt, but the nose gear has collapsed, the propeller struck the ground and the firewall is wrinkled. What are your obligations to the NTSB?",
  model: "First I decide whether it is an accident: an occurrence with death or serious injury, or substantial damage to the aircraft. Damage limited to the landing gear, wheels, tires, flaps, wingtips, bent fairings or ground damage to propeller blades is excluded, but a wrinkled firewall is structural, so I treat this as substantial damage and an accident. The operator must notify the nearest NTSB office immediately, by the most expeditious means. I preserve the wreckage and records and don't disturb anything except to help people, protect the wreckage from further damage or protect the public. A written report on NTSB Form 6120.1 is due within 10 days of an accident. For a reportable incident a written report is filed only if the NTSB asks for one.",
  points: [
    { t: "Accident = death or serious injury, or substantial damage to the aircraft", kw: [/substantial damage|serious injury|death/], ask: "How does Part 830 define an aircraft accident?" },
    { t: "Gear, tires, flaps, wingtips and ground damage to prop blades alone are not substantial damage; structural damage is", kw: [/structur|firewall/, /gear|prop|tire|wingtip|flap|not (substantial|count)|excluded|substantial/], ask: "Why does the wrinkled firewall matter when the gear and prop damage alone would not?" },
    { t: "Immediate notification of the nearest NTSB office", kw: [/immediate|right away|as soon as possible/, /ntsb|notif/], ask: "How soon must the NTSB be notified, and by whom?" },
    { t: "Preserve the wreckage and records", kw: [/preserve|dont (move|disturb|touch)|do not (move|disturb|touch)|leave (it|the (wreckage|airplane|aircraft))/], ask: "What do you do with the airplane itself?" },
    { t: "Written report (Form 6120.1) within 10 days of an accident; for an incident only on request", kw: [/\b10\b/, /day/], ask: "How many days do you have to file the written report after an accident?" }
  ],
  wrong: [
    { kw: /(call|notify|report to) the faa(?!.{0,40}ntsb)/, say: "Report it to the FAA", fix: "Part 830 notification goes to the NTSB. The FAA will be involved, but the regulatory duty is to the nearest NTSB office." }
  ] },
/* ---------------- Weather ---------------- */
{ id: "ex-wx-01", area: "weather", exams: ["fr", "ipc"], ref: "14 CFR 91.103; AIM 7-1 (Preflight Briefing; Graphical Forecasts for Aviation), 5-1-1, 5-1-3",
  q: "You're planning a 250-mile cross-country for Saturday morning. It's Friday night. Tell me how you'll get your weather, which products you'll look at, and what else belongs in that briefing.",
  model: "Tonight, more than six hours out, it's an outlook briefing for planning. Saturday before departure I get a standard briefing, either by self-briefing on 1800wxbrief.com or a flight planning app, or by calling Flight Service at 1-800-WX-BRIEF, and an abbreviated briefing if I only need an update. I look at the big picture first with the surface analysis and prog charts and the Graphical Forecasts for Aviation, then METARs and TAFs for departure, destination and airports along the route, the advisories, meaning G-AIRMETs, SIGMETs and convective SIGMETs, winds and temperatures aloft with the freezing level, pilot reports and radar. The briefing also has to include NOTAMs and TFRs for the route and airports.",
  points: [
    { t: "Standard briefing before departure (self-brief online or Flight Service 1-800-WX-BRIEF); outlook when 6+ hours out", kw: [/standard brief|flight service|\bfss\b|wx ?brief|1800wxbrief|foreflight|self brief|outlook/], ask: "What type of briefing do you get the morning of the flight, and from where?" },
    { t: "METARs and TAFs for departure, destination and en route", kw: [/metar/, /taf/], ask: "Which products give current and forecast conditions at specific airports?" },
    { t: "Advisories: G-AIRMETs, SIGMETs and convective SIGMETs", kw: [/airmet|sigmet/], ask: "Which in-flight advisories do you check for turbulence, icing, IFR conditions and thunderstorms?" },
    { t: "Winds and temperatures aloft and the freezing level", kw: [/winds? (and temperatures? )?aloft|freezing level/], ask: "What do you use to pick an altitude and to judge icing?" },
    { t: "Big-picture forecast graphics: GFA, surface analysis and prog charts", kw: [/\bgfa\b|graphical forecast|prog|surface analysis/], ask: "What replaced the old text area forecast for the big picture?" },
    { t: "NOTAMs and TFRs", kw: [/notam|\btfrs?\b/], ask: "Besides weather, what time-critical information must the briefing cover?" }
  ],
  wrong: [
    { kw: /area forecast(?!.{0,40}(replaced|no longer|gone|discontinued|used to|old))|flight watch|\bhiwas\b/, say: "Area forecast, Flight Watch or HIWAS", fix: "Those are gone in the contiguous U.S. The Graphical Forecasts for Aviation replaced the area forecast; in flight, use Flight Service on its published frequencies, FIS-B and ATC." }
  ] },

{ id: "ex-wx-02", area: "weather", exams: ["fr", "ipc"], ref: "AIM 7-1 (Inflight Aviation Weather Advisories); Aviation Weather Handbook (FAA-H-8083-28)",
  q: "Your briefing shows a G-AIRMET Zulu across the route and a convective SIGMET off to the west. Explain the difference between an AIRMET, a SIGMET and a convective SIGMET, and what each one means to you in a 172 or a Seminole.",
  model: "Over the contiguous U.S. AIRMETs are issued graphically as G-AIRMETs every 6 hours, as snapshots no more than 3 hours apart out to 12 hours. They cover moderate icing and freezing levels, which is Zulu, moderate turbulence, sustained surface winds over 30 knots and low-level wind shear, which is Tango, and IFR conditions and mountain obscuration, which is Sierra. A SIGMET is non-convective weather hazardous to all aircraft: severe icing, severe or extreme turbulence, dust or sand storms, volcanic ash. It is valid for 4 hours. A convective SIGMET is for thunderstorms: tornadoes, lines of thunderstorms, embedded thunderstorms, hail of three quarters of an inch or more, or surface winds of 50 knots or more, and it implies severe turbulence, severe icing and low-level wind shear. Neither airplane is approved for known icing, so a Zulu area in cloud at my altitude is a no-go or a re-route, and I stay well clear of the convective area.",
  points: [
    { t: "AIRMET (G-AIRMET): moderate icing, moderate turbulence, surface winds over 30 kt, LLWS, IFR, mountain obscuration", kw: [/moderate|\bifr\b|mountain obscur/], ask: "What intensity of icing and turbulence does an AIRMET cover, and what else?" },
    { t: "Sierra = IFR and mountain obscuration, Tango = turbulence and winds, Zulu = icing and freezing level", kw: [/zulu|tango|sierra/, /icing|freezing|turbulence|ifr|obscur/], ask: "What does a Zulu cover? And Tango and Sierra?" },
    { t: "SIGMET: severe icing, severe or extreme turbulence, dust/sandstorm, volcanic ash (non-convective)", kw: [/severe|volcanic|extreme/], ask: "What kind of weather triggers a non-convective SIGMET?" },
    { t: "A SIGMET is valid for 4 hours", kw: [/\b4\b/, /hour/], ask: "For how many hours is a SIGMET valid?" },
    { t: "Convective SIGMET: tornado, line or embedded thunderstorms, hail 3/4 inch or more, surface winds 50 kt or more", kw: [/tornado|line of|embedded|hail|\b50\b/], ask: "What are the criteria for a convective SIGMET?" },
    { t: "Operational decision: no known icing in either airplane; avoid the convective area", kw: [/known icing|not (approved|certified|certificated)|no go|avoid|stay (well )?clear|re ?route|deviate|below the freezing|out of (the )?clouds?/], ask: "So with Zulu on your route in cloud, what do you do in an airplane like yours?" }
  ],
  wrong: [
    { kw: /sigmets?.{0,40}(only|just) (for|apply to|affect) (large|big|heavy|airline)/, say: "SIGMETs only matter to large aircraft", fix: "A SIGMET is weather potentially hazardous to all aircraft." }
  ] },

{ id: "ex-wx-03", area: "weather", exams: ["fr", "ipc"], ref: "PHAK Ch. 12; AIM 7-1 (Thunderstorms; Thunderstorm Flying); Aviation Weather Handbook (FAA-H-8083-28)",
  q: "Summer afternoon, and there's a line of building cumulus between you and home. What does a thunderstorm need in order to form, what are its stages, and how do you fly around one?",
  model: "A thunderstorm needs three things: sufficient water vapor, an unstable lapse rate, and an initial lifting action. It goes through the cumulus stage, which is all updrafts; the mature stage, which begins when precipitation starts to fall and is the most violent, with updrafts and downdrafts side by side; and the dissipating stage, dominated by downdrafts, with the anvil top. I avoid any storm identified as severe or giving an intense radar echo by at least 20 miles, I don't fly under the anvil or try to go beneath a storm, and I don't take off or land in the face of one because of wind shear. Datalink NEXRAD can be 15 to 20 minutes old, so I use it for strategic planning, not to pick my way through. A squall line is too long to go around and too severe to penetrate, so I land and wait.",
  points: [
    { t: "Ingredients: moisture, unstable air, lifting action", kw: [/moisture|water vapor|humid/, /unstable|instability|lapse rate/, /lift/], ask: "What three ingredients does a thunderstorm need?" },
    { t: "Stages: cumulus (updrafts), mature, dissipating (downdrafts)", kw: [/cumulus/, /mature/, /dissipat/], ask: "Name the three stages of a thunderstorm's life cycle." },
    { t: "The mature stage starts when precipitation begins to fall and is the most violent", kw: [/mature/, /precip|rain|most (violent|intense|dangerous|severe)/], ask: "Which stage is the most violent, and what marks its beginning?" },
    { t: "Avoid severe storms by at least 20 miles; never fly under the anvil or beneath a storm", kw: [/\b20\b/, /mile|\bnm\b|nautical/], ask: "By how many miles should you avoid a severe thunderstorm?" },
    { t: "Datalink NEXRAD is delayed (15 to 20 minutes): strategic use only", kw: [/delay|old|latency|strategic|not (for )?tactical|15 to 20|minutes (old|behind)/], ask: "You have NEXRAD on your tablet. What is its limitation?" }
  ],
  wrong: [
    { kw: /(ill|i will|id|i would|just|can|could) (fly|go|duck|sneak) (under|underneath|beneath)/, say: "Go underneath it", fix: "AIM 7-1-27: don't attempt to fly under a thunderstorm or its anvil. Turbulence, hail and wind shear under the storm can be disastrous." }
  ] },

{ id: "ex-wx-04", area: "weather", exams: ["ipc", "fr", "me"], ref: "PA-44-180 POH Section 2 (Kinds of Operation); C172S POH Section 2; PHAK Ch. 12; Aviation Weather Handbook (FAA-H-8083-28)",
  poh: true,
  q: "November, IFR in the Seminole. Bases are at 3,000, tops at 9,000, the freezing level is 5,000 and your MEA is 6,000. There's a G-AIRMET Zulu for moderate icing from the freezing level to 12,000. Do you go? And if you pick up ice anyway on some other flight, what do you do about it?",
  model: "No, not at 6,000. Structural icing needs visible moisture and temperatures at or below freezing, and here I'd be in cloud above the freezing level inside a forecast icing area. The Seminole is approved for day and night VFR and IFR in non-icing conditions only, and the 172S POH prohibits flight into known icing, so that is known icing I can't accept. My options are a route or altitude that keeps me below the freezing level or clear of cloud while still above the minimum IFR altitude, waiting, or not going. If I do pick up ice unexpectedly I act immediately: pitot heat on, tell ATC and get a different altitude or a 180 back to where it was ice-free, usually descending to warmer air if terrain and the MEA allow. Ice adds weight and drag, reduces lift and raises stall speed, so I keep my speed up, make no abrupt maneuvers, and plan a faster approach with little or no flap.",
  points: [
    { t: "Structural icing needs visible moisture and temperatures at or below freezing", kw: [/visible moisture|in (the )?clouds?|cloud|precip/, /freezing|below 0|0 degrees|temperature/], ask: "What two conditions must exist for structural ice to form?" },
    { t: "Neither the Seminole nor the 172S is approved for flight into known icing", kw: [/not (approved|certified|certificated|equipped)|non ?icing|prohibit|no known ic|known icing/], ask: "What do the Seminole and 172S limitations say about icing?" },
    { t: "Decision: no-go as planned; re-route, a lower ice-free altitude above the MEA, or wait", kw: [/no go|not go|dont go|wouldnt go|cancel|delay|wait|re ?route|below the freezing level|different (route|altitude)/], ask: "So what's your decision for this flight, and what alternatives would you look at?" },
    { t: "Unexpected ice: exit immediately by changing altitude or turning back, and tell ATC", kw: [/exit|get out|leave|descend|climb|180|turn (back|around)|change altitude|different altitude/, /atc|controller|declare|immediately|right away|request|tell/], ask: "Ice starts building on the wings in cruise. What are your first actions?" },
    { t: "Pitot heat on; ice raises stall speed and drag, so keep speed up and use little or no flap", kw: [/pitot heat|stall speed|keep (my |the )?speed|faster approach|no flaps?|less flap|little or no flap|drag/], ask: "How does the ice change how you fly the rest of the flight and the approach?" }
  ],
  wrong: [
    { kw: /(seminole|172|it) is (approved|certified|ok|fine) for (light|known|some) icing/, say: "The airplane can handle light icing", fix: "Neither airplane is approved for flight into known icing of any intensity. The PA-44 is approved for non-icing conditions; the 172S POH prohibits flight into known icing." }
  ] },

{ id: "ex-wx-05", area: "weather", exams: ["fr", "ipc"], ref: "AIM 7-1 (Key to Aerodrome Forecast (TAF) and Aviation Routine Weather Report (METAR)); 14 CFR 91.155",
  q: "Here's the TAF for your destination: FM042200 23015G25KT 4SM -SHRA BKN015 OVC030 TEMPO 0423/0502 2SM TSRA BKN010CB. You expect to arrive VFR at 2300Z on runway 27. Decode it for me and tell me what you'll do.",
  model: "From 2200Z on the 4th the wind is from 230 degrees at 15 knots gusting 25, visibility 4 statute miles in light rain showers, ceiling broken at 1,500 feet with an overcast layer at 3,000. Temporarily between 2300Z on the 4th and 0200Z on the 5th, 2 miles in thunderstorms with rain and a broken ceiling at 1,000 feet with cumulonimbus. The ceiling is the lowest broken or overcast layer, so that's marginal VFR at 1,500 and 4 miles, dropping to IFR with thunderstorms right at my arrival time. I would not plan a VFR arrival into that. I'd go earlier, wait until the TEMPO period is over, or pick another destination. The wind is 40 degrees off runway 27, so the crosswind component is roughly 10 knots steady and 16 in the gusts, above the 172's 15-knot demonstrated value.",
  points: [
    { t: "FM042200: a rapid change beginning at 2200Z on the 4th", kw: [/from|\bfm\b|after|starting|beginning/, /2200|22 ?z|22 00/], ask: "What does FM042200 mean?" },
    { t: "Wind 230 at 15 gusting 25; 4 SM in light rain showers", kw: [/\b230\b/, /\b15\b/, /gust|\b25\b/], ask: "Read me the wind group." },
    { t: "Ceiling is the lowest broken or overcast layer: broken at 1,500 ft (marginal VFR)", kw: [/1500/, /broken|ceiling|bkn|marginal|mvfr/], ask: "What is the forecast ceiling after 2200Z, and how do you define a ceiling?" },
    { t: "TEMPO 2300Z to 0200Z: 2 SM, thunderstorm with rain, broken 1,000 ft cumulonimbus", kw: [/tempo|temporar|occasional/, /thunderstorm|\bts\b|tsra|cumulonimbus|\bcb\b/], ask: "What does the TEMPO group forecast, and for when?" },
    { t: "Decision: do not plan a VFR arrival then; go earlier, wait, or go elsewhere", kw: [/not (plan|go|arrive|vfr)|wouldnt|would not|delay|wait|earlier|later|divert|another (airport|destination)|different (airport|destination|time)|cancel|no go/], ask: "So is a 2300Z VFR arrival a good plan? What would you do instead?" }
  ],
  wrong: [
    { kw: /bkn015.{0,20}15000|ceiling (is |of )?(at )?15000|broken (at )?15000/, say: "Broken at 15,000", fix: "Cloud heights are in hundreds of feet AGL: BKN015 is broken at 1,500 feet." }
  ] },

{ id: "ex-wx-06", area: "weather", exams: ["fr", "ipc"], ref: "PHAK Ch. 12 (Fog)",
  q: "You want a dawn departure. The evening METAR shows clear skies, calm wind, temperature 9, dew point 8. What do you expect at sunrise, why, and how do the other kinds of fog form?",
  model: "With a 1 degree temperature and dew point spread, clear skies and calm wind, the ground will cool overnight and I'd expect radiation fog by morning, thickest in low-lying areas. It usually burns off after sunrise as the ground warms and the wind picks up. Advection fog forms when warm, moist air moves over a colder surface; it needs wind, up to about 15 knots, is common along coasts and can last for days. Upslope fog forms when moist, stable air is pushed up sloping terrain and cools. Steam fog forms when cold, dry air moves over warmer water. So I plan a later departure or file IFR with a solid alternate, and I watch the spread.",
  points: [
    { t: "Small temperature/dew point spread means the air is near saturation: expect fog", kw: [/spread|dew ?point|saturat/], ask: "What does a 1-degree temperature and dew point spread tell you?" },
    { t: "Radiation fog: clear sky, calm wind, ground cools at night; low-lying areas", kw: [/radiation|ground fog/], ask: "What kind of fog forms on clear, calm nights, and why?" },
    { t: "It normally burns off after sunrise with heating and wind", kw: [/burns? off|dissipat|lifts?|clears?|after sunrise|sun (comes|heats|warms)|mid ?morning/], ask: "What usually happens to that fog after the sun comes up?" },
    { t: "Advection fog: warm moist air moving over a colder surface; needs wind", kw: [/advection/], ask: "Which fog forms when moist air moves over a cold surface, such as along a coast?" },
    { t: "Upslope fog (moist stable air forced up terrain) and steam fog (cold air over warm water)", kw: [/upslope|steam/], ask: "Name the fog caused by terrain, and the one that forms over water in cold air." }
  ],
  wrong: [
    { kw: /radiation fog.{0,40}(needs|requires|with) (strong |a lot of )?wind/, say: "Radiation fog needs wind", fix: "Radiation fog forms in calm or nearly calm air. It is advection and upslope fog that depend on wind." }
  ] },

{ id: "ex-wx-07", area: "weather", exams: ["fr", "ipc"], ref: "AIM 7-1 (Microbursts; Wind Shear PIREPs)",
  q: "On a three-mile final the tower says: 'Microburst alert, runway 27, 30-knot loss one mile final.' Virga is hanging from a cell just off the approach end. What is a microburst, what will it do to your airplane, and what do you do?",
  model: "A microburst is a small, intense downdraft, usually less than a mile across as it descends, spreading out to about two and a half miles at the surface. Downdrafts can reach 6,000 feet per minute and the horizontal winds 45 knots, which is a 90-knot change from headwind to tailwind across it, and it typically lasts less than 15 minutes. On an approach I'd first see a rising airspeed and balloon above the glidepath from the headwind, then the downdraft, then a tailwind with a sudden loss of airspeed and lift close to the ground. A light airplane cannot outclimb that, so I don't fly into it: I go around or hold away from the cell and wait it out, since it will be over in minutes. Afterwards I give a PIREP stating the airspeed loss or gain and the altitude where it happened.",
  points: [
    { t: "Small, intense downdraft: under about 1 mile across aloft, downdrafts up to 6,000 fpm", kw: [/downdraft|down draft|downburst|sinking air|descending air/], ask: "Physically, what is a microburst?" },
    { t: "Horizontal winds to 45 kt: up to a 90-kt headwind-to-tailwind shear", kw: [/headwind/, /tailwind/], ask: "Describe the sequence of winds you would meet flying through one." },
    { t: "Short-lived: usually less than 15 minutes", kw: [/\b15\b|few minutes|short lived|minutes/, /minute|last|short/], ask: "About how long does a microburst last?" },
    { t: "Performance increase first, then a severe loss of airspeed and lift near the ground", kw: [/loss of (airspeed|lift|performance)|lose (airspeed|lift|performance)|airspeed (loss|drops|decreas)|sink|performance decreas/], ask: "After the initial headwind, what happens to your airspeed and flight path?" },
    { t: "Do not continue the approach: go around, stay away and wait", kw: [/go around|not (continue|land|fly)|wait|hold|delay|avoid|break off|discontinue|divert/], ask: "The alert is for your runway. What do you do?" }
  ],
  wrong: [
    { kw: /add (a few|some|5|10) knots and (continue|land)|(continue|land) (with|and add) (extra|more) (speed|power)/, say: "Add a few knots and continue", fix: "A 6,000 fpm downdraft and a 90-knot shear exceed what any light airplane can outfly. The answer is avoidance: go around and wait." }
  ] },

/* ---------------- Airspace ---------------- */
{ id: "ex-as-01", area: "airspace", exams: ["fr"], ref: "14 CFR 91.155",
  q: "VFR weather minimums. You're cruising at 6,500 in Class E, then you climb to 11,500, and on the way home you transit a Class B area and land at an uncontrolled field in Class G in the daytime. What are your visibility and cloud clearance requirements in each?",
  model: "In Class E below 10,000 feet MSL: 3 statute miles and 500 feet below, 1,000 feet above and 2,000 feet horizontally from clouds. Class C and Class D are the same. At or above 10,000 MSL in Class E: 5 statute miles and 1,000 below, 1,000 above and 1 statute mile horizontally. In Class B: 3 statute miles and clear of clouds. In Class G in the daytime at or below 1,200 feet AGL: 1 statute mile and clear of clouds; at night it becomes 3 miles and 500, 1,000 and 2,000. To take off, land or enter the pattern at an airport in a surface area of controlled airspace I also need a ceiling of at least 1,000 feet and 3 miles ground visibility.",
  points: [
    { t: "Class E below 10,000 MSL (also C and D): 3 SM; 500 below, 1,000 above, 2,000 horizontal", kw: [/\b3\b/, /\b500\b/, /\b2000\b/], ask: "In Class E below 10,000, what visibility and what distances below, above and horizontally from clouds?" },
    { t: "At or above 10,000 MSL: 5 SM; 1,000 below, 1,000 above, 1 SM horizontal", kw: [/\b5\b/, /\b1 (statute )?(mile|sm)|\b1000\b.{0,40}\b1000\b/], ask: "What changes at and above 10,000 feet MSL?" },
    { t: "Class B: 3 SM and clear of clouds", kw: [/class b|bravo/, /clear of clouds?/], ask: "What is the cloud clearance requirement in Class B?" },
    { t: "Class G, day, 1,200 AGL or below: 1 SM and clear of clouds", kw: [/class g|golf|uncontrolled/, /\b1 (statute )?(mile|sm)/], ask: "Daytime in Class G at pattern altitude: what visibility do you need?" },
    { t: "Airport in a controlled surface area: 1,000 ft ceiling and 3 SM ground visibility", kw: [/1000/, /ceiling/], ask: "What ceiling do you need to operate VFR beneath the ceiling at an airport inside a Class D or E surface area?" }
  ],
  wrong: [
    { kw: /class b.{0,60}\b500 (ft |feet )?below|bravo.{0,60}\b500 (ft |feet )?below/, say: "Class B uses 500/1,000/2,000", fix: "Class B is 3 statute miles and clear of clouds, because every aircraft there is under ATC separation." }
  ] },

{ id: "ex-as-02", area: "airspace", exams: ["fr"], ref: "14 CFR 91.129, 91.130, 91.131, 91.215(b), 91.225(d); AIM 3-2-3, 3-2-4, 3-2-5",
  q: "Your route takes you past a Class D airport, through the outer ring of a Class C, and under the shelf of a Class B. For each, what do you need before you enter, and what equipment has to be working in the airplane?",
  model: "Class D: two-way radio communication established before entering, and that means the controller has answered using my call sign. A reply of 'aircraft calling, stand by' does not establish it; '172 Sierra Papa, stand by' does. Class C is the same for entry, plus a transponder with altitude reporting and ADS-B Out. Class B requires a specific ATC clearance to enter, 'cleared into the Class Bravo', plus a two-way radio, a Mode C transponder and ADS-B Out. Beneath the Class B shelf I don't need a clearance, but inside the 30 nautical mile Mode C veil I still need the transponder and ADS-B Out, and I'm limited to 200 knots. A transponder and ADS-B Out are also required above the ceiling of Class B and C airspace up to 10,000 MSL, and at and above 10,000 MSL except at and below 2,500 feet AGL.",
  points: [
    { t: "Class D and C: two-way radio communication established before entry", kw: [/2 way|radio (contact|communication)|communication|establish/], ask: "What do you need before entering Class C or Class D?" },
    { t: "Established means the controller used your call sign", kw: [/call ?sign|tail number|n number|my number|aircraft calling/], ask: "Approach replies 'aircraft calling, stand by.' May you enter the Class C? Why?" },
    { t: "Class B: an explicit ATC clearance to enter", kw: [/clearance|cleared (in|into|to enter|through)/], ask: "What do you have to hear before you cross into Class B?" },
    { t: "Transponder with altitude reporting and ADS-B Out in Class B and C", kw: [/transponder|mode c/, /ads ?b/], ask: "What surveillance equipment is required in Class B and C?" },
    { t: "Also within the 30 NM Mode C veil, above B and C, and at or above 10,000 MSL (except at or below 2,500 AGL)", kw: [/\b30\b|veil|10000/], ask: "Where else is that equipment required even though you never enter the Class B itself?" }
  ],
  wrong: [
    { kw: /(need|requires?|must have) (a )?clearance.{0,30}class (c|d)\b|class (c|d)\b.{0,30}(need|requires?) (a |an )?(atc )?clearance/, say: "You need a clearance to enter Class C or D", fix: "Class C and D require established two-way radio communication, not a clearance. Only Class B (and Class A) requires a clearance to enter." }
  ] },

{ id: "ex-as-03", area: "airspace", exams: ["fr"], ref: "14 CFR 91.117, 91.119, 91.159, 91.151",
  q: "Quick ones on Part 91 operating rules. Give me the speed limits that could apply to you, the minimum safe altitudes, the VFR cruising altitude rule, and your VFR fuel reserves.",
  model: "Speed: 250 knots indicated below 10,000 feet MSL; 200 knots at or below 2,500 feet AGL within 4 nautical miles of the primary airport of a Class C or D area; and 200 knots in the airspace underlying Class B or in a VFR corridor through it. Minimum safe altitudes: anywhere, high enough to make an emergency landing without undue hazard to people or property on the surface; over congested areas, 1,000 feet above the highest obstacle within a 2,000-foot horizontal radius; elsewhere 500 feet above the surface, or 500 feet from any person, vessel, vehicle or structure over open water or sparsely populated areas. VFR cruising above 3,000 feet AGL: on a magnetic course of 0 to 179 degrees, odd thousands plus 500; 180 to 359, even thousands plus 500. Fuel: enough to reach the first point of intended landing plus 30 minutes by day or 45 minutes at night at normal cruise.",
  points: [
    { t: "250 KIAS below 10,000 ft MSL", kw: [/\b250\b/], ask: "What is the speed limit below 10,000 feet MSL?" },
    { t: "200 KIAS at or below 2,500 AGL within 4 NM of a Class C or D primary airport, and beneath Class B", kw: [/\b200\b/], ask: "What is the limit close to a Class C or D airport and under a Class B shelf?" },
    { t: "Congested area: 1,000 ft above the highest obstacle within 2,000 ft; elsewhere 500 ft", kw: [/\b1000\b/, /\b500\b/], ask: "What are the minimum altitudes over a congested area and over open country?" },
    { t: "VFR cruising above 3,000 AGL: magnetic course 0-179 odd thousands +500, 180-359 even thousands +500", kw: [/odd|even/, /500/], ask: "Eastbound on a magnetic course of 090 above 3,000 AGL: what altitudes are available to you?" },
    { t: "VFR fuel reserve: 30 minutes by day, 45 minutes at night", kw: [/\b30\b/, /\b45\b/], ask: "What fuel reserve does 91.151 require by day and at night?" }
  ],
  wrong: [
    { kw: /(heading|true course)\b.{0,40}(odd|even)/, say: "Based on heading or true course", fix: "The hemispheric rule is based on magnetic course, the track over the ground, not heading." }
  ] },

{ id: "ex-as-04", area: "airspace", exams: ["fr", "ipc"], ref: "AIM 3-4 (Special Use Airspace), 5-1-3",
  q: "Looking at the sectional for your trip, there's a restricted area and a MOA along your route, and a football stadium near the destination. How do you deal with special use airspace and TFRs, VFR and IFR?",
  model: "A prohibited area is off limits. A restricted area contains hazards such as artillery or missiles; I may not fly through it while it is active without authorization from the using or controlling agency. On an IFR clearance ATC takes care of it: if the area is not active and has been released to the FAA they clear me through, otherwise they route me around. A MOA does not prohibit VFR flight, but I use extreme caution, check whether it is active with Flight Service or the controlling agency, and prefer to go around or over; IFR traffic is cleared through only if ATC can provide separation, otherwise re-routed. Warning areas are similar hazards over international waters from 3 miles offshore, and alert areas mark heavy training activity. TFRs are published as FDC NOTAMs, so I check NOTAMs and the TFR list before every flight and again just before departure, because they pop up for VIP movements, stadium events, fires and disasters.",
  points: [
    { t: "Restricted area: no entry while active without permission from the using or controlling agency", kw: [/restricted/, /permission|authoriz|active|hot|controlling agency|using agency|cold/], ask: "Can you fly VFR through a restricted area? Under what condition?" },
    { t: "IFR: ATC clears you through a released, inactive restricted area or routes you around", kw: [/atc|clearance|controller/, /around|clear (me |you )?through|route|vector|released|separat/], ask: "On an IFR flight plan, who makes sure you don't enter an active restricted area?" },
    { t: "MOA: VFR entry is permitted, with extreme caution; check its status", kw: [/moa|military operations/, /caution|allowed|permitted|legal|can fly|may fly|status|active|avoid/], ask: "Is it legal to fly VFR through an active MOA? Is it smart?" },
    { t: "Prohibited areas: no flight. Warning and alert areas: no permission needed, but hazards or heavy training", kw: [/prohibited|warning area|alert area/], ask: "What is the difference between a prohibited area and a warning or alert area?" },
    { t: "TFRs come out as FDC NOTAMs: check before every flight", kw: [/\btfrs?\b|temporary flight restriction/, /notam|brief|\bfdc\b|tfr (list|map|site)/], ask: "How do you find out about a temporary flight restriction?" }
  ],
  wrong: [
    { kw: /moa.{0,40}(need|requires?|must (have|get)) (a |atc )?(clearance|permission)/, say: "You need permission to enter a MOA", fix: "VFR flight through a MOA is not prohibited and needs no permission. The AIM asks pilots to use extreme caution and contact the controlling agency for advisories." }
  ] },

{ id: "ex-as-05", area: "airspace", exams: ["fr", "ipc"], ref: "14 CFR 91.157; 91.155(c), (d)",
  q: "You're holding short at a Class D airport. The ATIS says visibility 2 miles in mist, ceiling 800 broken, and it's clear above 2,000. You're only going 15 miles to a field that is wide open. Is there a legal way to depart VFR? What are the conditions, and would it be different after sunset?",
  model: "Basic VFR in that surface area needs a 1,000-foot ceiling and 3 miles, so no. But I can request a special VFR clearance. ATC won't offer it; the pilot has to ask. Special VFR requires an ATC clearance, at least 1 statute mile visibility, and remaining clear of clouds, within the surface area below 10,000 feet MSL. Between sunset and sunrise the pilot must be instrument rated and meet instrument currency, and the airplane must be equipped for IFR. Since I am not instrument current yet, I could not do it at night. And legal is not the same as wise: scud running under an 800-foot ceiling in 2 miles is exactly the kind of flight I should decline after a long layoff.",
  points: [
    { t: "Basic VFR in a surface area needs a 1,000 ft ceiling and 3 SM", kw: [/\b1000\b/, /\b3\b/], ask: "Why can't you simply depart VFR? What are the basic minimums at that airport?" },
    { t: "Special VFR must be requested by the pilot and needs an ATC clearance", kw: [/special vfr|svfr/, /request|ask|clearance/], ask: "What is the procedure called, and who has to initiate it?" },
    { t: "1 statute mile visibility and clear of clouds", kw: [/\b1 (statute )?(mile|sm)/, /clear of clouds?/], ask: "What visibility and cloud clearance apply under special VFR?" },
    { t: "At night: pilot instrument rated and current, aircraft IFR equipped", kw: [/instrument (rated|rating|current)|ifr (equipped|certified|current)|\b91\.?205/], ask: "What additional requirements apply to special VFR between sunset and sunrise?" },
    { t: "Judgment: legal is not the same as safe, especially after a layoff", kw: [/not (wise|smart|safe|a good idea)|legal (but|is not|isnt|doesnt)|scud|personal minimums|wouldnt|would not|decline|bad idea|wait/], ask: "It's legal. Would you actually do it this week? Why or why not?" }
  ],
  wrong: [
    { kw: /atc (will|can|may) (offer|suggest|give|issue) (it|special vfr|svfr)(?!.{0,30}(not|wont|only if|request))/, say: "ATC will offer special VFR", fix: "Controllers do not initiate special VFR. The pilot must request it." }
  ] },

{ id: "ex-as-06", area: "airspace", exams: ["fr"], ref: "AIM 4-3-18, 4-3-11, 4-3-3; 14 CFR 91.126, 91.129(i)",
  q: "You land at a big towered airport you've never been to. Tower says: 'Cleared to land runway 28, hold short of runway 33 for landing traffic.' After you roll out, ground says: 'Taxi to the ramp via Alpha, Charlie.' Charlie crosses runway 33. What are your rights and obligations in each of those?",
  model: "The first is a land and hold short clearance. As pilot in command I have the final authority to accept or decline it. I accept only if I can land and stop within the available landing distance, which is published in the Chart Supplement and which the controller will give me on request, and only with at least a 1,000-foot ceiling and 3 miles visibility. If I'm unfamiliar with LAHSO or not sure, I say 'unable'. If I accept, I read back the full clearance including 'hold short of runway 33' and I must comply. For the taxi: a taxi instruction is never authority to enter or cross a runway. ATC must issue an explicit clearance for each runway crossing, so if I haven't heard 'cross runway 33' I stop at the hold line and ask. I read back the runway assignment and every hold short instruction, and I keep the airport diagram out.",
  points: [
    { t: "LAHSO: the PIC may decline ('unable')", kw: [/decline|unable|refuse|dont have to accept|do not have to accept|final authority|can say no|reject/], ask: "Do you have to accept a land and hold short clearance?" },
    { t: "Accept only if you can stop within the available landing distance (ALD)", kw: [/available landing distance|\bald\b|landing distance|stop (in|within|short|before)/], ask: "What must you know before accepting it, and where is it published?" },
    { t: "LAHSO weather minimums: 1,000 ft ceiling and 3 SM", kw: [/\b1000\b/, /\b3\b/], ask: "What ceiling and visibility are the basic minimums for LAHSO?" },
    { t: "Read back hold short instructions", kw: [/read ?back/], ask: "What must you do on the radio with any hold short instruction?" },
    { t: "An explicit clearance is required to cross each runway; a taxi route alone does not authorize it", kw: [/explicit|specific|each runway|every runway|not (authoriz|cleared|allowed) to cross|stop (at|short)|hold short of (runway )?33|ask|cross runway/], ask: "Ground gave you a route that crosses runway 33 but never mentioned the runway. May you cross it?" }
  ],
  wrong: [
    { kw: /taxi (clearance|instruction|route).{0,40}(includes|allows|authorizes|means i can|lets me) (cross|crossing)/, say: "The taxi clearance lets you cross runways on the route", fix: "It does not. ATC issues an explicit clearance for every runway crossing; without one you hold short." }
  ] },

{ id: "ex-as-07", area: "airspace", exams: ["fr", "ipc"], ref: "AIM 7-4 (Wake Turbulence)",
  q: "Tower clears you for takeoff in the 172 right behind a departing Boeing 737, and adds 'caution wake turbulence.' Explain what the vortices do and exactly how you'll fly this takeoff. Then do the same for landing behind one.",
  model: "Wake vortices are generated from the moment the wing produces lift, from rotation to touchdown, and they are strongest when the generating airplane is heavy, clean and slow. They sink below the flight path at several hundred feet per minute and drift with the wind; near the ground they move sideways at 2 to 3 knots, so a light crosswind can hold one over the runway and a light quartering tailwind can carry it into my touchdown zone. Taking off behind the jet I note its rotation point, lift off before that point, and climb above and upwind of its flight path, or I simply wait: I can ask for extra time. Landing behind one I stay at or above its approach path, note where it touched down, and land beyond that point.",
  points: [
    { t: "Generated from rotation to touchdown; strongest when heavy, clean and slow", kw: [/heavy/, /clean/, /slow/], ask: "In what configuration and condition does an airplane produce the strongest vortices?" },
    { t: "Vortices sink below the flight path and drift with the wind (2-3 kt sideways near the ground)", kw: [/sink|descend|settle|below (its|the) (flight )?path|drift/], ask: "Where do the vortices go after the airplane has passed?" },
    { t: "Departure: lift off before the jet's rotation point and climb above or upwind of its path", kw: [/before (its|the|his|their) rotation|rotat|lift ?off/, /before (its|his|their|that|where|he|it)\b|before the (jet|rotation|point|737|boeing|airliner)|prior to|earlier|above|upwind|short of/], ask: "Where do you want to lift off relative to where the jet rotated?" },
    { t: "Landing: stay at or above its approach path and touch down beyond its touchdown point", kw: [/beyond|past|after|longer/, /touch ?down|landed|landing point/], ask: "Landing behind a larger airplane, where do you touch down relative to its touchdown point?" },
    { t: "Light quartering tailwind is the worst case; waiting or asking for more separation is always available", kw: [/quartering tailwind|wait|delay|extra (time|separation)|more (time|separation)|2 minutes|3 minutes/], ask: "Which wind makes this most dangerous, and what can you always ask tower for?" }
  ],
  wrong: [
    { kw: /(land|touch ?down) (short|before)\b.{0,40}(its|the jets?|their) (touch ?down|landing)/, say: "Land short of its touchdown point", fix: "Landing behind a larger aircraft you stay above its path and land beyond its touchdown point; the vortices sink below the path it flew." }
  ] },

/* ---------------- ADM & aeromedical ---------------- */
{ id: "ex-adm-01", area: "adm", exams: ["fr", "ipc"], ref: "PHAK Ch. 2; AIM 8-1-1; AC 61-98E",
  q: "You're coming back after two years. Legally, once we're done, you can launch into 200 and a half. How do you actually decide whether you, the airplane and the day are good to go? Give me your framework and your personal minimums.",
  model: "I use PAVE to sort the risks: Pilot, Aircraft, enVironment and External pressures. For the pilot part I run IMSAFE: Illness, Medication, Stress, Alcohol, Fatigue, Emotion. Being legal is not the same as being proficient, so after a two-year layoff I set personal minimums well above the regulatory ones and write them down: for example, day VFR with high ceilings and good visibility at first, a crosswind limit well under the demonstrated value, no night or IMC with passengers until I've rebuilt recent experience, and IFR only down to something like 1,000 and 3 until I've flown real approaches again. I tighten them step by step as experience comes back, and I decide before the flight what will make me cancel or divert, so that external pressure like a passenger's schedule doesn't make the decision for me.",
  points: [
    { t: "PAVE: Pilot, Aircraft, enVironment, External pressures", kw: [/pave|external pressure/], ask: "What checklist sorts risk into pilot, aircraft, environment and one more category? What's the fourth?" },
    { t: "IMSAFE: Illness, Medication, Stress, Alcohol, Fatigue, Emotion", kw: [/im ?safe|i m safe|illness|fatigue/], ask: "How do you check your own fitness to fly?" },
    { t: "Legal is not the same as proficient: personal minimums above the regulatory ones", kw: [/personal minimums?|legal (is not|isnt|doesnt|does not|but)|not (the same as )?proficient|higher (minimums|than)|above the (legal|regulatory)|more conservative/], ask: "The regulations allow you to fly to published minimums right away. What do you set for yourself instead?" },
    { t: "Concrete limits, written down: ceiling and visibility, crosswind, night, IMC", kw: [/cross ?wind|ceiling|visibility|night|\bimc\b/], ask: "Give me actual numbers or limits you would set for your first month back." },
    { t: "External pressures (get-there-itis): decide the cancel and divert criteria beforehand", kw: [/external pressure|get there ?itis|pressure|cancel|divert|ahead of time|beforehand|decide (before|in advance)/], ask: "Your passenger really needs to be there by five. How do you keep that from flying the airplane?" }
  ],
  wrong: [
    { kw: /(if|as long as) (its|it is) legal (its|it is|im|i am) (safe|fine|good|ok)/, say: "If it's legal, it's safe", fix: "The regulations are a floor. After a long layoff the limiting factor is your proficiency, not the minimums on the chart." }
  ] },

{ id: "ex-adm-02", area: "adm", exams: ["fr"], ref: "PHAK Ch. 2 (Hazardous Attitudes and Antidotes)",
  q: "The FAA lists five hazardous attitudes. Name them and give me the antidote for each. Then tell me which one you think is most likely to bite a rated pilot returning after a long break.",
  model: "Anti-authority, 'don't tell me': the antidote is 'follow the rules, they are usually right.' Impulsivity, 'do something quickly': 'not so fast, think first.' Invulnerability, 'it won't happen to me': 'it could happen to me.' Macho, 'I can do it': 'taking chances is foolish.' Resignation, 'what's the use': 'I'm not helpless, I can make a difference.' For a returning commercial pilot I'd watch for macho and invulnerability: I have the ratings and the hours in the logbook, so it's tempting to assume the skill is still all there.",
  points: [
    { t: "Anti-authority: follow the rules, they are usually right", kw: [/anti ?authority/], ask: "Which attitude says 'don't tell me what to do', and what's the antidote?" },
    { t: "Impulsivity: not so fast, think first", kw: [/impulsiv/], ask: "Which attitude is 'do something, quickly', and what's the antidote?" },
    { t: "Invulnerability: it could happen to me", kw: [/invulnerab/], ask: "Which attitude is 'it won't happen to me'?" },
    { t: "Macho: taking chances is foolish", kw: [/macho/], ask: "Which attitude is 'I can do it, watch this'?" },
    { t: "Resignation: I'm not helpless, I can make a difference", kw: [/resign/], ask: "Which attitude is 'what's the use', and what's the antidote?" }
  ],
  wrong: [] },

{ id: "ex-adm-03", area: "adm", exams: ["fr", "ipc"], ref: "14 CFR 91.17; AIM 8-1-1",
  q: "You were at a wedding last night and had your last drink at 11 p.m. You have an 8 a.m. flight with two passengers, and one of them shows up still visibly drunk. Also, you took an over-the-counter allergy pill this morning. Legal? Smart?",
  model: "91.17 says I may not act as a crewmember within 8 hours after consuming any alcohol, while under the influence, while using any drug that affects my faculties in a way contrary to safety, or with a blood or breath alcohol concentration of 0.04 or greater. Eleven to eight is 9 hours, so I meet the 8-hour rule, but a hangover still counts as being under the influence, and the AIM recommends 12 to 24 hours depending on how much I drank. Many over-the-counter allergy medications are sedating, so unless I know that one is acceptable for flying, I don't fly on it. And except in an emergency I may not carry a person who appears to be intoxicated. So: the passenger stays behind, and honestly I probably should too.",
  points: [
    { t: "8 hours from last drink to acting as a crewmember", kw: [/\b8\b/, /hour/], ask: "What is the minimum number of hours 'bottle to throttle'?" },
    { t: "Alcohol concentration must be below 0.04", kw: [/0\.04|\b04\b/], ask: "What blood or breath alcohol concentration is the limit?" },
    { t: "Not while under the influence: a hangover counts; AIM suggests 12 to 24 hours", kw: [/under the influence|hang ?over|12 to 24|24 hours|12 hours|impair/], ask: "You've met the hours rule but feel rough. Are you legal?" },
    { t: "No drug or medication that affects your faculties contrary to safety", kw: [/medication|drug|sedat|drows|antihistamine|allergy|pill/], ask: "What does the rule say about the allergy pill?" },
    { t: "May not carry a passenger who appears intoxicated, except in an emergency", kw: [/passenger/, /intoxicated|drunk|not (carry|allowed|board|take)|stays? (behind|home)|cant (come|fly|board)|refuse/], ask: "What about your drunk passenger?" }
  ],
  wrong: [
    { kw: /0\.08|\b08\b/, say: "The limit is .08", fix: ".08 is the common driving limit. For flying it is 0.04, plus 8 hours and not under the influence." },
    { kw: /\b12 hours\b.{0,30}(regulation|required|rule|far)/, say: "The regulation requires 12 hours", fix: "The regulation says 8 hours. Twelve to 24 hours is the AIM's recommendation." }
  ] },

{ id: "ex-adm-04", area: "adm", exams: ["fr", "ipc", "me"], ref: "14 CFR 91.211(a); AIM 8-1-2",
  q: "To top some weather you're thinking of taking the Seminole up to 13,000 feet for about 45 minutes, at night, with one passenger and no oxygen on board. What do the rules say, and what does your body say?",
  model: "The rule goes by cabin pressure altitude. Above 12,500 feet MSL up to and including 14,000, the required flight crew must use supplemental oxygen for the part of the flight at those altitudes that is longer than 30 minutes. Above 14,000 the crew must use it the entire time, and above 15,000 every occupant must be provided with oxygen. So 45 minutes at 13,000 without oxygen is illegal for me after the first 30 minutes. Physiologically it's worse than the rule suggests: night vision starts to deteriorate from about 5,000 feet, and the AIM recommends oxygen above 10,000 feet by day and 5,000 at night. Hypoxia is insidious. The symptoms are impaired judgment, euphoria, headache, drowsiness, slowed reactions, tunnel vision and blue fingernails, and the first thing to go is my ability to notice them. I'd pick a lower altitude or a different route.",
  points: [
    { t: "Above 12,500 up to 14,000 ft: crew must use oxygen for time in excess of 30 minutes", kw: [/12500/, /\b30\b/], ask: "Between which altitudes does the 30-minute rule apply, and what does it require?" },
    { t: "Above 14,000 ft: crew uses oxygen the entire time", kw: [/14000/, /entire|whole|all (the|of the) time|continuous|at all times|always|full time/], ask: "What changes above 14,000 feet?" },
    { t: "Above 15,000 ft: every occupant must be provided with oxygen", kw: [/15000/, /passenger|occupant|everyone|provided/], ask: "At what altitude must oxygen be provided to passengers?" },
    { t: "Night vision degrades from about 5,000 ft; AIM recommends oxygen above 10,000 day, 5,000 night", kw: [/night vision|\b5000\b|10000/], ask: "It's night. At what altitude does hypoxia start to affect your vision, and what does the AIM recommend?" },
    { t: "Hypoxia is insidious: impaired judgment, euphoria, headache, drowsiness, tunnel vision, cyanosis", kw: [/insidious|judg|euphori|headache|drows|tunnel vision|cyanosis|blue|dizz|tingling|light ?headed/], ask: "What are the symptoms of hypoxia, and why is it hard to catch in yourself?" }
  ],
  wrong: [
    { kw: /passengers? (must|have to|need to) use (oxygen|o2)/, say: "Passengers must use oxygen above 15,000", fix: "Above 15,000 feet passengers must be provided with oxygen. The requirement to use it applies to the required flight crew." }
  ] },

{ id: "ex-adm-05", area: "adm", exams: ["ipc", "fr"], ref: "AIM 8-1-5; IFH Ch. 3",
  q: "You enter cloud in a climbing turn right after takeoff, look down to change frequency, and when you look up your body is telling you something very different from the attitude indicator. What is happening, which illusions do you know, and what's the cure?",
  model: "That is spatial disorientation: without outside visual references my inner ear and seat-of-the-pants senses give false information. The leans happen when a bank entered too slowly to be felt is corrected abruptly, and it feels like banking the other way. Looking down and moving my head in a turn sets up the Coriolis illusion, a feeling of tumbling or rotating on another axis. In a graveyard spiral a prolonged turn stops feeling like a turn, the airplane loses altitude, and pulling back only tightens the spiral. The somatogravic illusion makes acceleration on takeoff feel like pitching up, so the pilot pushes the nose down. The cure is the same for all of them: believe the instruments, not my body, keep the scan going, make small smooth head movements, and use the autopilot if I have one.",
  points: [
    { t: "Spatial disorientation: body senses are unreliable without visual reference", kw: [/disorient|vestibular|inner ear|seat of the pants|false (sensation|information)/], ask: "What's the general name for what is happening to you, and which sense organs are lying?" },
    { t: "The leans: a slowly entered bank corrected abruptly feels like a bank the other way", kw: [/leans/], ask: "What is the most common illusion in instrument flight called?" },
    { t: "Coriolis: abrupt head movement in a turn gives a tumbling sensation", kw: [/coriolis|head movement|moving (my|your|the) head/], ask: "Which illusion did you invite by looking down to tune the radio in a turn?" },
    { t: "Graveyard spiral, and somatogravic illusion (acceleration feels like pitching up)", kw: [/graveyard|somatogravic|pitch(ing)? up|acceleration/], ask: "Which illusion makes a takeoff acceleration feel like a nose-up pitch? And what is a graveyard spiral?" },
    { t: "Cure: trust and fly the instruments", kw: [/trust|believe|rely on|fly (the|by|on) (the )?instruments|instrument scan|scan/], ask: "What is the one cure for every one of these?" }
  ],
  wrong: [
    { kw: /(look|looking) outside (to|and) (fix|correct|confirm|recover)/, say: "Look outside to sort it out", fix: "In cloud there is nothing outside to use. The only reliable reference is the flight instruments." }
  ] },

{ id: "ex-adm-06", area: "adm", exams: ["fr", "ipc"], ref: "14 CFR 91.3; 91.103; 91.107(a); 91.123(d)",
  q: "You're the pilot in command. What does that actually mean in the regulations, what are you required to do for your passengers before the engine starts, and how far does your authority go when something goes wrong?",
  model: "Under 91.3 the pilot in command is directly responsible for, and is the final authority as to, the operation of the aircraft. In an in-flight emergency requiring immediate action I may deviate from any rule in Part 91 to the extent required to meet that emergency, and I only owe a written report if the Administrator asks for one. If ATC gives me priority in an emergency, I submit a detailed report within 48 hours if requested. Before flight, 91.103 requires me to become familiar with all available information concerning the flight. For passengers, 91.107 requires me to brief everyone on how to fasten and unfasten the seat belt and shoulder harness, and to tell them to fasten them before taxi, takeoff and landing. I add the doors and exits, the fire extinguisher, sterile cockpit, and pointing out traffic.",
  points: [
    { t: "PIC is directly responsible for, and the final authority as to, the operation of the aircraft", kw: [/final authority|directly responsible|responsible/], ask: "How does 91.3 describe the pilot in command?" },
    { t: "In an emergency requiring immediate action the PIC may deviate from any rule to the extent required", kw: [/deviat|break (a|any|the) rule|any rule/], ask: "An emergency forces you to bust an altitude or a regulation. Are you allowed to?" },
    { t: "A written report of the deviation only if the Administrator requests it", kw: [/report/, /request|ask|if (the )?(faa|administrator)|upon/], ask: "After you deviate in an emergency, when do you have to send the FAA a written report?" },
    { t: "Brief passengers on fastening and unfastening seat belts and shoulder harnesses", kw: [/seat ?belts?|harness/], ask: "What passenger briefing is specifically required by 91.107?" },
    { t: "91.103: become familiar with all available information concerning the flight", kw: [/all available information|91\.?103|familiar/], ask: "What does 91.103 require of you before any flight?" }
  ],
  wrong: [
    { kw: /(always|must|have to) (file|submit|send) (a )?(written )?report (within|in) (24|48) hours/, say: "You must always file a report", fix: "Under 91.3(c) the written report is only on request. The 48-hour report in 91.123(d) is also only when ATC gave priority and the facility requests it." }
  ] },
/* ---------------- Performance & W&B ---------------- */
{ id: "ex-perf-01", area: "perf", exams: ["fr", "c172"], ref: "14 CFR 91.103(b); PHAK Ch. 11; C172S POH Section 5",
  poh: true,
  q: "July afternoon. You're in the 172S at maximum gross weight at an airport with a 5,000-foot field elevation, 32 degrees C, and a 3,200-foot runway with trees off the end. What is density altitude doing to you, and how do you decide whether this takeoff is acceptable?",
  model: "Density altitude is pressure altitude corrected for non-standard temperature, and on a hot day at 5,000 feet it will be several thousand feet higher than the field. The wing and the propeller have less air to work with and the normally aspirated engine makes less power, so the ground roll is much longer and the climb rate and climb angle are much lower. I rotate at the same indicated airspeed, but my true airspeed and groundspeed are higher. 91.103 requires me to know the runway lengths and the takeoff and landing distance data, so I go to the POH takeoff distance chart with pressure altitude, temperature, weight and wind and read the ground roll and the distance to clear a 50-foot obstacle, then the climb chart. Those numbers are for a new airplane and a test pilot, so I add a healthy margin, lean the mixture for takeoff as the POH directs, and if the margin isn't there I take less weight, wait for cooler air, or don't go.",
  points: [
    { t: "Density altitude = pressure altitude corrected for non-standard temperature", kw: [/pressure altitude/, /temperature/], ask: "Define density altitude." },
    { t: "High DA: longer takeoff roll, reduced climb rate and angle, less engine power", kw: [/longer|more runway|increase/, /climb|power|thrust|performance/], ask: "What does high density altitude do to the takeoff roll and the climb?" },
    { t: "Same indicated airspeeds, but higher true airspeed and groundspeed", kw: [/same indicated|indicated (airspeed )?(is |stays )?(the )?same|true airspeed|ground ?speed/], ask: "Do you rotate at a different indicated airspeed? What is different about your speed over the ground?" },
    { t: "Use the POH charts: ground roll and distance over a 50-ft obstacle for weight, pressure altitude, temperature and wind", kw: [/\bpoh\b|chart|performance (data|table|section)|section 5|takeoff distance/, /50|obstacle|ground roll|distance/], ask: "Where do the actual numbers come from, and which two distances do you read off?" },
    { t: "Add a margin; reduce weight, wait for cooler temperatures, or do not go", kw: [/margin|buffer|safety factor|less (weight|fuel)|lighter|reduce (the )?weight|cooler|morning|wait|not go|no go|dont go/], ask: "The chart says you clear the trees by 150 feet. Is that good enough? What are your options?" }
  ],
  wrong: [
    { kw: /(rotate|lift ?off|climb) at a (higher|faster) indicated/, say: "Use a higher indicated airspeed at high density altitude", fix: "Indicated speeds stay the same. What changes is true airspeed and groundspeed, which is why the roll is longer." }
  ] },

{ id: "ex-perf-02", area: "perf", exams: ["fr", "c172", "me"], ref: "PHAK Ch. 10; AFH Ch. 13",
  q: "You've loaded the airplane right at maximum gross with the CG near the aft limit. How will it fly differently from the same airplane loaded with a forward CG? And what if a passenger talks you into going 100 pounds over gross?",
  model: "With a forward CG the airplane is nose-heavy and more stable, but it needs more tail-down force, so the stall speed is higher, control forces are heavier, and it is harder to raise the nose and flare. With an aft CG the airplane is less stable in pitch, the controls are lighter so it is easy to over-control and overstress it, and stall and spin recovery get worse; beyond the aft limit recovery may be impossible. In a twin, an aft CG also raises VMC because the rudder has a shorter arm. Overweight costs me on every count: longer takeoff and landing rolls, higher stall speed, lower rate of climb and ceiling, less range and less structural margin, and the performance charts no longer apply. So the answer to the extra 100 pounds is no.",
  points: [
    { t: "Forward CG: more stable, but higher stall speed and heavier control forces; harder to flare", kw: [/forward/, /stall speed|stable|stability|heav|flare|nose/], ask: "What does a forward CG do to stall speed and to the flare?" },
    { t: "Aft CG: less stable, light controls, poorer stall and spin recovery", kw: [/aft|rear/, /less stable|unstable|stability|spin|recover|\blight/], ask: "Why is an aft CG the more dangerous extreme?" },
    { t: "In a twin, an aft CG raises VMC (shorter rudder arm)", kw: [/vmc|minimum control|rudder/], ask: "In the Seminole, what does an aft CG do to VMC, and why?" },
    { t: "Overweight: longer takeoff and landing, higher stall speed, reduced climb and structural margin", kw: [/longer|climb|stall speed|structur|performance/], ask: "List what gets worse when you are over maximum gross weight." },
    { t: "Outside the envelope the POH performance data no longer applies: do not go", kw: [/the answer.{0,30}is no|not (go|legal|fly|take)|wouldnt|would not|refuse|unairworthy|outside (the )?(envelope|limits)|test pilot|charts? (no longer|dont|do not)/], fkw: [/\bno\b|not|wouldnt|refuse|leave/], ask: "So do you take the extra 100 pounds?" }
  ],
  wrong: [
    { kw: /aft (cg|center of gravity).{0,40}(more stable|higher stall)/, say: "Aft CG is more stable or raises stall speed", fix: "It's the reverse. An aft CG lowers stall speed slightly and reduces stability; a forward CG raises stall speed and increases stability." }
  ] },

{ id: "ex-perf-03", area: "perf", exams: ["fr", "c172", "me"], ref: "PHAK Ch. 10; C172S POH Section 6; PA-44-180 POH Section 6",
  poh: true,
  q: "Work a weight and balance out loud for me, as far as the method goes. Three adults, bags, and full fuel in the 172S. What numbers do you need, how do you get the CG, and what are you checking it against?",
  model: "I start with the basic empty weight and moment from that airplane's own weight and balance record. For each item, front seats, rear seat, baggage and fuel, weight times arm gives a moment. Avgas weighs 6 pounds per gallon, so 53 usable gallons is 318 pounds. I add the weights for the total and add the moments, and the CG is total moment divided by total weight. Then I check three things: the ramp and takeoff weight against the 2,550-pound maximum, the takeoff CG against the envelope in Section 6, and the landing condition after the fuel burn, because both weight and CG move as fuel is used. Three adults, bags and full fuel will very likely be over gross in a 172S, so the usual fix is to leave fuel behind and plan a fuel stop. In the Seminole the method is the same against 3,800 pounds and a 200-pound baggage limit.",
  points: [
    { t: "Start from the basic empty weight and moment in that airplane's records", kw: [/empty weight/], ask: "Where does the calculation start, and where do you find that number?" },
    { t: "Weight x arm = moment for every item", kw: [/arm/, /moment/], ask: "How do you get a moment?" },
    { t: "CG = total moment divided by total weight", kw: [/total moment|moments?/, /divid|over|\/|by (the )?total weight/], ask: "Once you have the totals, how do you calculate the CG?" },
    { t: "Avgas is 6 lb per gallon (53 usable gal = 318 lb)", kw: [/\b6\b/, /pound|lb|gallon/], ask: "What does a gallon of avgas weigh?" },
    { t: "Check max gross (2,550 lb for the 172S) and the CG envelope", kw: [/2550|max(imum)? (gross|takeoff|weight)|envelope|limits/], ask: "What two limits do you compare the result against?" },
    { t: "Check the landing condition too: weight and CG shift as fuel burns", kw: [/landing|fuel burn|burn(ed|s)? off|zero fuel|as fuel/], ask: "You're inside the envelope for takeoff. Are you done?" }
  ],
  wrong: [
    { kw: /(divide|dividing) (the )?(total )?weight by (the )?(total )?moment/, say: "CG = weight divided by moment", fix: "CG = total moment divided by total weight." }
  ] },

{ id: "ex-perf-04", area: "perf", exams: ["fr", "c172", "me"], ref: "C172S POH Section 2; PA-44-180 POH Section 2; PHAK Ch. 5",
  poh: true,
  q: "You run into moderate-to-severe turbulence in cruise. What speed do you slow to, and why does that number change when the airplane is lighter? Give me the numbers for the airplane you fly.",
  model: "I slow to maneuvering speed, VA, or below. VA is the speed below which the airplane will stall before it exceeds its limit load factor when a single flight control is moved fully, so the stall protects the structure. VA goes down as weight goes down: a lighter airplane flies at a lower angle of attack for the same speed, so a gust or control input can add more load before the wing stalls, and it is accelerated more easily. In the 172S, VA is 105 knots at 2,550 pounds, 98 at 2,200 and 90 at 1,900. In the Seminole it is 135 at 3,800 and 112 at 2,700. VA is not a guarantee: it covers one full input in one axis, not rapid reversals or combined inputs, so in turbulence I hold attitude, accept altitude excursions, and stay at or below VA for my actual weight.",
  points: [
    { t: "Slow to maneuvering speed, VA, or below", kw: [/\bva\b|maneuvering speed/], ask: "Which V-speed do you slow to in turbulence?" },
    { t: "Below VA the airplane stalls before exceeding its limit load factor", kw: [/stall/, /load|structur|limit|damage|overstress/], ask: "What is the aerodynamic idea behind VA?" },
    { t: "VA decreases as weight decreases", kw: [/lighter|less weight|lower weight|weight (goes )?(down|decreases)|decreas|lower/, /weight|lighter/], ask: "You're 400 pounds under gross. Is your VA higher or lower than the placarded value?" },
    { t: "Numbers: 172S 105 / 98 / 90 KIAS (2,550 / 2,200 / 1,900 lb); Seminole 135 / 112 KIAS (3,800 / 2,700 lb)", kw: [/\b105\b|\b135\b|\b98\b|\b112\b|\b90\b/], ask: "What is VA at maximum gross weight in the airplane you're flying today?" },
    { t: "VA does not protect against rapid control reversals or combined inputs", kw: [/not (a guarantee|protect)|single|1 (full )?(input|control|axis)|reversal|combined|multiple (inputs|axes)/], ask: "Are you safe to do anything you like with the controls below VA?" }
  ],
  wrong: [
    { kw: /\bva\b.{0,40}(increases|goes up|higher).{0,30}(lighter|less weight|weight (decreases|goes down))/, say: "VA increases when you're lighter", fix: "VA decreases with weight: 105 KIAS at 2,550 lb down to 90 KIAS at 1,900 lb in the 172S." }
  ] },

{ id: "ex-perf-05", area: "perf", exams: ["fr", "c172", "me"], ref: "C172S POH Sections 2, 4; PA-44-180 POH; PHAK Ch. 11",
  poh: true,
  q: "Your destination has one runway, 18/36. The wind is 240 at 18 gusting 26. Work out the crosswind in your head, tell me how it compares with the airplane's number, and tell me what else changes your landing distance.",
  model: "Landing runway 18, the wind is 60 degrees off the nose. At 60 degrees the crosswind is about 0.87 of the wind, call it nearly all of it: roughly 16 knots steady and 22 or 23 in the gusts. The rules of thumb are 30 degrees is half, 45 degrees is about 0.7, and 60 degrees is about 0.9. The maximum demonstrated crosswind is 15 knots in the 172S and 17 in the Seminole. That is not a limitation, it is what a test pilot demonstrated, but it is above what I should accept after a layoff, so I'd find a runway better aligned with the wind. Landing distance grows with a tailwind most of all, also with higher weight, higher density altitude, extra approach speed, a downhill slope, and a wet or contaminated surface, and I carry half the gust factor on final.",
  points: [
    { t: "Crosswind component rule of thumb: 30 degrees = half, 45 = about 0.7, 60 = about 0.9 of the wind", kw: [/\b60\b|0\.87|0\.9|\b90 percent|half|0\.7|sine/], ask: "The wind is 60 degrees off the runway. What fraction of it is crosswind?" },
    { t: "About 16 kt steady, 22-23 kt in gusts for this wind", kw: [/\b1[5-7]\b|\b2[2-3]\b/], ask: "So what is the crosswind component here, steady and gust?" },
    { t: "Maximum demonstrated crosswind: 15 kt (172S), 17 kt (Seminole)", kw: [/\b15\b|\b17\b/, /demonstrated|cross ?wind|172|seminole/], ask: "What is the maximum demonstrated crosswind for your airplane?" },
    { t: "Demonstrated is not a limitation, but exceeding it now is poor judgment: use another runway or airport", kw: [/not a limit|isnt a limit|demonstrated|test pilot|another (runway|airport)|different (runway|airport)|divert|personal (limit|minimum)/], ask: "Is that number a limitation? Would you land here today?" },
    { t: "Landing distance increases with tailwind, weight, density altitude, excess speed, downslope, wet runway", kw: [/tailwind|wet|contaminat|slope|downhill|density altitude|excess speed|too fast|weight/], ask: "Name the factors that lengthen your landing distance." }
  ],
  wrong: [
    { kw: /(15|17) (knots? )?(is|are) (a|the) (limit|limitation|maximum allowed)/, say: "The demonstrated crosswind is a limitation", fix: "It is the highest crosswind demonstrated during certification, not an operating limitation. Your own limit after a layoff should be lower." }
  ] },

{ id: "ex-perf-06", area: "perf", exams: ["me"], ref: "AFH Ch. 13 (Performance and Limitations); PA-44-180 POH Section 5",
  poh: true,
  q: "Before every takeoff in the Seminole I want specific performance numbers from you, beyond 'will it get off the ground.' Which ones, and what does each tell you?",
  model: "Accelerate-stop distance: the runway needed to accelerate to rotation or liftoff speed, have an engine fail there, and bring the airplane to a stop. If that is more than the runway available, an abort near rotation ends in the overrun. Accelerate-go distance, where the manufacturer publishes it: the distance to continue after an engine failure at liftoff and reach 50 feet. The single-engine rate of climb at today's weight and density altitude, which in a light twin may be very small or negative. And the single-engine service ceiling, the density altitude at which the airplane can still climb at 50 feet per minute on one engine, compared with the terrain and the MEAs on my route. With those I brief the takeoff: engine failure below rotation speed, abort; airborne with the gear down and runway remaining, land; gear up and able to climb, continue at blue line.",
  points: [
    { t: "Accelerate-stop distance: accelerate to rotation, lose an engine, stop", kw: [/accelerate stop/], ask: "Which distance tells you whether you can abort at rotation and stay on the pavement?" },
    { t: "Accelerate-go distance: continue after the failure and reach 50 ft (if published)", kw: [/accelerate go|continue.{0,40}50/], ask: "What is the distance called for continuing the takeoff on one engine to 50 feet?" },
    { t: "Single-engine rate of climb at today's weight and density altitude (may be negative)", kw: [/(1|single) engine (rate of )?climb|climb (rate |performance )?on (1|a single) engine|negative/], ask: "What climb number do you look up for the engine-out case, and can it be negative?" },
    { t: "Single-engine service ceiling: 50 fpm on one engine, compared with terrain and MEAs", kw: [/service ceiling/], ask: "What is the single-engine service ceiling, and what do you compare it with?" },
    { t: "A takeoff briefing with decision points: abort, land on remaining runway, or continue at blue line", kw: [/brief|abort|reject|decision|continue|land (straight ahead|on the remaining)/], ask: "How do you turn those numbers into a plan before you push the throttles up?" }
  ],
  wrong: [
    { kw: /(guaranteed|required|certified|must) (to )?(be able to )?climb on (1|a single) engine/, say: "A twin is guaranteed to climb on one engine", fix: "Light twins of 6,000 lb or less with VSO of 61 knots or less only have to have their single-engine climb determined. It can be negative." }
  ] },

{ id: "ex-perf-07", area: "perf", exams: ["fr", "c172"], ref: "AFH Ch. 5; PHAK Ch. 5; AC 61-98E",
  q: "Stall and spin awareness is on every flight review. Tell me what actually makes a wing stall, how bank angle changes your stall speed, where the classic stall-spin accident happens, and how you recover.",
  model: "A wing stalls when it exceeds its critical angle of attack. That can happen at any airspeed, any attitude and any power setting. Stall speed rises with load factor, by the square root of the load factor: in a level 60-degree bank the load is 2 g and the stall speed is about 41 percent higher. The classic accident is the base-to-final turn: the pilot overshoots the centerline, tightens the turn with rudder so the airplane is skidding, holds the bank with opposite aileron, and pulls. The inside wing stalls first and the airplane rolls into a spin too low to recover. Stall recovery starts with reducing the angle of attack, then rolling wings level, adding power as needed, and returning to the desired flight path. For a spin: power idle, ailerons neutral, full rudder opposite the rotation, elevator forward to break the stall, then recover from the dive.",
  points: [
    { t: "A stall happens when the critical angle of attack is exceeded, at any airspeed or attitude", kw: [/angle of attack|\baoa\b/], ask: "What one thing causes a stall?" },
    { t: "Load factor raises stall speed: 60 degrees of bank = 2 g = about 41% higher", kw: [/load factor|\b2 ?g|\b41\b|1\.4|square root/], ask: "In a level 60-degree bank, what is the load factor and what happens to stall speed?" },
    { t: "Classic stall-spin: a skidding, cross-controlled base-to-final turn", kw: [/base to final|skid|cross controlled|overshoot/], ask: "Where in the traffic pattern does the classic stall-spin happen, and what is the pilot doing with the rudder?" },
    { t: "Stall recovery: reduce angle of attack first, then wings level and power", kw: [/reduce (the )?(angle of attack|aoa)|lower (the )?nose|nose down|push|forward|unload|pitch down/], ask: "What is the very first action in any stall recovery?" },
    { t: "Spin recovery: power idle, ailerons neutral, rudder opposite the rotation, elevator forward", kw: [/opposite rudder|rudder opposite|\bpare\b/], ask: "Give me the spin recovery." }
  ],
  wrong: [
    { kw: /stalls? (at|below) (a |the )?(certain|fixed|specific|stall) speed(?!.{0,40}(not|any))/, say: "An airplane stalls at its stall speed", fix: "It stalls at the critical angle of attack. The published speed is only true at 1 g, a given weight and configuration." }
  ] },

/* ---------------- Systems: Cessna 172S ---------------- */
{ id: "ex-c172-01", area: "systems", exams: ["c172", "fr"], ref: "C172S POH Sections 1, 7, 8",
  poh: true,
  q: "Tell me about the engine and fuel system in the 172S. I want the engine, how fuel gets from the tanks to the cylinders, how much you have, and what you do on preflight because of how that system is built.",
  model: "It's a Lycoming IO-360-L2A: four cylinders, horizontally opposed, air cooled, fuel injected, 180 horsepower at 2,700 rpm, driving a fixed-pitch propeller. Fuel is 100LL, 56 gallons total and 53 usable, 28 in each wing tank with 26.5 usable. It flows by gravity from the wing tanks to the fuel selector, which has LEFT, RIGHT and BOTH positions, into a reservoir tank, through the electric auxiliary fuel pump and the fuel shutoff valve to the strainer, then the engine-driven pump, the fuel-air control unit, the fuel distribution manifold and the injector nozzles. Being injected, there is no carburetor and no carb heat; if the induction air filter is blocked an alternate air door opens automatically. On preflight I sump all 13 drain points, five under each wing and three under the fuselage, check the quantity visually, and check the oil, which holds 8 quarts.",
  points: [
    { t: "Lycoming IO-360-L2A, fuel injected, 180 hp at 2,700 rpm, fixed-pitch prop", kw: [/io ?360|lycoming/, /180|inject/], ask: "What engine is it, and how much power does it make?" },
    { t: "56 gal total, 53 usable (28 / 26.5 per tank), 100LL", kw: [/\b53\b|\b56\b/], ask: "How much fuel does it hold, total and usable?" },
    { t: "Gravity feed from the tanks through the selector (LEFT / RIGHT / BOTH) to a reservoir tank", kw: [/gravity|selector|both|reservoir/], ask: "How does fuel get from the wings to the fuel selector, and what positions does the selector have?" },
    { t: "Then aux electric pump, shutoff valve, strainer, engine-driven pump, fuel-air control unit, manifold, injectors", kw: [/aux(iliary)? (fuel )?pump|electric (fuel )?pump|engine driven|shut ?off|strainer|manifold|flow divider|injector|control unit/], ask: "Name the components between the reservoir tank and the cylinders." },
    { t: "No carburetor heat: alternate air door opens automatically if the filter is blocked", kw: [/alternate air|no carb|not carbureted|no carburetor/], ask: "What takes the place of carburetor heat in this airplane?" },
    { t: "13 fuel drains to sump on preflight", kw: [/\b13\b/], ask: "How many fuel sump drains do you check on preflight?" }
  ],
  wrong: [
    { kw: /carburet(or|ed)(?!.{0,30}(no|not|isnt|without))|apply carb heat/, say: "Carbureted, with carb heat", fix: "The 172S is fuel injected. There is no carburetor heat; the induction system has an automatic alternate air door." },
    { kw: /\b160\b (hp|horsepower)/, say: "160 hp", fix: "The 172S has the 180 hp IO-360-L2A. 160 hp is the 172R." }
  ] },

{ id: "ex-c172-02", area: "systems", exams: ["c172"], ref: "C172S POH Sections 2, 4",
  poh: true,
  q: "V-speeds for the 172S, from memory, with what each one means to you in the airplane. Start with the stall speeds and work up to redline.",
  model: "VSO, stall in the landing configuration, 40 knots indicated. VS1, stall clean, 48. Rotate at 55. VX, best angle, 62; VY, best rate, 74 at sea level. Best glide 68 at maximum weight. Normal approach 65 to 75 with flaps up and 60 to 70 with full flaps; short-field approach 61. VFE is 110 for the first 10 degrees of flap and 85 beyond that. VA is 105 at 2,550 pounds, 98 at 2,200 and 90 at 1,900. VNO, the top of the green arc, is 129, and VNE, the red line, is 163. Maximum demonstrated crosswind is 15 knots.",
  points: [
    { t: "Stall speeds: VSO 40, VS1 48 KIAS", kw: [/\b40\b/, /\b48\b/], ask: "What are VSO and VS1?" },
    { t: "VX 62, VY 74 KIAS", kw: [/\b62\b/, /\b74\b/], ask: "Best angle and best rate of climb?" },
    { t: "Best glide 68 KIAS", kw: [/\b68\b/], ask: "The engine quits. What speed do you pitch for?" },
    { t: "VFE 110 KIAS for 10 degrees of flap, 85 KIAS beyond", kw: [/\b110\b/, /\b85\b/], ask: "What are the two flap extension speeds?" },
    { t: "VNO 129, VNE 163 KIAS", kw: [/\b129\b/, /\b163\b/], ask: "Top of the green arc, and red line?" },
    { t: "VA 105 KIAS at 2,550 lb (98 at 2,200, 90 at 1,900)", kw: [/\b105\b/], ask: "Maneuvering speed at maximum gross weight?" }
  ],
  wrong: [
    { kw: /best glide.{0,20}\b65\b|\b65\b.{0,20}best glide/, say: "Best glide 65", fix: "Best glide in the 172S is 68 KIAS. 65 KIAS is the emergency-landing speed with flaps extended." }
  ] },

{ id: "ex-c172-03", area: "emerg", exams: ["c172", "fr"], ref: "C172S POH Section 3 (Engine Failures; Forced Landings)",
  poh: true,
  q: "Cruising at 4,500 AGL in the 172S, the engine loses power and stops producing thrust. Go. I want it in the order you'd do it.",
  model: "Fly the airplane first: pitch for 68 knots, best glide, and trim. Pick a landing site and turn toward it, considering wind. Then try a restart from memory: fuel shutoff valve on, pushed full in; fuel selector to BOTH; auxiliary fuel pump on; mixture rich; magnetos on BOTH, or START if the propeller has stopped. If it doesn't restart I commit to the forced landing: squawk 7700, Mayday on the frequency in use or 121.5, and brief the passengers, seats upright and belts tight. Approaching the field I slow to 70 knots with flaps up or 65 with flaps down and secure the engine: mixture idle cutoff, fuel shutoff valve off, magnetos off, flaps as required with full recommended, standby battery and master off once the landing is assured, and doors unlatched before touchdown. Touch down slightly tail low and brake heavily.",
  points: [
    { t: "First: pitch and trim for best glide, 68 KIAS", kw: [/\b68\b|best glide/], ask: "What is the very first thing you do, and what speed?" },
    { t: "Pick a landing site and turn toward it", kw: [/field|landing (site|spot|area)|place to land|where to land|airport|road/], ask: "Before you touch any switch, what decision do you make with the altitude you have?" },
    { t: "Restart flow: fuel shutoff valve ON, selector BOTH, aux pump ON, mixture RICH, magnetos BOTH (START if prop stopped)", kw: [/selector|shut ?off|both/, /pump|mixture|mag|ignition/], ask: "Give me the restart items." },
    { t: "Declare: 7700 and Mayday; brief passengers", kw: [/7700|mayday|declare|121\.5|emergency/], ask: "No restart. Who do you tell, and how?" },
    { t: "Secure before landing: mixture idle cutoff, fuel shutoff OFF, magnetos OFF, master OFF when landing assured, doors unlatched", kw: [/cut ?off|master|doors?|unlatch|mag(neto)?s off|secure/], ask: "On final for the field, what do you shut off, and what do you do with the doors?" }
  ],
  wrong: [
    { kw: /carb heat/, say: "Carb heat on", fix: "The 172S is fuel injected; there is no carb heat. The restart items are fuel shutoff valve, fuel selector, aux pump, mixture and magnetos." }
  ] },

{ id: "ex-c172-04", area: "emerg", exams: ["c172", "fr"], ref: "C172S POH Section 3 (Engine Failure Immediately After Takeoff); AFH Ch. 18",
  poh: true,
  q: "Now the one nobody likes. You're 400 feet AGL after takeoff in the 172S and the engine quits cold. What do you do in the first three seconds, and why don't you turn back?",
  model: "Push. I lower the nose immediately to hold flying speed: 70 knots with flaps up, 65 with flaps extended. Then I land essentially straight ahead, with only small turns to avoid obstacles. I don't turn back to the runway from 400 feet: the turn needs roughly a 180 plus a re-alignment, it costs far more altitude than I have, and a steep turn at low speed with a rising stall speed is how the stall-spin happens. If there's time: mixture idle cutoff, fuel shutoff valve off, magnetos off, flaps as required with full recommended, master off, and cabin door unlatched. And I brief this before every takeoff, including the altitude below which I will not consider turning.",
  points: [
    { t: "Immediately lower the nose and hold airspeed: 70 KIAS flaps up, 65 KIAS flaps down", kw: [/lower (the )?nose|push|pitch (down|for)|nose down|airspeed|\b70\b|\b65\b/], ask: "What does your right hand do in the first second?" },
    { t: "Land straight ahead, with only small turns to avoid obstacles", kw: [/straight ahead|ahead|small turns?|shallow turns?|slight turns?/], ask: "Where are you going to land?" },
    { t: "Do not turn back at low altitude: not enough altitude, and stall-spin risk", kw: [/not (turn|try)|dont turn|impossible turn|turn ?back|stall|spin|altitude/], ask: "The runway is right behind you. Why not turn around?" },
    { t: "If time permits: mixture cutoff, fuel shutoff OFF, magnetos OFF, flaps, master OFF, door unlatched", kw: [/mixture|fuel (shut ?off|off)|mag|master|flaps|door/], ask: "If you have a few seconds before touchdown, what do you secure?" },
    { t: "Brief the plan, with a decision altitude, before every takeoff", kw: [/brief|before (every|each|the) takeoff|decision altitude|\bplan/], ask: "When do you make this decision: at 400 feet, or earlier?" }
  ],
  wrong: [
    { kw: /(ill|i will|id|i would|try to|attempt to) (turn|make the 180)( back)?/, say: "Turn back to the runway", fix: "From 400 feet AGL the POH procedure is to land straight ahead. A turn-back needs far more altitude and invites a low-altitude stall-spin." }
  ] },

{ id: "ex-c172-05", area: "systems", exams: ["c172", "ipc"], ref: "C172S (NAV III) POH Sections 3, 7",
  poh: true,
  q: "Electrical system in the G1000 172S. Describe it, then: you're in cloud at 6,000 feet and the LOW VOLTS annunciator comes on with the main battery ammeter showing a discharge. What do you do, and how much time do you have?",
  model: "It's a 28-volt DC system with a 60-amp engine-driven alternator and a 24-volt main battery, plus a separate standby battery for the essential bus. LOW VOLTS with a discharge means the alternator has stopped charging. The checklist is: master switch ALT side off, check the ALT FIELD circuit breaker in, alternator side back on, and see if LOW VOLTS goes out with the bus back to at least 27.5 volts and the battery charging. If it stays on, I turn the alternator side off and shed load: avionics bus 1, pitot heat if I'm not in icing conditions, beacon, landing, taxi, nav and strobe lights, the 12-volt cabin power, and bus 2 once COM1 and NAV1 are set, though bus 2 stays on in cloud. I tell ATC right away while I have radios and ask for vectors to the nearest suitable approach or to VMC, and land as soon as practical. When the main battery is depleted the standby battery powers the essential bus for at least 30 minutes, and it does not run the transponder. The flaps are electric, so I plan for a no-flap landing.",
  points: [
    { t: "28 V system, 60 A alternator, 24 V main battery, plus a standby battery", kw: [/\b28\b|\b60\b|\b24\b/, /volt|amp|alternator|battery/], ask: "What voltage is the system, and what size is the alternator?" },
    { t: "LOW VOLTS with a discharge = alternator failure; you are on battery", kw: [/alternator (has )?(fail|quit|off ?line|stopped|not charging)|on (the )?battery|battery (power|only)/], ask: "What do the annunciator and the ammeter tell you has failed?" },
    { t: "Reset attempt: ALT switch off, check ALT FIELD breaker, ALT back on", kw: [/reset|cycle|alt field|breaker|off (and|then) (back )?on/], ask: "What does the checklist have you try once, before you accept the failure?" },
    { t: "Shed electrical load and land as soon as practical", kw: [/shed|reduce (the )?(electrical )?load|load shed|turn off|non ?essential/], ask: "The alternator won't come back. How do you make the battery last?" },
    { t: "Tell ATC early; head for VMC or the nearest suitable approach", kw: [/atc|controller|declare|approach|vmc|vectors/], ask: "You still have radios for now. What do you do with them?" },
    { t: "Standby battery: essential bus for at least 30 minutes (no transponder); plan a no-flap landing", kw: [/standby battery|\b30\b|essential bus|no flaps?|flaps (are|is) electric|without flaps/], ask: "After the main battery is flat, what keeps the PFD alive and for how long? And what about flaps?" }
  ],
  wrong: [
    { kw: /\b14 ?v(olt)?\b|\b12 ?v(olt)? battery/, say: "14-volt system, 12-volt battery", fix: "The 172S is a 28-volt system with a 24-volt battery and a 60-amp alternator." }
  ] },

{ id: "ex-c172-06", area: "systems", exams: ["c172", "ipc"], ref: "C172S (NAV III) POH Section 3; PHAK Ch. 8",
  poh: true,
  q: "Still in the G1000 172S, in IMC. First a red X appears over the attitude display and the HSI. Later, on a different day, red Xs appear over the airspeed, altitude and vertical speed tapes. Tell me which box has failed in each case, what you still have, and how you get on the ground.",
  model: "A red X over attitude and heading means the AHRS, the attitude and heading reference system, has failed or lost its inputs. Red Xs over airspeed, altitude and vertical speed mean the air data computer, the ADC, which takes pitot, static and outside air temperature. In both cases the POH has me check the ADC/AHRS circuit breakers and reset once only. Then I fly on the standby instruments: the standby attitude indicator, which in the Nav III airplane is vacuum-driven, the standby airspeed indicator, the standby altimeter with the correct setting, and the magnetic compass for heading. If the PFD screen itself fails, the remaining display goes to reversionary mode, automatically or with the red DISPLAY BACKUP button, and shows the flight instruments together with the engine indications. I tell ATC what I've lost, since loss of that equipment is a required report, ask for vectors and the simplest approach to good weather, and fly it partial panel with a slower scan and small corrections.",
  points: [
    { t: "Red X on attitude and heading = AHRS failure", kw: [/ahrs|attitude (and )?heading reference/], ask: "Which unit feeds the attitude indicator and the HSI heading?" },
    { t: "Red X on airspeed, altitude and vertical speed = air data computer (ADC) failure", kw: [/\badc\b|air data/], ask: "Which unit feeds airspeed, altitude and vertical speed?" },
    { t: "Check the breakers, reset once, then use the standby attitude, airspeed, altimeter and magnetic compass", kw: [/standby|back ?up (instruments|attitude|airspeed|altimeter)|compass/], ask: "What do you fly with after the red X appears?" },
    { t: "A failed display: reversionary mode (red DISPLAY BACKUP button)", kw: [/reversion|display backup|backup mode|red button/], ask: "If the PFD screen itself goes dark, how do you get your instruments back?" },
    { t: "Report the failure to ATC and ask for help: vectors, simplest approach, better weather", kw: [/atc|controller|report|declare|vectors|advise/], ask: "Who needs to know about the failure, and what do you ask them for?" }
  ],
  wrong: [
    { kw: /vacuum (pump|system) (failure|failed|has failed)(?!.{0,40}standby)/, say: "It's a vacuum failure", fix: "The G1000 PFD's attitude and heading come from the solid-state AHRS, so a red X there is an AHRS failure. The vacuum system in the Nav III 172S drives only the standby attitude indicator." }
  ] },

/* ---------------- Systems: Piper PA-44-180 ---------------- */
{ id: "ex-pa44-01", area: "systems", exams: ["me"], ref: "PA-44-180 POH Sections 2, 3, 4",
  poh: true,
  q: "Seminole V-speeds. Give them to me from memory, starting with the two that are painted as radial lines on the airspeed indicator, and tell me what each one means.",
  model: "The red radial line is VMC, 56 knots: the minimum control speed with the critical engine inoperative. The blue radial line is VYSE, 88: best rate of climb on one engine. VXSE, best single-engine angle, is 82, and VSSE, the safe speed for intentionally failing an engine, is also 82. Both-engine VX is 82 and VY is 88. Rotation is 75. Stall speeds are 55 in the landing configuration and 57 clean. VFE is 111. Gear: VLO for retraction is 109, VLO for extension is 140 and VLE is 140; emergency gear extension is at 100 or less. VA is 135 at 3,800 pounds and 112 at 2,700. VNO is 169 and VNE is 202. Maximum demonstrated crosswind is 17 knots.",
  points: [
    { t: "VMC 56 KIAS: red radial line", kw: [/\b56\b/], ask: "What is the red radial line, and what speed is it?" },
    { t: "VYSE 88 KIAS: blue line", kw: [/\b88\b/], ask: "What is blue line?" },
    { t: "VSSE 82 and VXSE 82 KIAS", kw: [/\b82\b/], ask: "What are VSSE and VXSE?" },
    { t: "Rotation 75 KIAS; stall 55 (landing configuration) and 57 (clean)", kw: [/\b75\b|\b55\b|\b57\b/], ask: "Rotation speed, and the two stall speeds?" },
    { t: "Gear speeds: retract at or below 109, extend at or below 140, VLE 140 KIAS", kw: [/\b109\b/, /\b140\b/], ask: "What are the landing gear speeds, up and down?" },
    { t: "VFE 111, VA 135 at gross, VNO 169, VNE 202 KIAS", kw: [/\b111\b|\b135\b|\b169\b|\b202\b/], ask: "Flap speed, maneuvering speed at gross, and red line?" }
  ],
  wrong: [
    { kw: /(blue ?line|vyse).{0,20}\b(85|90|92)\b/, say: "Wrong blue line", fix: "VYSE in the PA-44-180 is 88 KIAS." }
  ] },

{ id: "ex-pa44-02", area: "systems", exams: ["me"], ref: "PA-44-180 POH Sections 3, 7; AFH Ch. 13 (Propellers)",
  poh: true,
  q: "Describe the Seminole's engines and propellers. In particular: what moves the blades toward low pitch, what moves them toward feather, and what happens to the prop if the engine loses oil pressure?",
  model: "Two Lycoming O-360 engines, four cylinders, carbureted, normally aspirated, 180 horsepower at 2,700 rpm each. The right engine is an LO-360 that turns the opposite way, so the propellers are counter-rotating and the airplane has no critical engine. The props are Hartzell two-blade, constant-speed and full-feathering. Governor oil pressure drives the blades toward low pitch, high rpm. A nitrogen charge and a spring drive them toward high pitch and feather. So this is the reverse of a single: if oil pressure is lost, the propeller goes toward feather on its own. To keep the props from feathering every time the engine is shut down on the ground, centrifugal lock pins engage as rpm decays below about 950, which means that in flight I have to feather before the rpm drops below 950 or the blades will be stuck in low pitch and windmill. Feathering takes about six seconds.",
  points: [
    { t: "Two Lycoming O-360 (right is LO-360), carbureted, 180 hp at 2,700 rpm each", kw: [/o ?360|lycoming|carburet/, /180|carburet/], ask: "What engines does it have, and are they injected or carbureted?" },
    { t: "Counter-rotating propellers: no critical engine", kw: [/counter ?rotat|no critical engine|opposite direction/], ask: "What is special about the right engine, and what does that do for you?" },
    { t: "Constant-speed, full-feathering: oil pressure drives blades to low pitch / high rpm", kw: [/oil pressure/, /low pitch|high rpm|unfeather|fine/], ask: "Which way does governor oil pressure move the blades?" },
    { t: "A nitrogen charge and a spring drive the blades to high pitch / feather", kw: [/nitrogen|spring/], ask: "What pushes the blades toward feather?" },
    { t: "Loss of oil pressure sends the prop toward feather", kw: [/loss of oil|lose oil|lost oil|oil pressure (is )?lost|no oil pressure|without oil/, /feather/], ask: "The engine dumps its oil. What does the propeller do?" },
    { t: "Lock pins engage below about 950 rpm: feather before rpm drops below that", kw: [/\b950\b|lock ?pins?|stop pins?|anti ?feather/], ask: "Why doesn't the prop feather at every shutdown, and what does that mean for you in flight?" }
  ],
  wrong: [
    { kw: /(left|right) engine is (the )?critical/, say: "The left engine is critical", fix: "The Seminole's propellers are counter-rotating, so there is no critical engine." },
    { kw: /fuel injected(?!.{0,30}(not|isnt|no))/, say: "Fuel injected", fix: "The PA-44-180's O-360-A1H6 engines are carbureted, so carburetor ice and carb heat apply." }
  ] },

{ id: "ex-pa44-03", area: "systems", exams: ["me"], ref: "PA-44-180 POH Sections 3, 7",
  poh: true,
  q: "Landing gear on the Seminole. How does it work, what holds it up, what keeps you from landing gear-up, and what do you do when you select gear down on downwind and get only two green lights?",
  model: "The gear is hydraulically actuated by an electrically driven, reversible hydraulic pump. It is held up by hydraulic pressure alone, there are no uplocks, and it is held down by springs and mechanical downlocks, shown by three green lights. A squat switch on the left main keeps the pump from retracting the gear on the ground. The warning horn sounds if the gear is not down and locked when the manifold pressure on either engine falls below about 14 inches, or when the flaps are extended beyond the first notch, to 25 or 40 degrees. With two greens I leave the pattern and troubleshoot: check the nav light switch, because the gear lights dim with it on, swap bulbs, check the breakers and recycle. If it still isn't down I use the emergency extension: slow to 100 knots or less, gear selector down, pull the red emergency extension knob, which releases the hydraulic pressure and lets the gear free-fall, and check three green. I'd then have the tower look at it and land.",
  points: [
    { t: "Hydraulic gear powered by an electrically driven reversible pump", kw: [/hydraulic/, /electric|pump/], ask: "What powers the gear up and down?" },
    { t: "Held up by hydraulic pressure only (no uplocks); held down by springs and downlocks", kw: [/held up|hold(s)? (it|the gear|them) up|no up ?locks|hydraulic pressure/, /pressure|up ?lock/], ask: "What physically holds the gear in the wells?" },
    { t: "Squat switch on the left main prevents retraction on the ground", kw: [/squat|weight on wheels|safety switch/], ask: "What stops the gear from retracting if you move the handle on the ramp?" },
    { t: "Warning horn: gear not down with manifold pressure below about 14 in. on either engine, or flaps at 25 or 40 degrees", kw: [/horn|warning/, /throttle|manifold|\b14\b|flaps/], ask: "When does the gear warning horn sound?" },
    { t: "Emergency extension: 100 KIAS or less, selector down, pull the red knob to release pressure, gear free-falls", kw: [/free ?fall|emergency (gear )?extension|red knob|release (the )?(hydraulic )?pressure/], ask: "The pump has failed. How do you get the gear down?" },
    { t: "Emergency extension maximum speed 100 KIAS", kw: [/\b100\b/], ask: "What is the maximum speed for the emergency extension?" }
  ],
  wrong: [
    { kw: /(hand|manual) (crank|pump)|crank (it|the gear) down/, say: "Crank or pump it down by hand", fix: "There is no crank or hand pump. Pulling the emergency extension knob releases hydraulic pressure and the gear free-falls, at 100 KIAS or less." }
  ] },

{ id: "ex-pa44-04", area: "systems", exams: ["me"], ref: "PA-44-180 POH Sections 2, 7; AFH Ch. 13 (Fuel Crossfeed)",
  poh: true,
  q: "Fuel system in the Seminole. How much, where is it, what pumps does it have, and when and how do you use crossfeed?",
  model: "110 gallons total, 108 usable, in two 55-gallon tanks, one in each engine nacelle, 100LL. Each engine has an engine-driven pump and an electric pump; the electric pumps are on for start, takeoff, landing and when changing the fuel selectors. Each engine has its own selector with ON, OFF and X-FEED. Normally each engine feeds from its own tank. In crossfeed an engine draws from the opposite tank. It is for single-engine operation, to use the fuel on the dead engine's side and keep the airplane balanced and extend range. It is used in level flight only, never for takeoff or landing, and fuel cannot be transferred from one tank to the other. I also remember that the combustion heater burns about half a gallon an hour from the left side.",
  points: [
    { t: "110 gal total, 108 usable, two 55-gal nacelle tanks", kw: [/\b108\b|\b110\b/], ask: "How much fuel, total and usable?" },
    { t: "Each engine: engine-driven pump plus an electric pump (start, takeoff, landing, selector changes)", kw: [/electric (fuel )?pumps?|boost pumps?|engine driven/], ask: "What fuel pumps are there, and when are the electric ones on?" },
    { t: "Selectors: ON / OFF / X-FEED; normally each engine feeds from its own tank", kw: [/selector|own tank|x ?feed|cross ?feed/, /on\b|off\b|own|each/], ask: "What positions does each fuel selector have?" },
    { t: "Crossfeed: operating engine draws from the opposite tank, for single-engine flight", kw: [/cross ?feed|x ?feed/, /opposite|other (tank|side)|dead engine|(1|single) engine|inoperative/], ask: "What does crossfeed do, and in what situation would you use it?" },
    { t: "Level flight only; not for takeoff or landing; cannot transfer fuel between tanks", kw: [/level flight|not (for|during) (takeoff|landing)|never (for|during)|cruise only|cannot transfer|cant transfer|no transfer/], ask: "What are the restrictions on using crossfeed?" }
  ],
  wrong: [
    { kw: /transfer(s|ring)? fuel (from|between|to) (one|1|the other|tank)(?!.{0,20}(not|cannot|cant|no))/, say: "Crossfeed transfers fuel between tanks", fix: "It does not move fuel tank to tank. It lets an engine draw from the opposite tank." }
  ] },

{ id: "ex-pa44-05", area: "systems", exams: ["me"], ref: "PA-44-180 POH Section 7; AFH Ch. 13 (Combustion Heater)",
  poh: true,
  q: "It's winter, and the Seminole doesn't use engine exhaust for cabin heat. What does it use, what does that cost you, and what are the gotchas?",
  model: "It has a Janitrol combustion heater in the nose: a small furnace that burns avgas. It draws from the left side of the fuel system and burns about half a gallon per hour, which I include in my fuel planning. It is thermostatically controlled and has an overheat switch that shuts it down and lights a warning; that switch can't be reset in flight, it has to be inspected and reset on the ground. To avoid tripping it, the heater needs to be cooled after use: keep air flowing through it for a short time before shutting off the fan, at least 15 seconds in flight or about 2 minutes on the ground. And as with any heater, if I get a headache or feel drowsy with it on I suspect carbon monoxide: heater off, fresh air vents open, land.",
  points: [
    { t: "Combustion heater (Janitrol) in the nose that burns avgas", kw: [/combustion|janitrol|burns (fuel|gas|avgas)|gasoline/], ask: "What kind of cabin heater does the Seminole have?" },
    { t: "Burns about half a gallon per hour, from the left side: include it in fuel planning", kw: [/half (a )?gallon|0\.5|left/], ask: "How much fuel does it use, and from which side?" },
    { t: "Overheat switch shuts it down; it cannot be reset in flight", kw: [/overheat|over ?temp|thermal switch/, /reset|ground|shut|trip|inspect|light|annunciat/], ask: "What protects it from overheating, and can you reset that in the air?" },
    { t: "Cool it down after use with airflow (about 15 s in flight, 2 min on the ground)", kw: [/cool|fan|airflow|air flow|ventilat|15 seconds|2 minutes/], ask: "What should you do before you shut the heater system down completely?" },
    { t: "Carbon monoxide symptoms: heater off, vents open, land", kw: [/carbon monoxide|\bco\b|headache|drows/], ask: "You get a headache with the heater running. What do you suspect and do?" }
  ],
  wrong: [
    { kw: /(exhaust|muffler) (shroud|heat|manifold)(?!.{0,30}(not|doesnt|no|instead))/, say: "Heat comes from an exhaust shroud", fix: "That's how the 172 does it. The Seminole uses a fuel-burning combustion heater in the nose." }
  ] },

{ id: "ex-pa44-06", area: "systems", exams: ["me"], ref: "PA-44-180 POH Section 2",
  poh: true,
  q: "Limitations. Give me the Seminole's weights, its approved kinds of operation, and the other limits you should know cold.",
  model: "Maximum takeoff weight and maximum landing weight are both 3,800 pounds, and maximum ramp weight is 3,816. Maximum baggage is 200 pounds. It is approved for day and night, VFR and IFR, in non-icing conditions, so no flight into known icing. Limit load factor is plus 3.8 g with flaps up and plus 2.0 with flaps down. No aerobatic maneuvers, and spins are prohibited. Maximum demonstrated crosswind is 17 knots. Fuel is 100LL, 108 gallons usable. The red line VMC is 56, the engines are limited to 2,700 rpm, and of course the airspeed limits: VNE 202, VNO 169, VFE 111, VLE 140.",
  points: [
    { t: "Max takeoff and landing weight 3,800 lb; max ramp 3,816 lb", kw: [/3800/], ask: "Maximum takeoff weight? Is the landing weight any different?" },
    { t: "Max ramp weight 3,816 lb", kw: [/3816/], ask: "What is the maximum ramp weight?" },
    { t: "Approved day/night VFR and IFR in non-icing conditions", kw: [/non ?icing|no (known )?icing|not (approved|certified) for (known )?icing|icing/], ask: "What kinds of operation is it approved for, and what is excluded?" },
    { t: "Spins and aerobatics prohibited; +3.8 g flaps up", kw: [/spin|aerobatic|acrobatic|3\.8/], ask: "What maneuvers are prohibited, and what's the limit load factor?" },
    { t: "Max baggage 200 lb; max demonstrated crosswind 17 kt", kw: [/\b200\b|\b17\b/], ask: "Baggage limit, and demonstrated crosswind?" }
  ],
  wrong: [] },
/* ---------------- Multi-engine aerodynamics ---------------- */
{ id: "ex-mea-01", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (VMC); 14 CFR 23.149 (historical basis); PA-44-180 POH Section 2",
  poh: true,
  q: "Red line on the Seminole's airspeed indicator is 56 knots. Define VMC for me, and then tell me the conditions under which the manufacturer determined that number.",
  model: "VMC is the minimum speed at which directional control can be maintained after the critical engine suddenly becomes inoperative. It is about directional control only; it says nothing about being able to climb. It is 56 knots in the Seminole, marked by the red radial line. It was determined with maximum available takeoff power on the operating engine; the propeller of the inoperative engine windmilling in the takeoff position; the most unfavorable weight and the most unfavorable center of gravity, which is aft; landing gear retracted; flaps and cowl flaps in the takeoff position; the airplane trimmed for takeoff; out of ground effect; and a bank of not more than 5 degrees toward the operating engine. Change any of those and the real VMC is different from the red line.",
  points: [
    { t: "Definition: minimum speed for directional control with the critical engine suddenly inoperative (control only, not climb)", kw: [/directional control|control (can|could) be maintained|maintain (directional )?control|minimum control/], ask: "In one sentence, what does VMC guarantee you, and what doesn't it guarantee?" },
    { t: "Maximum takeoff power on the operating engine", kw: [/(max(imum)?|full|takeoff) (available )?(takeoff )?power/], ask: "What power setting is on the good engine when VMC is determined?" },
    { t: "Inoperative engine's propeller windmilling (not feathered)", kw: [/windmill/], ask: "What is the dead engine's propeller doing?" },
    { t: "Most unfavorable (aft) CG and most unfavorable weight", kw: [/aft|rear|unfavorable/, /cg|center of gravity|weight/], ask: "Where is the CG for the test?" },
    { t: "Gear up, flaps in the takeoff position, out of ground effect", kw: [/gear (is |are )?(up|retracted)|flaps|ground effect/], ask: "What configuration is the airplane in: gear, flaps, ground effect?" },
    { t: "Up to 5 degrees of bank toward the operating engine", kw: [/\b5\b/, /bank|degree/], ask: "How much bank is allowed, and in which direction?" }
  ],
  wrong: [
    { kw: /(climb|maintain altitude) (at|above) vmc|vmc.{0,40}(guarantee|ensure)s? (a )?climb/, say: "Above VMC the airplane will climb", fix: "VMC addresses directional control only. Climb on one engine depends on VYSE, weight and density altitude, and may not be available at all." },
    { kw: /forward (cg|center of gravity).{0,40}(raises|increases|higher|worst|unfavorable)/, say: "Forward CG is the unfavorable one", fix: "Aft CG is unfavorable for VMC: it shortens the rudder's arm, so the rudder has less authority." }
  ] },

{ id: "ex-mea-02", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (VMC; VMC Demonstration)",
  q: "That 56 is one number for one set of conditions. On a hot day at a high-elevation airport, light, with wings held level instead of banked, is your actual VMC higher or lower than red line? Go factor by factor, and tell me where the real trap is.",
  model: "Density altitude: these engines are normally aspirated, so they make less power as density altitude goes up, the asymmetric thrust is less, and VMC goes down. Bank: VMC is very sensitive to it. Holding the wings level instead of banking toward the good engine raises VMC a lot, by 3 knots or more per degree, so wings-level VMC can be far above red line. Weight: a lighter airplane has a higher VMC. CG: aft raises it. Windmilling propeller raises it, feathering lowers it. Gear down lowers it a little because it adds directional stability. The trap is that VMC falls with altitude while the indicated stall speed stays the same, so up high VMC can be at or below stall speed. Then the airplane stalls with full asymmetric power before I run out of rudder, and that is how a twin enters a spin.",
  points: [
    { t: "Higher density altitude lowers VMC (normally aspirated engines make less power)", kw: [/altitude|hot|less power/, /lower|decreas|reduc|goes down|less/], ask: "What does a higher density altitude do to VMC in a normally aspirated twin, and why?" },
    { t: "Wings level instead of banked toward the good engine raises VMC sharply (3+ kt per degree)", kw: [/bank|wings level/, /rais|increas|higher|goes up|\b3\b/], ask: "You hold wings level instead of banking into the good engine. What happens to VMC?" },
    { t: "Lighter weight and aft CG raise VMC", kw: [/\blight|weight|aft|cg/, /rais|increas|higher|goes up/], ask: "What do a light weight and an aft CG each do to VMC?" },
    { t: "Windmilling prop raises VMC; feathering lowers it", kw: [/windmill|feather/], ask: "How does the state of the dead engine's propeller change VMC?" },
    { t: "Trap: VMC decreases with altitude but stall speed does not, so the airplane can stall before losing directional control: spin", kw: [/stall/, /spin|before|converge|same|meet|equal|below|at or/], ask: "As VMC comes down with altitude, what other speed does it approach, and why is that dangerous?" }
  ],
  wrong: [
    { kw: /(heav|more weight).{0,30}(raises|increases|higher) vmc|vmc.{0,30}(higher|increases) (when|with|as).{0,15}(heav|more weight)/, say: "Heavier raises VMC", fix: "A heavier airplane has a lower VMC; the horizontal component of lift in the bank helps the rudder. Light weight raises VMC." }
  ] },

{ id: "ex-mea-03", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (Critical Engine); PA-44-180 POH Section 1",
  q: "What is a critical engine, what makes one engine critical on a conventional twin, and which is the critical engine on the Seminole?",
  model: "The critical engine is the one whose failure most adversely affects the performance and handling of the airplane. On a conventional twin both propellers turn clockwise as seen from the cockpit, and the left engine is critical. The usual memory aid is PAST. P-factor: at high angle of attack the descending blade produces more thrust, and the right engine's descending blade is farther from the centerline, so the right engine has the longer arm and losing the left one leaves the worst yaw. Accelerated slipstream: the same offset puts the right engine's lift farther outboard, giving more roll. Spiraling slipstream: the left engine's slipstream strikes the vertical tail and helps, the right engine's does not. Torque: the reaction to the clockwise propellers rolls the airplane left, toward a dead left engine. The Seminole's right engine turns counterclockwise, so the propellers are counter-rotating, each descending blade is inboard, and there is no critical engine: losing either one is equally bad.",
  points: [
    { t: "Critical engine: the one whose failure most adversely affects control and performance", kw: [/most (adverse|advers|negativ|detriment)|worst|most (unfavorabl|severe)|adversely/], ask: "Define 'critical engine.'" },
    { t: "On a conventional twin with clockwise props, the left engine is critical", kw: [/left/], ask: "On a twin with both props turning clockwise, which engine is critical?" },
    { t: "P-factor: descending blade makes more thrust; the right engine's thrust line has the longer arm", kw: [/p factor|descending blade|asymmetric (thrust|loading|blade)/], ask: "Explain the P-factor part of that." },
    { t: "Also accelerated slipstream, spiraling slipstream and torque (PAST)", kw: [/slipstream|torque|\bpast\b/], ask: "P-factor is one of four. Name the others." },
    { t: "Seminole: counter-rotating propellers, so no critical engine", kw: [/counter ?rotat|no critical|neither|opposite direction|doesnt have (a|one)|does not have (a|one)/], ask: "Which engine is critical on the Seminole?" }
  ],
  wrong: [
    { kw: /seminole.{0,40}(left|right) engine is (the )?critical|critical engine (on|in) the seminole is the (left|right)/, say: "The Seminole's left engine is critical", fix: "With counter-rotating propellers the PA-44 has no critical engine." }
  ] },

{ id: "ex-mea-04", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (Performance and Limitations; OEI climb)",
  q: "Lose one of two engines and you've lost half your power. So why do we say you lose far more than half your performance? And what does the FAA guarantee about a Seminole's ability to climb on one engine?",
  model: "Climb comes from excess power, the power available beyond what level flight requires. Losing one engine takes away 50 percent of the total power, but level flight still needs about the same amount, and the dead engine's windmilling propeller plus the rudder and bank needed to stay straight add drag. So almost all of the excess is gone: climb performance drops by 80 to 90 percent. As for a guarantee, there is none. For a multiengine airplane of 6,000 pounds or less with a VSO of 61 knots or less, the certification rules only require that the single-engine rate of climb be determined; it may be negative. The single-engine service ceiling is the density altitude where the airplane can still climb 50 feet per minute on one engine, and the absolute ceiling is where climb is zero. Above them, blue line gives me the slowest descent, a driftdown, not a climb.",
  points: [
    { t: "Climb depends on excess power (power available minus power required)", kw: [/excess (power|thrust)|power (available|required)|surplus/], ask: "What does rate of climb actually depend on?" },
    { t: "Losing 50% of power costs 80 to 90% of climb performance", kw: [/\b80\b|\b90\b/], ask: "Roughly what percentage of climb performance is lost with one engine out?" },
    { t: "Added drag: windmilling prop, rudder deflection, sideslip", kw: [/drag|windmill/], ask: "Besides the lost power, what else is hurting you after the failure?" },
    { t: "No certification requirement for a positive single-engine climb (6,000 lb or less, VSO 61 kt or less)", kw: [/no (requirement|guarantee)|not (required|guaranteed)|only (be )?determined|negative|doesnt (have|need) to|does not (have|need) to|none/], ask: "Is the Seminole required to be able to climb on one engine?" },
    { t: "Single-engine service ceiling = 50 fpm on one engine; absolute ceiling = zero climb", kw: [/\b50\b|service ceiling|absolute ceiling/], ask: "Define single-engine service ceiling." }
  ],
  wrong: [
    { kw: /(lose|loses|lost|losing) (half|50 percent) (of )?(the |your )?(climb|performance)/, say: "You lose half the performance", fix: "You lose half the power but 80 to 90 percent of the climb, because climb comes from excess power." }
  ] },

{ id: "ex-mea-05", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (Engine Inoperative Flight Principles)",
  q: "After an engine failure you'll hear 'raise the dead, ball half out.' Explain what zero sideslip is, why wings level with the ball centered is wrong, and how much bank you actually want and when.",
  model: "With one engine out, the thrust is off-center and I'm holding rudder against it. If I keep the wings level and the ball centered, the airplane is actually sideslipping toward the dead engine: the fuselage is going through the air sideways, which adds a lot of drag, takes away climb, and uses up rudder authority, raising VMC. Banking toward the operating engine lets a horizontal component of lift balance the rudder's side force. Zero sideslip is the combination of bank and rudder at which the airplane flies straight through the relative wind, and that gives the best single-engine climb. Right after the failure I use about 5 degrees of bank toward the good engine for directional control. Once the airplane is under control and cleaned up, I reduce to roughly 2 degrees of bank with the ball displaced about a third to a half toward the operating engine for best climb at blue line. Zero sideslip is about climb performance, not about getting the lowest VMC.",
  points: [
    { t: "Wings level with the ball centered = a sideslip toward the dead engine: more drag, less climb, higher VMC", kw: [/side ?slip/, /drag|climb|toward the (dead|inop)|vmc/], ask: "What is wrong with wings level and ball centered on one engine?" },
    { t: "Bank toward the operating engine: horizontal lift offsets the rudder side force", kw: [/bank (in)?to(ward)? the (good|operating|operative|live)|raise the dead|toward the (good|operating|operative|live) engine|into the (good|operating|operative|live) engine/], ask: "Which way do you bank, and what does the bank do for you?" },
    { t: "Zero sideslip: fuselage aligned with the relative wind, giving best single-engine climb", kw: [/0 side ?slip|zero side ?slip|aligned with the relative wind|straight through the (air|relative wind)/], ask: "What does 'zero sideslip' mean, and what does it buy you?" },
    { t: "About 5 degrees of bank initially for control, then about 2 degrees for best climb", kw: [/\b5\b/, /\b2\b|2 to 3|couple/], ask: "How many degrees of bank right after the failure, and how many once you're established in the climb?" },
    { t: "Ball about a third to a half out, toward the operating engine", kw: [/ball/, /half|third|toward|split|out|displaced|deflect/], ask: "Where should the ball be in a zero-sideslip climb?" }
  ],
  wrong: [
    { kw: /ball (is |stays |should be |must be )?centered(?!.{0,40}(wrong|not|slip|isnt|incorrect))|keep the ball (in the )?(center|middle)/, say: "Keep the ball centered", fix: "On one engine a centered ball means the airplane is sideslipping. For zero sideslip the ball sits a third to a half out toward the operating engine." },
    { kw: /(zero|0) side ?slip (gives|is for|means|provides|results in|is) (the )?(lowest|minimum|best) vmc/, say: "Zero sideslip gives the lowest VMC", fix: "Zero sideslip gives the best single-engine climb. VMC keeps decreasing with more bank; that is a control benefit, at a cost in climb." }
  ] },

{ id: "ex-mea-06", area: "meaero", exams: ["me"], ref: "AFH Ch. 13 (VMC Demonstration; Spin Awareness); Commercial Pilot ACS; PA-44-180 POH Section 3",
  poh: true,
  q: "On the multi portion we'll do a VMC demonstration. Brief me: how do you set it up, how do you recognize VMC, how do you recover, and what's VSSE got to do with any of it?",
  model: "At an entry altitude that lets me finish the maneuver no lower than 3,000 feet AGL, gear up, flaps in the takeoff position, I slow to about 10 knots above VSSE, reduce one engine to idle with its propeller windmilling, and set takeoff power on the other. Then I raise the nose and decelerate at about 1 knot per second, holding heading with rudder and banking toward the operating engine. I recover at the first sign of either loss of directional control, meaning full rudder and the nose still yawing, or any stall indication: the warning horn or buffet. Recovery is to reduce power on the operating engine and lower the nose simultaneously, to cut the asymmetric thrust and regain speed, then re-apply power and accelerate to VSSE and blue line. I never recover by adding power on the idle engine alone. VSSE, 82 knots in the Seminole, is the minimum speed at which an engine may be failed intentionally. If the airplane ever stalls with asymmetric power it can spin: both throttles to idle, full rudder opposite the rotation, elevator forward.",
  points: [
    { t: "Setup: altitude that allows completion no lower than 3,000 ft AGL, gear up, flaps takeoff, one engine windmilling at idle, takeoff power on the other", kw: [/3000|altitude/, /gear|flaps|windmill|idle|takeoff power|full power/], ask: "What altitude and configuration do you set up for the demonstration?" },
    { t: "Decelerate at about 1 knot per second", kw: [/\b1 (knot|kt)/], ask: "How quickly do you reduce airspeed?" },
    { t: "Recover at the first sign of loss of directional control or any stall indication", kw: [/loss of (directional )?control|full rudder|stall (warning|horn|indication)|buffet|yaw/], ask: "What are the two cues that end the maneuver?" },
    { t: "Recovery: simultaneously reduce power on the operating engine and lower the nose", kw: [/reduce (the )?(power|throttle)|power (back|off|reduc)|throttle (back|reduc)|retard|pull (back )?(the )?(power|throttle)/, /nose|pitch|angle of attack|aoa/], ask: "Give me the recovery, both actions." },
    { t: "VSSE (82 KIAS): minimum speed for intentionally failing an engine", kw: [/vsse|\b82\b/], ask: "What is VSSE, and what is it in the Seminole?" },
    { t: "Spin recovery if it goes wrong: both throttles idle, opposite rudder, elevator forward", kw: [/throttles? (to )?idle|both (throttles|engines) (to )?idle|power (to )?idle/, /opposite rudder|rudder opposite|rudder/], ask: "The airplane stalls and starts to rotate. What do you do?" }
  ],
  wrong: [
    { kw: /(add|increase|bring up|apply) (the )?power on the (dead|idle|inoperative|failed|windmilling) engine/, say: "Recover by bringing up the idle engine", fix: "Recovery is to reduce power on the operating engine and reduce angle of attack together. Adding power on the simulated-failed engine is not the recovery and teaches the wrong reflex." }
  ] },

/* ---------------- Engine-out procedures ---------------- */
{ id: "ex-eo-01", area: "engineout", exams: ["me"], ref: "PA-44-180 POH Section 3 (Engine Failure During Takeoff); AFH Ch. 13",
  poh: true,
  q: "You're lined up in the Seminole. Give me your takeoff briefing for an engine failure: on the roll, just after liftoff with the gear still down, and after the gear is up.",
  model: "If an engine fails or anything is abnormal before rotation at 75 knots, I close both throttles and stop straight ahead on the runway. If an engine fails after liftoff with the gear still down and usable runway ahead, I close both throttles and land on the remaining runway; having the gear down is my signal that I can still land. If an engine fails after the gear is up and there is not enough runway to land on, I continue: hold heading with rudder, pitch for blue line, 88 knots, mixtures, props and throttles forward, flaps and gear up, identify, verify and feather the dead engine, then climb straight ahead to a safe altitude before any turn and come back to land. And if the airplane won't climb at that weight and density altitude, I accept a controlled landing straight ahead rather than lose control trying to stay in the air.",
  points: [
    { t: "Failure before rotation (75 KIAS): both throttles closed, stop straight ahead", kw: [/abort|reject|close (both |the )?throttles?|throttles? (closed|idle|back)|stop/], ask: "An engine quits at 60 knots on the roll. What do you do?" },
    { t: "Airborne with gear down and runway remaining: throttles closed, land on the remaining runway", kw: [/land (on|straight|ahead|back)|remaining runway|runway remaining|put it (back )?down/], ask: "You've just lifted off, gear still down, 3,000 feet of runway ahead, and it quits. What now?" },
    { t: "Gear up, no runway: continue, control heading, pitch for blue line 88 KIAS", kw: [/blue ?line|\b88\b|vyse/], ask: "Gear is in the wells and the runway is behind you. What speed do you fly?" },
    { t: "Mixtures, props, throttles forward; flaps up, gear up; identify, verify, feather", kw: [/identify|verify|feather/], ask: "After you have control and airspeed, what is the flow?" },
    { t: "If it will not climb: a controlled landing straight ahead beats losing control", kw: [/wont climb|will not climb|cant climb|cannot climb|not climbing|controlled (landing|crash)|straight ahead|land ahead|off airport/], ask: "It's hot, you're heavy, and at blue line the VSI shows a descent. What's your decision?" }
  ],
  wrong: [
    { kw: /(continue|keep going|take it airborne|rotate).{0,40}(before|below) (rotation|75|vr)/, say: "Continue the takeoff below rotation speed", fix: "Below 75 KIAS the POH procedure is to close both throttles and stop straight ahead." }
  ] },

{ id: "ex-eo-02", area: "engineout", exams: ["me"], ref: "PA-44-180 POH Section 3 (Engine Inoperative Procedures); AFH Ch. 13",
  poh: true,
  q: "Climbing through 600 feet AGL after takeoff in the Seminole, gear up, the airplane yaws hard to the left. Talk and fly: every action, in order, with the speeds.",
  model: "Control first: stop the yaw with right rudder, hold the nose at the attitude for blue line, 88 knots, never below red line, 56, and bank about 5 degrees toward the good engine. If there are obstacles, 82, VXSE. Then power: mixtures, propellers, throttles, all full forward. Then drag: flaps up, gear up. Then identify: dead foot, dead engine. My left foot is doing nothing, so the left engine has failed. Verify: pull the left throttle back; if nothing changes, I have the right one. Feather: left propeller control to feather, before the rpm falls below 950, then left mixture to idle cutoff. Now I settle into about 2 degrees of bank with the ball slightly toward the right engine, trim, climb at 88 to a safe altitude, declare an emergency, and when there's time run the securing checklist. Then I land at the nearest suitable airport.",
  points: [
    { t: "Maintain control: rudder to stop the yaw, pitch for blue line 88 KIAS (never below 56)", kw: [/rudder|control|heading/, /\b88\b|blue ?line|vyse/], ask: "What are the first two things, before you touch any lever?" },
    { t: "Power: mixtures, props, throttles full forward", kw: [/mixture/, /prop/, /throttle/], ask: "What do you do with the six engine controls?" },
    { t: "Drag: flaps up, gear up", kw: [/flaps?/, /gear/], ask: "How do you clean the airplane up?" },
    { t: "Identify (dead foot, dead engine), verify (close that throttle), then feather", kw: [/dead foot|identify/, /verify|throttle/, /feather/], ask: "How do you make sure you feather the right propeller?" },
    { t: "Feather before rpm drops below 950, then mixture to idle cutoff on the dead engine", kw: [/\b950\b|cut ?off/], ask: "Is there a time limit on feathering? And what follows the prop lever?" },
    { t: "Bank toward the good engine, climb at blue line, declare, checklist, land at the nearest suitable airport", kw: [/declare|emergency|mayday|land|checklist|secure/], ask: "The prop is feathered and you're climbing at 88. What's left to do?" }
  ],
  wrong: [
    { kw: /(feather|shut ?down|secure).{0,30}(first|immediately|right away)(?!.{0,60}(identify|verify))/, say: "Feather immediately", fix: "Feathering comes after control, power, drag, identify and verify. Feathering the wrong engine at 600 feet is unrecoverable." }
  ] },

{ id: "ex-eo-03", area: "engineout", exams: ["me"], ref: "PA-44-180 POH Section 3 (Engine Inoperative Procedures, Engine Securing); AFH Ch. 13",
  poh: true,
  q: "Different scenario: level at 7,000 feet in cruise, the right engine starts running rough and losing power, then quits. You have altitude and time. What do you do differently from the takeoff case, and how do you secure the engine?",
  model: "The first steps are the same: maintain control and at least 82 knots, mixtures, props and throttles as required, and identify and verify. But with altitude in hand I don't feather immediately. I troubleshoot for an easy fix: fuel selectors on and fuel quantity checked, electric fuel pumps on, carburetor heat on since these are carbureted engines and carb ice is a likely cause, magnetos checked, mixture adjusted. If it won't come back, or it is shaking or on fire, I feather it while it is still turning above 950 rpm and pull its mixture to idle cutoff. Then I secure it with the checklist: trim for 3 to 5 degrees of bank toward the operative engine, then on the dead engine the electric fuel pump off, magnetos off, alternator off, cowl flap closed, and fuel selector off, considering crossfeed. I reduce the electrical load because I'm down to one alternator, watch the temperatures on the good engine, tell ATC, declare an emergency, and land at the nearest suitable airport.",
  points: [
    { t: "With altitude: troubleshoot before feathering", kw: [/troubleshoot|try to (restart|fix|restore)|diagnos|easy fix|before (i )?feather|restart/], ask: "You have 7,000 feet under you. Do you feather right away?" },
    { t: "Troubleshooting items: fuel selectors and quantity, electric pumps, carb heat, magnetos, mixture", kw: [/carb(uretor)? heat|fuel (selector|pump)|pumps?|mag(neto)?s?|mixture/], ask: "What do you check when you troubleshoot a carbureted engine that quit in cruise?" },
    { t: "If no restart: feather above 950 rpm, mixture to idle cutoff", kw: [/feather/], ask: "It's not coming back. What do you do with the propeller, and what is the rpm limit?" },
    { t: "Secure the dead engine: electric pump off, magnetos off, alternator off, cowl flap closed, fuel selector off", kw: [/mag(neto)?s? off|alternator off|cowl flaps? closed|fuel selector off|selector off|secur/], ask: "Run the securing items on the dead engine." },
    { t: "Reduce electrical load, monitor the operating engine, consider crossfeed", kw: [/electrical load|load shed|shed|monitor|temperature|cross ?feed/], ask: "You're down to one alternator and one engine doing all the work. What do you manage?" },
    { t: "Declare and land at the nearest suitable airport", kw: [/declare|emergency|nearest|land/], ask: "Do you continue to your destination 120 miles away?" }
  ],
  wrong: [
    { kw: /continue to (the |my )?destination(?!.{0,30}(not|no|wouldnt|dont))/, say: "Continue to the destination", fix: "An engine failure in a light twin is an emergency: land at the nearest suitable airport." }
  ] },

{ id: "ex-eo-04", area: "engineout", exams: ["me", "ipc"], ref: "PA-44-180 POH Section 3 (Single Engine Approach and Landing; Go-Around); AFH Ch. 13; Instrument ACS VII.C",
  poh: true,
  q: "One engine is feathered and secured, and the only way down is an ILS to 600 overcast. Brief me on how you fly a single-engine instrument approach in the Seminole and how you think about the missed approach.",
  model: "I've declared an emergency, so I ask for what I need: the longest runway with the best weather, vectors to a long final, and no delays. I fly the approach on speed, at or above blue line, 88 knots, trimmed, with the rudder trimmed out as far as it will go. I extend the gear and flaps only when I'm sure of making the runway: in practice gear down at glideslope intercept, flaps held until the landing is assured. The POH final approach speed is 90 knots with 25 degrees of flap. A single-engine go-around in this airplane, especially with gear and flaps down, may not be possible, so the POH says to avoid it. I decide early: once I'm configured and low, I'm committed to landing. If I must go around from higher up: mixture and prop forward, throttle open smoothly, flaps up, gear up, 88 knots, and I accept that the climb will be poor. I never let the speed get below red line, and I don't chop the power abruptly in the flare, because the yaw changes as power comes off.",
  points: [
    { t: "Declare and ask for the easiest option: long runway, best weather, long final", kw: [/declare|emergency|longest runway|long final|vectors|priority/], ask: "What do you ask ATC for?" },
    { t: "Hold at least blue line (88 KIAS) until landing is assured; POH final 90 KIAS with 25 degrees flap", kw: [/\b88\b|blue ?line|vyse|\b90\b/], ask: "What speed do you hold down the approach?" },
    { t: "Gear and flaps extended only when sure of making the field", kw: [/gear|flaps?/, /assured|sure of|certain|made|delay|intercept|\blate\b|landing is/], ask: "When do the gear and flaps come down?" },
    { t: "Single-engine go-around should be avoided: decide early, then you are committed to land", kw: [/commit|avoid|may not (be possible|climb)|cant go around|cannot go around|last resort|no go ?around|decide early/], ask: "How do you treat the go-around option on one engine?" },
    { t: "If forced to: mixture, prop, throttle forward; flaps up; gear up; 88 KIAS", kw: [/flaps? up|gear up|retract/], ask: "From 800 feet you absolutely have to go around. What's the procedure?" }
  ],
  wrong: [
    { kw: /(full|40 degrees?( of)?) flaps? (at|by|before) the (faf|final approach fix|glide ?slope)/, say: "Full flaps at the final approach fix", fix: "On one engine drag is the enemy. Flaps wait until the landing is assured; the POH single-engine final is 90 KIAS with 25 degrees." }
  ] },

{ id: "ex-eo-05", area: "engineout", exams: ["me"], ref: "PA-44-180 POH Section 3 (Engine Failure During Flight Below 56 KIAS); AFH Ch. 13",
  poh: true,
  q: "You're slow, nose high, at 60 knots in a climb, and an engine fails. You have full rudder in and the nose is still swinging toward the dead engine. What's happening, and what do you do, right now?",
  model: "I'm at or below the actual VMC: the rudder can no longer balance the asymmetric thrust. More rudder isn't available and adding power makes it worse. The only way to get control back is to take away the asymmetry and get speed. So I reduce power on the operating engine, as much as it takes and both throttles back if necessary, and at the same time lower the nose to accelerate. As the speed comes back through red line, 56, and toward 82, the rudder becomes effective again and I bring the power back in on the good engine, hold blue line, bank toward it, and then run the normal engine-failure flow. It costs altitude, which is exactly why I never fly a twin below VSSE or VMC with power up at low altitude.",
  points: [
    { t: "Diagnosis: below VMC, rudder authority cannot overcome asymmetric thrust", kw: [/vmc|minimum control|rudder (cant|cannot|can no longer|authority|is not enough|isnt enough)|asymmetric/], ask: "Why isn't full rudder working?" },
    { t: "Reduce power on the operating engine (both throttles back if necessary)", kw: [/reduce (the )?(power|throttle)|retard|throttles? back|power (back|off)|pull (back )?(the |both )?(power|throttles?)|close (the |both )?throttles?/], ask: "What do you do with the throttles?" },
    { t: "Lower the nose to regain airspeed above VMC", kw: [/lower (the )?nose|nose down|pitch down|reduce (the )?(pitch|angle of attack)|push|accelerat/], ask: "And with the pitch?" },
    { t: "Once above VMC, reapply power, accelerate to blue line, and run the normal flow", kw: [/re ?apply|add power (back)?|power back (in|up)|bring (the )?power back|blue ?line|\b88\b|then (run|do|continue)/], ask: "Control is back and you're accelerating through 70. What next?" }
  ],
  wrong: [
    { kw: /(add|more|full|increase) power.{0,30}(to|and) (climb|recover|regain)(?!.{0,40}(worse|wrong|not))/, say: "Add power to recover", fix: "More power on the operating engine increases the yaw. Below VMC you must reduce power and lower the nose first." }
  ] },

{ id: "ex-eo-06", area: "engineout", exams: ["me", "ipc"], ref: "AFH Ch. 13 (Performance; single-engine ceilings); PA-44-180 POH Section 5; 14 CFR 91.3(b)",
  poh: true,
  q: "IFR at 9,000 feet over the mountains, MEA 8,000, and you lose an engine. You've feathered it and you're at blue line with full power on the other, and the VSI shows 200 feet per minute down. What is going on, and what's your plan?",
  model: "I'm above the single-engine absolute ceiling for this weight and temperature, so the airplane cannot hold altitude on one engine. Blue line still matters: above the single-engine ceiling VYSE gives the minimum rate of sink, so I hold 88 knots, zero sideslip, cleaned up, and let it drift down. The descent rate will decrease as I get into denser air and the airplane will level off somewhere near its single-engine ceiling. I declare an emergency immediately and tell ATC I'm unable to maintain altitude, because I'm going to go below my assigned altitude and possibly below the MEA. I ask for the lowest usable altitude, the minimum vectoring altitude, and a turn toward lower terrain and the nearest suitable airport, using my chart and terrain display to stay clear. I could also reduce weight by burning fuel, but mostly this is decided in preflight: comparing the single-engine service ceiling in the POH with the MEAs is part of planning any IFR flight in a light twin.",
  points: [
    { t: "Above the single-engine ceiling the airplane cannot hold altitude: expect a driftdown", kw: [/above (the|its|my) (single engine |1 engine )?(service |absolute )?ceiling|ceiling|drift ?down|cant (hold|maintain)|cannot (hold|maintain)|unable to (hold|maintain)/], ask: "Why is it descending with everything done correctly?" },
    { t: "Hold blue line (88 KIAS): it gives the minimum sink rate", kw: [/\b88\b|blue ?line|vyse/], ask: "What speed do you fly on the way down, and why that one?" },
    { t: "Declare an emergency and tell ATC you are unable to maintain altitude", kw: [/declare|emergency|mayday|unable/], ask: "What does ATC need to hear from you, immediately?" },
    { t: "Turn toward lower terrain and the nearest suitable airport; ask for the minimum vectoring altitude", kw: [/lower terrain|terrain|nearest|minimum vectoring|\bmva\b|valley|airport/], ask: "Which way do you point the airplane, and what do you ask for?" },
    { t: "Preflight: compare the single-engine service ceiling with the MEAs on the route", kw: [/pre ?flight|\bplanning|\bplan(ned)?\b|before (takeoff|departure|we left|i left)|compare|\bmeas?\b|on the ground/], ask: "When should you have found out that this could happen?" }
  ],
  wrong: [
    { kw: /(pitch|slow) (up|down)? ?to (vxse|82|best angle).{0,30}(hold|maintain) altitude|raise the nose to (hold|maintain)/, say: "Slow down to hold altitude", fix: "Slowing below VYSE only increases the sink and takes you toward VMC. Hold 88 KIAS and accept the driftdown." }
  ] },

/* ---------------- Emergencies ---------------- */
{ id: "ex-em-01", area: "emerg", exams: ["ipc"], ref: "Instrument ACS VII.D; 14 CFR 91.187; IFH Ch. 7; AIM 5-3-3",
  q: "You're in IMC on vectors for an approach. Your attitude indicator slowly rolls over while the turn coordinator, altimeter and airspeed all say you're straight and level. What has happened, what do you do in the first thirty seconds, and how do you get down?",
  model: "The attitude information has failed: a vacuum pump or gyro in a conventional panel, or the AHRS in a glass panel. I confirm it by cross-checking the instruments that agree with each other, turn coordinator, airspeed, altimeter, vertical speed and compass, and then I cover or declutter the failed instrument so it can't pull my scan off. I fly partial panel: bank from the turn coordinator or the standby attitude indicator, pitch from airspeed, altimeter and vertical speed, heading from the magnetic compass using timed standard-rate turns at 3 degrees per second. I tell ATC straight away. Loss of that equipment in controlled airspace is a required report under 91.187, and I'd declare an emergency without hesitation. I ask for no-gyro vectors, the nearest VFR weather if it is reachable, or else the simplest approach available: a long straight-in ILS or LPV rather than a circling or a complex procedure. Small inputs, a slower and wider scan, and use the autopilot if it still works without the failed source.",
  points: [
    { t: "Recognize by cross-check: the instruments that agree identify the one that has failed", kw: [/cross ?check|compare|agree|other instruments|identify|verify/], ask: "How do you decide which instrument is lying?" },
    { t: "Cover or declutter the failed instrument", kw: [/cover|declutter|ignore|sticky|post ?it|disregard/], ask: "What do you do about the failed attitude indicator sitting in the middle of your scan?" },
    { t: "Partial panel control: turn coordinator or standby attitude for bank; airspeed, altimeter, VSI for pitch", kw: [/turn coordinator|standby|partial panel/, /airspeed|altimeter|vsi|vertical speed|pitch/], ask: "Which instruments now give you bank, and which give you pitch?" },
    { t: "Heading by magnetic compass and timed standard-rate turns (3 degrees per second)", kw: [/compass|timed turns?|standard rate|\b3 degrees/], ask: "How do you turn to a heading without a heading indicator?" },
    { t: "Report it to ATC (required) and declare an emergency", kw: [/atc|controller|report|declare|emergency/], ask: "Who do you tell, and is that optional?" },
    { t: "Ask for no-gyro vectors, VMC if reachable, or the simplest straight-in approach", kw: [/no gyro|vectors|vmc|vfr (weather|conditions)|simplest|straight in|ils|lpv/], ask: "What kind of help and what kind of approach do you ask for?" }
  ],
  wrong: [
    { kw: /(follow|trust|believe) the attitude indicator/, say: "Trust the attitude indicator", fix: "One instrument disagreeing with several others is the failed one. Cross-check, cover it, and fly the instruments that agree." }
  ] },

{ id: "ex-em-02", area: "emerg", exams: ["fr", "ipc", "me", "c172"], ref: "AIM 6-3 (Distress and Urgency Procedures); 14 CFR 91.3(b), (c)",
  q: "Pilots are famously slow to declare an emergency. When do you declare, exactly how do you do it, and what does ATC want to know?",
  model: "I declare as soon as I am in distress or even doubtful about the outcome: an engine problem, a fire, low fuel, lost in deteriorating weather, a control or instrument failure in IMC. Declaring early costs me nothing and gets me priority and help. If I'm already talking to ATC I say it on that frequency: 'Mayday, Mayday, Mayday' for distress, or 'Pan-Pan' three times for an urgency condition. If I'm not in contact I use 121.5 and squawk 7700. Then: who I am and my aircraft type, the nature of the emergency, my intentions and what I need, my position, altitude and heading, fuel remaining in minutes, and the number of people on board. As pilot in command I can deviate from any rule to the extent the emergency requires, and the only paperwork is a written report if the FAA asks for one.",
  points: [
    { t: "Declare early: as soon as there is distress or doubt about the outcome", kw: [/early|as soon as|right away|immediately|doubt|dont (wait|delay|hesitate)|do not (wait|delay|hesitate)|without (delay|hesitat)/], ask: "At what point in a developing problem should you declare?" },
    { t: "'Mayday' (distress) or 'Pan-Pan' (urgency), three times", kw: [/mayday|pan pan/], ask: "What are the two spoken signals, and what's the difference?" },
    { t: "Squawk 7700; use 121.5 if not already in contact with ATC", kw: [/7700|121\.5/], ask: "Which transponder code and which frequency?" },
    { t: "Tell them: nature of the emergency, intentions, position and altitude, fuel in minutes, persons on board", kw: [/nature|intentions?|fuel|souls|persons? on board|people on board|position/], ask: "What information will ATC ask you for?" },
    { t: "PIC may deviate from the rules as required; report only if requested", kw: [/deviat|91\.?3|any rule|report (only )?if (requested|asked)|if (the faa|they) ask/], ask: "You had to bust an altitude and land without a clearance. Are you in trouble?" }
  ],
  wrong: [
    { kw: /7600|7500/, say: "Squawk 7600 or 7500", fix: "7700 is the emergency code. 7600 is lost communications and 7500 is unlawful interference." }
  ] },

{ id: "ex-em-03", area: "emerg", exams: ["fr", "c172"], ref: "AFH Ch. 18 (Inadvertent VFR Flight into IMC); AIM 6-2, 6-3; 14 CFR 91.3",
  q: "VFR in the 172, the ceiling keeps pushing you lower, and then the ground disappears: you're in cloud. You're instrument rated but not current. What do you do in the first minute?",
  model: "First I recognize that this is an emergency and I fly the airplane by the instruments: wings level, hold altitude, trust the attitude indicator and not my body, and engage the autopilot if there is one. Then I decide how to get back to visual conditions. If I know it was clear behind me and the terrain allows, a level, standard-rate 180-degree turn takes one minute. If terrain or obstacles are a threat I climb to a safe altitude first; the cure for hitting the ground is altitude. Then I communicate: I tell ATC I'm a VFR aircraft in instrument conditions, squawk 7700 if I'm not talking to anyone, and declare an emergency. My rating is useful here: I can ask for an IFR clearance and vectors to an approach, and the fact that I'm not current doesn't stop me from accepting help in an emergency. What I do not do is descend to try to get back underneath.",
  points: [
    { t: "Aviate: wings level on the instruments, trust them, use the autopilot", kw: [/instruments?|attitude indicator|wings level|autopilot|scan/], ask: "What is the first priority the moment the outside goes gray?" },
    { t: "Return to VMC with a level, standard-rate 180-degree turn if it was clear behind", kw: [/180|turn (back|around)|reverse course/], ask: "How do you get back to where you could see?" },
    { t: "If terrain is a factor, climb to a safe altitude", kw: [/climb/], ask: "You were at 900 feet AGL in rising terrain when you went in. Which way do you go vertically?" },
    { t: "Communicate: tell ATC, declare an emergency, squawk 7700", kw: [/atc|declare|emergency|7700|121\.5|confess|controller/], ask: "Who do you talk to, and what do you say?" },
    { t: "Do not descend to get back under the clouds", kw: [/not descend|dont descend|do not descend|do not do is descend|never descend|scud|duck under|no descending/], ask: "It's tempting to ease down and look for the ground. Why not?" }
  ],
  wrong: [
    { kw: /(descend|go lower|drop down) (to|and) (get|find|see|regain)(?!.{0,30}(not|never|dont))/, say: "Descend to get back under it", fix: "Descending blind toward terrain is how these accidents end. Level 180 if it was clear behind you, or climb, then get help." }
  ] },
/* ---------------- IFR procedures ---------------- */
{ id: "ex-ifr-01", area: "ifrproc", exams: ["ipc"], ref: "14 CFR 91.103; 91.167; 91.169; 91.171; 91.411; 91.413; AIM 1-1-17, 5-1-3",
  q: "Let's plan a real one. IFR in the Seminole, about 300 miles, to an airport with an ILS and an RNAV approach, forecast 800 overcast and 2 miles at your arrival. What does preflight planning have to cover before you file? I want what the regulation requires and what you'd add.",
  model: "91.103 says for an IFR flight I must know the weather reports and forecasts, the fuel requirements, the alternatives available if the flight cannot be completed as planned, and any known traffic delays ATC has advised, plus runway lengths and takeoff and landing distance data for the airports I'll use. On top of that: NOTAMs and TFRs, including navaid and approach outages and GPS interference testing. With 800 and 2 forecast I need an alternate and the fuel to reach it plus 45 minutes. I check that I'm legal: flight review, instrument currency or IPC, medical. I check that the airplane is legal for IFR: a current annual, the altimeter, static system and transponder tests within 24 calendar months, VOR check within 30 days, and a current GPS database. In a twin I add single-engine performance against the MEAs, and I check freezing levels because the airplane is not approved for icing.",
  points: [
    { t: "Weather reports and forecasts", kw: [/weather|forecast|taf|metar/], ask: "What is the first item 91.103 lists for an IFR flight?" },
    { t: "Fuel requirements", kw: [/fuel/], ask: "What must you have worked out about fuel?" },
    { t: "Alternatives if the flight cannot be completed as planned (and a filed alternate here)", kw: [/alternat/], ask: "The destination goes below minimums. What does 91.103 expect you to have thought about already?" },
    { t: "Known traffic delays advised by ATC", kw: [/delays?/], ask: "What ATC-related item is on the 91.103 list?" },
    { t: "Runway lengths and takeoff and landing distance data", kw: [/runway lengths?|takeoff (and landing )?(distance|performance|data)|landing distance|performance/], ask: "What must you know about the runways and your airplane's performance?" },
    { t: "NOTAMs and TFRs; aircraft and pilot legality for IFR (inspections, VOR check, database, currency)", kw: [/notam|\btfr|vor check|database|inspection|currency|current/], ask: "What would you add that the regulation doesn't spell out?" }
  ],
  wrong: [] },

{ id: "ex-ifr-02", area: "ifrproc", exams: ["ipc"], ref: "AIM 5-2 (Departure Restrictions, Clearance Void Times, Hold for Release)",
  q: "You're departing IFR from a non-towered airport with a ceiling of 500 feet. How do you get your clearance, what will it contain, and what does it mean when the controller says 'clearance void if not off by 1535, if not off by 1535 advise no later than 1605 of intentions'?",
  model: "I get it by phone from Flight Service or the ATC facility's clearance delivery number in the Chart Supplement, or by radio through a remote outlet or approach if I can reach them on the ground. I copy it in CRAFT order: Clearance limit, Route, Altitude, Frequency for departure, and Transponder code, and I read it back. A void time means the clearance is only good if I am airborne by 1535. If I'm not off by then I must not depart IFR on that clearance, and I must tell ATC what I intend to do as soon as possible and no later than 30 minutes after the void time, here 1605. If they don't hear from me by then, I'm treated as overdue and search and rescue starts. 'Hold for release' is different: I may not depart on the IFR clearance at all until ATC gives me a release time.",
  points: [
    { t: "At a non-towered airport: by phone (Flight Service or ATC clearance delivery) or by radio via a remote outlet", kw: [/phone|call|flight service|\bfss\b|clearance delivery|\brco\b|remote|radio/], ask: "There's no tower and no ground control. How do you actually obtain the clearance?" },
    { t: "CRAFT: Clearance limit, Route, Altitude, Frequency, Transponder", kw: [/craft|clearance limit/], ask: "In what order do you expect the items of an IFR clearance?" },
    { t: "Void time: must be airborne by that time or the clearance is no longer valid", kw: [/void/, /airborne|off (the ground)?|depart|take ?off|not valid|no longer (valid|good)/], ask: "It's 1536 and you're still on the runway. May you take off into the clouds?" },
    { t: "If not off: advise ATC of intentions as soon as possible, no later than 30 minutes after the void time", kw: [/\b30\b|1605/], ask: "You didn't get off in time. How long do you have to contact ATC?" },
    { t: "Otherwise you are considered overdue and search and rescue begins", kw: [/search and rescue|overdue|\bsar\b/], ask: "What happens if ATC doesn't hear from you by that time?" }
  ],
  wrong: [
    { kw: /void time.{0,60}(cancels|closes) (the|my) flight plan/, say: "The void time cancels the flight plan", fix: "The flight plan stays in the system. The void time only withdraws the authority to depart IFR until you get a new release." }
  ] },

{ id: "ex-ifr-03", area: "ifrproc", exams: ["ipc", "me"], ref: "14 CFR 91.175(f); AIM 5-2-9 (Instrument Departure Procedures)",
  q: "Same airport, mountains to the east, 300 overcast and 1 mile. As a Part 91 pilot, are there takeoff minimums for you? How do you know you'll clear the terrain, and what would you personally want to see before you go, in a Seminole?",
  model: "Under Part 91 there are no regulatory takeoff minimums; the standard 1 statute mile for one- and two-engine airplanes in 91.175(f) applies to Part 121, 125, 129 and 135 operators. But obstacle clearance is still my problem. I look for the T symbol on the approach charts, which sends me to the takeoff minimums and obstacle departure procedures section of the TPP. If an ODP is published I fly it; I may do that without a clearance for it unless ATC assigns a SID or other instructions. The procedure assumes I cross the departure end of the runway at least 35 feet up, climb to 400 feet above it before turning, and maintain at least 200 feet per nautical mile unless a higher gradient is published. I convert that to feet per minute with my groundspeed: at 90 knots, 200 per mile is 300 feet per minute. In the Seminole I also ask what happens if an engine fails in the climb, because on one engine I won't meet that gradient. So my personal minimum is weather good enough to return and land, at least the approach minimums.",
  points: [
    { t: "Part 91: no regulatory takeoff minimums (1 SM for 1-2 engines applies to 121/135 operators)", kw: [/no (regulatory |legal |required )?(takeoff )?minimums?|not (apply|required)|0 0|zero zero|135|commercial operators/], ask: "Does 91.175(f) give a Part 91 pilot a takeoff minimum?" },
    { t: "Look for the T symbol; check takeoff minimums and the obstacle departure procedure (ODP)", kw: [/\bodp\b|obstacle departure|departure procedure|\bt\b symbol|triangle|trouble t|\bsid\b/], ask: "What symbol on the approach chart tells you there is something to read about departing, and what are you looking for?" },
    { t: "Standard criteria: cross the departure end at 35 ft, climb to 400 ft before turning", kw: [/\b35\b|\b400\b/], ask: "How high over the departure end of the runway, and how high before the first turn?" },
    { t: "200 ft per NM minimum climb gradient unless a higher one is published", kw: [/\b200\b/], ask: "What is the standard climb gradient in feet per nautical mile?" },
    { t: "Convert the gradient to feet per minute using groundspeed (ft/NM x groundspeed / 60)", kw: [/ground ?speed|feet per minute|fpm|\b300\b|divid.{0,10}60|per minute/], ask: "Your VSI reads feet per minute. How do you turn 200 feet per mile into a number you can fly at 90 knots?" },
    { t: "Personal minimum: weather to return and land, and a plan for an engine failure in the climb", kw: [/return|come back|land(ing)? minimums|approach minimums|personal|engine (failure|out)|(1|single) engine/], ask: "It's legal to depart in zero-zero. What do you actually want before you go?" }
  ],
  wrong: [
    { kw: /(need|must have|requires?) (at least )?1 (statute )?mile.{0,30}(to take ?off|for takeoff)(?!.{0,60}(135|121|commercial|not))/, say: "You need 1 mile visibility to take off", fix: "That minimum is for Part 121, 125, 129 and 135 operators. Part 91 has none, which makes it a judgment call, not a free pass." }
  ] },

{ id: "ex-ifr-04", area: "ifrproc", exams: ["ipc"], ref: "14 CFR 91.177; IFH Ch. 1; FAA Aeronautical Chart Users' Guide",
  q: "Look at your en route chart. On this airway segment I see 7000, and below it *5400. Further on there's a flag with an X at an intersection. And you'll fly one leg direct, off airways. Tell me what each altitude means and what the minimum IFR altitude is off the airway.",
  model: "7,000 is the MEA, the minimum en route altitude: it guarantees obstacle clearance and acceptable navigation signal coverage along the whole segment. The starred 5,400 is the MOCA, the minimum obstruction clearance altitude: it gives the same obstacle clearance, but navigation signal coverage only within 22 nautical miles of the VOR. I may be cleared below the MEA down to the MOCA within those 22 miles. The flag with an X is a minimum crossing altitude at that fix: I have to cross it at or above the MCA when heading toward the higher MEA. Without an MCA, I start the climb to a higher MEA immediately after passing the point where it begins. Off airways with no altitude prescribed, the minimum is 1,000 feet above the highest obstacle within 4 nautical miles of the course, or 2,000 feet in designated mountainous areas. The OROCA figures on the chart give that kind of clearance for a whole quadrangle but promise nothing about signal or radio coverage.",
  points: [
    { t: "MEA: obstacle clearance plus navigation signal coverage for the whole segment", kw: [/\bmea\b|minimum en ?route/, /signal|reception|nav|coverage/], ask: "What two things does an MEA assure?" },
    { t: "MOCA: obstacle clearance, with signal coverage only within 22 NM of the VOR", kw: [/\b22\b/], ask: "The MOCA guarantees navigation signal within how many miles of the VOR?" },
    { t: "MCA: cross the fix at or above it when a higher MEA follows", kw: [/\bmca\b|minimum crossing/], ask: "What does the flag with an X at a fix tell you?" },
    { t: "No MCA: begin the climb immediately after passing the point where the higher MEA applies", kw: [/after (passing|crossing)|immediately|at the fix|upon (passing|crossing|reaching)/], ask: "The MEA goes up at a fix that has no MCA. When do you start climbing?" },
    { t: "Off-airway minimum: 1,000 ft above the highest obstacle within 4 NM; 2,000 ft in mountainous areas", kw: [/\b1000\b/, /\b2000\b|\b4\b/], ask: "With no published altitude, how much obstacle clearance do you need, and within what distance of your course?" }
  ],
  wrong: [
    { kw: /moca.{0,60}(only|just) (gives|provides|guarantees) (1000|obstacle).{0,40}no (signal|nav)/, say: "MOCA gives no navigation signal at all", fix: "A MOCA assures obstacle clearance for the segment and navigation signal coverage within 22 NM of the VOR." }
  ] },

{ id: "ex-ifr-05", area: "ifrproc", exams: ["ipc"], ref: "AIM 5-3-8 (Holding); Instrument ACS III.B",
  q: "You're southbound, heading 180, direct to the XYZ VOR at 6,000. ATC says: 'Hold southeast of XYZ on the 135 radial, left turns, expect further clearance 1530, time now 1505.' Draw it in your head and talk me through the entry, speed, timing and what you report.",
  model: "Holding on the 135 radial means the pattern is southeast of the VOR and the inbound course to the fix is 315. Outbound heading is 135. Left turns are non-standard, so the pattern lies on the southwest side of the radial. Arriving on a heading of 180, I'm within the 70 degrees on the holding side of the outbound course, so it's a teardrop entry: cross the VOR, turn to about 165, which is 30 degrees from the outbound course on the holding side, fly it for one minute, then turn left to intercept the 315 course inbound. I start slowing 3 minutes before the fix so I cross it at or below the maximum holding speed, 200 knots indicated at 6,000 and below; in practice I hold at my normal holding speed. At or below 14,000 the inbound leg is one minute: I time the first outbound leg for one minute, starting over or abeam the fix, whichever comes later, and then adjust the outbound time for wind. I triple my inbound wind correction on the outbound leg. On reaching the fix I report the time and altitude entering the hold. The 1530 expect-further-clearance time tells me how much fuel to plan for and when to leave if I lose communications.",
  points: [
    { t: "Inbound course 315 on the 135 radial, pattern southeast of the VOR", kw: [/\b315\b/], ask: "What is your inbound course to the fix?" },
    { t: "Teardrop entry: cross the fix, fly about 165 for one minute, then turn left to intercept inbound", kw: [/tear ?drop/], ask: "Arriving on a heading of 180 with left turns, which entry is it?" },
    { t: "Maximum holding speed 200 KIAS at 6,000 ft and below; slow down 3 minutes before the fix", kw: [/\b200\b|\b3 minutes/], ask: "What is the maximum holding airspeed at 6,000, and when do you start slowing?" },
    { t: "One-minute inbound leg at or below 14,000; outbound timing starts over or abeam the fix, whichever is later", kw: [/\b1 minute|\ba minute|60 seconds/], ask: "How long are the legs at this altitude, and when does outbound timing start?" },
    { t: "Report the time and altitude upon reaching the holding fix", kw: [/report/, /time|altitude|entering|established/], ask: "What do you say to ATC as you cross the fix to enter?" },
    { t: "EFC: fuel planning and the time to leave the fix if communications are lost", kw: [/efc|expect further clearance|1530/, /lost comm|comm(unication)?s? (failure|fail|out)|radio fail|fuel|leave|depart/], ask: "Why does the controller give you an expect-further-clearance time?" }
  ],
  wrong: [
    { kw: /inbound (course |heading )?(is |of )?135|135 inbound/, say: "Inbound course 135", fix: "You hold on the 135 radial, which runs away from the station. The inbound course to the VOR is the reciprocal, 315." },
    { kw: /(parallel|direct) entry(?!.{0,30}(not|isnt|wrong))/, say: "Parallel or direct entry", fix: "Heading 180 falls within 70 degrees of the 135 outbound course on the holding (southwest) side, which is the teardrop sector." }
  ] },

{ id: "ex-ifr-06", area: "ifrproc", exams: ["ipc"], ref: "AIM 5-3-3 (Additional Reports); 14 CFR 91.183, 91.187",
  q: "You're in radar contact, so ATC doesn't need position reports. But there are reports you must make without being asked. Give me the list, and then the extra ones if they tell you 'radar contact lost.'",
  model: "At all times: when vacating a previously assigned altitude for a newly assigned one; when I'm unable to climb or descend at at least 500 feet per minute; when I miss an approach; when my true airspeed at cruise changes by 5 percent or 10 knots, whichever is greater, from what I filed; the time and altitude on reaching a holding fix or clearance limit, and when leaving the hold; any loss of navigation or communication capability, such as a VOR, GPS or ILS receiver; and anything affecting the safety of flight, including weather that wasn't forecast. When not in radar contact I add: leaving the final approach fix inbound on a non-precision approach, or the outer marker or the fix used in its place on a precision approach, and a corrected estimate any time my ETA is going to be off by more than 2 minutes. Out of radar contact I also make the normal position reports at compulsory reporting points.",
  points: [
    { t: "Vacating a previously assigned altitude for a newly assigned one", kw: [/vacat|leaving (an |the |my )?(assigned )?altitude/], ask: "ATC says 'descend and maintain 5,000.' What do you report as you start down?" },
    { t: "Unable to climb or descend at least 500 fpm", kw: [/\b500\b/], ask: "There's a report tied to your climb or descent rate. What is the number?" },
    { t: "A missed approach", kw: [/missed|miss an approach/], ask: "What do you report at the bottom of an approach when you don't see the runway?" },
    { t: "True airspeed change of 5% or 10 knots, whichever is greater", kw: [/true airspeed|\btas\b|airspeed/, /\b5 percent|\b10 (knots|kts?)|\b10\b/], ask: "How big a change in true airspeed from your flight plan must be reported?" },
    { t: "Time and altitude reaching a holding fix or clearance limit, and leaving the hold", kw: [/hold/], ask: "What do you report about a holding fix?" },
    { t: "Loss of navigation or communication capability; anything affecting safety of flight", kw: [/loss of|lost|fail|malfunction|equipment|safety/], ask: "Your number-two nav receiver dies. Is that reportable?" },
    { t: "Non-radar: FAF or outer marker inbound, and an ETA error of more than 2 minutes", kw: [/final approach fix|\bfaf\b|outer marker|\b2 minutes|estimate|eta/], ask: "What two extra reports apply when you are not in radar contact?" }
  ],
  wrong: [
    { kw: /\b3 minutes/, say: "ETA off by 3 minutes", fix: "The AIM now says a corrected estimate is due when the estimate is in error by more than 2 minutes (3 minutes applies only in North Atlantic airspace)." }
  ] },

{ id: "ex-ifr-07", area: "ifrproc", exams: ["ipc"], ref: "14 CFR 91.171; AIM 1-1-4 (VOR Receiver Check), 1-1-17",
  q: "The airplane has two VOR receivers and an IFR GPS. Before you can use the VORs under IFR, what check is required, what are your options for doing it, what are the tolerances, and what do you write down? And what about the GPS?",
  model: "Each VOR used for IFR must have been operationally checked within the preceding 30 days and found within limits. My options: a VOT, where with the CDI centered the OBS should read 0 with a FROM indication or 180 with a TO indication, tolerance plus or minus 4 degrees; a designated ground checkpoint on the airport, plus or minus 4; a designated airborne checkpoint, plus or minus 6; over a prominent landmark on the centerline of a VOR airway, preferably more than 20 miles from the station, plus or minus 6; or a dual check, both receivers tuned to the same VOR, which must agree within 4 degrees of each other. I log the date, the place, the bearing error, and sign it. The GPS has no 30-day check, but for IFR the navigation database has to be current, or I have to verify the data for what I'm using, and for an approach the procedure must be retrievable from the database by name; with a non-WAAS unit I check RAIM for the approach.",
  points: [
    { t: "Operational check within the preceding 30 days", kw: [/\b30\b/, /day/], ask: "The VOR check must have been done within how many days?" },
    { t: "VOT or ground checkpoint: plus or minus 4 degrees", kw: [/\b4\b/, /vot|ground/], ask: "What is the tolerance for a VOT or a ground checkpoint?" },
    { t: "Airborne checkpoint or airway landmark check: plus or minus 6 degrees", kw: [/\b6\b/, /air(borne)?|airway|flight/], ask: "And for an airborne check?" },
    { t: "Dual VOR check: the two receivers within 4 degrees of each other", kw: [/dual|both|each other|2 (vors?|receivers|navs?)|against each other/], ask: "You have two receivers and no checkpoint. How can you do the check, and to what tolerance?" },
    { t: "VOT indications: 0 FROM or 180 TO", kw: [/180 to|0 from|360 from|180/, /to\b|from/], ask: "On a VOT with the needle centered, what should the OBS and the TO/FROM flag show?" },
    { t: "Log: date, place, bearing error, signature", kw: [/date|place|bearing error|sign/], ask: "What four things go in the record of the check?" },
    { t: "GPS: current database; approach retrievable by name; RAIM check for non-WAAS", kw: [/database|raim/], ask: "What is the equivalent preflight item for the IFR GPS?" }
  ],
  wrong: [
    { kw: /airborne.{0,30}(plus or minus |within |\+\/- ?)4\b|ground.{0,30}(plus or minus |within )6\b/, say: "Tolerances reversed", fix: "Ground checks (VOT or ground checkpoint) are plus or minus 4 degrees; airborne checks are plus or minus 6. A dual check is 4 degrees between the two receivers, on the ground or in the air." }
  ] },

{ id: "ex-ifr-08", area: "ifrproc", exams: ["ipc"], ref: "14 CFR 91.175(i), (j); AIM 5-4-7, 5-4-9",
  q: "You're being vectored at 4,000 feet, 15 miles from the airport. The controller says: 'Turn left heading 300, cleared ILS runway 27 approach.' The glideslope intercept altitude on the plate is 2,200. What altitude do you fly, and when can you descend? And would you fly the procedure turn shown on the plate?",
  model: "I stay at 4,000. On a radar vector or any unpublished route, when I'm cleared for the approach I must maintain the last assigned altitude until I'm established on a segment of a published route or of the instrument approach procedure. Only then do the published altitudes apply, and I can descend to the altitude published for that segment. Normally the controller would say 'maintain 2,200 until established on the localizer'; because that was left out I ask. Being established means on the localizer, not just pointed at it. As for the procedure turn: no. I may not fly a procedure turn when I'm radar vectored to the final approach course, when the route I'm on is marked NoPT, when I'm conducting a timed approach from a holding fix, or when I'm cleared straight-in, unless ATC specifically clears me for it. When one is required, I stay within the charted distance, usually 10 miles, at no more than 200 knots, turning on the side shown.",
  points: [
    { t: "Maintain the last assigned altitude until established on a published segment", kw: [/maintain|stay|remain|hold/, /4000|last assigned|until established|assigned altitude/], ask: "You've been cleared for the approach on a vector. What altitude do you hold, and until when?" },
    { t: "Once established on a published route or approach segment, published altitudes apply", kw: [/established|on the localizer|published/], ask: "At what moment are you allowed to leave 4,000 for the charted altitudes?" },
    { t: "If the clearance is unclear or incomplete, ask ATC", kw: [/ask|query|clarif|verify|confirm|request/], ask: "The controller left out the 'maintain until established' altitude. What do you do?" },
    { t: "No procedure turn when vectored to final, on a NoPT route, timed from a hold, or cleared straight-in", kw: [/vector|no ?pt|straight in|timed/], ask: "When are you not allowed to fly the procedure turn?" },
    { t: "Procedure turn limits: within the charted distance (typically 10 NM), 200 KIAS maximum", kw: [/\b10\b|\b200\b|charted distance|remain within/], ask: "When you do fly a procedure turn, what are the distance and speed limits?" }
  ],
  wrong: [
    { kw: /(descend|go down|start down) (to )?(2200|the (glide ?slope )?intercept altitude) (now|right away|immediately|when cleared)/, say: "Descend to 2,200 as soon as you're cleared", fix: "Cleared for the approach on a vector means maintain the last assigned altitude until established on a published segment (91.175(i))." }
  ] },

{ id: "ex-ifr-09", area: "ifrproc", exams: ["ipc"], ref: "AIM 7-3 (Cold Temperature Barometric Altimeter Errors); AIM 7-2-3; PHAK Ch. 8",
  q: "January, minus 22 Celsius at a mountain airport. The approach plate has a small snowflake with 'minus 18 C' next to it. What is that telling you, what does cold do to your altimeter, and what do you actually do on the approach?",
  model: "In colder-than-standard air the altimeter over-reads: my true altitude is lower than indicated, and the error grows with height above the altimeter source and with how cold it is. 'From hot to cold, look out below.' The snowflake marks a cold temperature airport. When the reported temperature is at or below the temperature next to it, I must correct the published altitudes on the designated segments of the approach, using the correction table in the AIM: I take the height above the airport and the temperature and add the correction to the published altitude. I do not touch the altimeter setting. I tell ATC about the corrected altitudes I'll be flying on every segment except the final segment; the corrected MDA or DA doesn't need to be reported. Every day, before taxi, I also check the altimeter against field elevation: a difference of 75 feet or more makes it questionable.",
  points: [
    { t: "Cold air: true altitude is lower than indicated (the altimeter reads high)", kw: [/lower than indicated|reads? (too )?high|over ?read|true altitude (is )?lower|look out below|lower than (the altimeter|it) (shows|says|reads)/], ask: "In very cold air, are you higher or lower than the altimeter says?" },
    { t: "Snowflake symbol = cold temperature airport with a trigger temperature", kw: [/cold temperature (airport|restricted)|snowflake|\bcta\b/], ask: "What does the snowflake symbol on the plate designate?" },
    { t: "At or below that temperature: add the AIM table correction to published altitudes on the designated segments", kw: [/correct|add/, /altitude|table|segment/], ask: "The reported temperature is below the number by the snowflake. What do you do to the charted altitudes?" },
    { t: "Do not change the altimeter setting", kw: [/not (change|adjust|touch)|dont (change|adjust|touch)|leave the altimeter|altimeter setting/], ask: "Do you make the correction with the Kollsman window?" },
    { t: "Advise ATC of the corrected altitudes on all but the final segment", kw: [/atc|controller|advise|tell|report|request/], ask: "Who needs to know about the corrections, and for which segments?" },
    { t: "Preflight altimeter check: within 75 ft of field elevation", kw: [/\b75\b/], ask: "On the ground with the current setting, how close to field elevation must the altimeter read?" }
  ],
  wrong: [
    { kw: /(higher than indicated|altimeter reads? (too )?low)(?!.{0,30}(warm|hot))/, say: "In cold air you're higher than indicated", fix: "Cold air is denser, so pressure levels are lower: your true altitude is lower than indicated." }
  ] },

/* ---------------- Lost communications ---------------- */
{ id: "ex-lc-01", area: "lostcomm", exams: ["ipc"], ref: "14 CFR 91.185(a), (b); AIM 6-4-1, 6-4-2, 6-4-3",
  q: "IFR in the Seminole, level at 7,000, between layers in good visibility with the ground in sight through breaks. You realize you haven't heard anyone on the frequency for ten minutes, and ATC doesn't answer. Go.",
  model: "First I troubleshoot: volume and squelch, the right frequency selected, the audio panel, headset plugs, the other radio, the previous frequency, circuit breakers and the alternator. I try another facility, Flight Service, or 121.5, and I listen on the voice channel of a VOR. If that fails I squawk 7600. Then 91.185: if the failure happens in VFR conditions, or I reach VFR conditions afterward, I continue the flight under VFR and land as soon as practicable. That doesn't mean at the first runway I see, and it doesn't mean pressing on to the destination for hours; it means a suitable airport without undue delay, and then I telephone ATC. Only if I can't maintain VFR do I fly the IFR lost-comm route and altitude rules. And I'm the pilot in command: if this is combined with something else, like an electrical failure, I use my emergency authority.",
  points: [
    { t: "Troubleshoot: volume, frequency, audio panel, headset, other radio, previous frequency, breakers", kw: [/troubleshoot|volume|frequency|head ?set|other radio|second radio|com ?2|audio panel|breaker|previous/], ask: "Before you conclude the radios have failed, what do you check?" },
    { t: "Try other ways to reach ATC: another facility, Flight Service, 121.5", kw: [/121\.5|flight service|\bfss\b|another (facility|frequency)|guard|cell ?phone|phone/], ask: "Your assigned frequency is dead. Who else can you try?" },
    { t: "Squawk 7600", kw: [/7600/], ask: "What transponder code?" },
    { t: "In VFR conditions (or if you reach them): continue VFR", kw: [/vfr|visual/, /continue|remain|stay|maintain|proceed/], ask: "You're in visual conditions. Does 91.185 want you to continue IFR to your destination?" },
    { t: "Land as soon as practicable, then notify ATC", kw: [/as soon as practica|practicable|practical|suitable airport|nearest suitable/], ask: "How soon must you land? What is the exact phrase?" }
  ],
  wrong: [
    { kw: /7700|7500/, say: "Squawk 7700", fix: "Lost communications is 7600. 7700 is for an emergency, which this may become, and 7500 is unlawful interference." },
    { kw: /continue (ifr |on )?(to|toward) (the |my )?(destination|clearance limit) (and|then) (shoot|fly|hold)(?!.{0,40}(only if|if (i )?cant|imc))/, say: "Continue IFR to the destination", fix: "In VFR conditions the rule is to remain VFR and land as soon as practicable. The route and altitude rules are for when you cannot." }
  ] },

{ id: "ex-lc-02", area: "lostcomm", exams: ["ipc"], ref: "14 CFR 91.185(c)(1), (c)(2); AIM 6-4-1",
  q: "Now it's solid IMC. Your clearance was: 'cleared to the destination airport via Victor 4, climb and maintain 6,000, expect 8,000 one-zero minutes after departure.' The radio dies three minutes after takeoff. Along Victor 4 the MEAs are 5,000, then 9,000 for one segment, then 5,000 again. What route and what altitudes do you fly?",
  model: "Route goes in the order Assigned, Vectored, Expected, Filed. I fly the route in my last clearance, Victor 4. If I had been on a radar vector I would go direct to the fix, route or airway named in the vector clearance; with no assigned route, the route ATC said to expect; and failing that, the route I filed. Altitude is the highest of three for each route segment: the altitude last assigned, the minimum IFR altitude for that segment, and the altitude ATC told me to expect. The expected altitude only counts from the time or fix that came with it. So I maintain 6,000 until ten minutes after departure, then climb to 8,000. For the segment with the 9,000 MEA I climb to 9,000, and when that segment is behind me I descend back to 8,000, because 8,000 is then the highest of the three, even though the MEA is 5,000.",
  points: [
    { t: "Route order: Assigned, Vectored (direct to the fix or airway in the vector clearance), Expected, Filed", kw: [/assigned|last clearance|cleared route|victor 4|v4/, /expect|filed|vector|avef|avenue f/], ask: "In what order of priority do you choose your route?" },
    { t: "Altitude: the highest of last assigned, minimum IFR altitude (MEA), and expected, for each segment", kw: [/highest/], ask: "How do you choose an altitude from the assigned altitude, the MEA and the expected altitude?" },
    { t: "Maintain 6,000 until ten minutes after departure, then climb to 8,000", kw: [/8000/, /10 minutes|after 10|at 10|then (climb|go)/], ask: "When do you leave 6,000 for 8,000?" },
    { t: "Climb to 9,000 for the segment where the MEA is 9,000", kw: [/9000/], ask: "What do you do when you reach the segment with the 9,000-foot MEA?" },
    { t: "After that segment descend back to 8,000 (highest of 6,000 / 8,000 / 5,000), not to the MEA", kw: [/(back|down|descend|return) to 8000|8000 (again|for the rest|after)|descend.{0,30}8000/], ask: "Past the high segment the MEA is 5,000 again. What altitude do you fly?" }
  ],
  wrong: [
    { kw: /(back|down|descend|return) to (5000|6000|the mea)/, say: "Descend to the MEA or back to 6,000", fix: "You take the highest of assigned (6,000), expected (8,000, now in effect) and the MEA (5,000): that's 8,000." },
    { kw: /(climb|go) (to|up to) 8000 (immediately|right away|at once)/, say: "Climb to 8,000 immediately", fix: "The expected altitude applies only from the time or fix ATC gave with it: here, ten minutes after departure." }
  ] },

{ id: "ex-lc-03", area: "lostcomm", exams: ["ipc"], ref: "14 CFR 91.185(c)(3); AIM 6-4-1",
  q: "Still no radio, still in the clouds. You were cleared to the destination airport and filed an hour and forty en route, and you reach the area fifteen minutes ahead of your filed time. Separate case: you were cleared only as far as a VOR short of the airport and told 'expect further clearance 2140.' In each case, when do you leave, and when do you start the approach?",
  model: "The rule depends on whether the clearance limit is a fix from which an approach begins. If it is, I begin my descent and approach as close as possible to the expect-further-clearance time if I was given one, and if not, as close as possible to my estimated time of arrival, calculated from the filed or amended estimated time en route. If the clearance limit is not a fix from which an approach begins, I leave it at the expect-further-clearance time if I got one, or on arrival over it if I didn't, proceed to a fix from which an approach begins, and start the descent and approach as close as possible to the ETA. So in the first case, cleared to the airport and early, I go to an initial approach fix for the approach I've chosen and hold there until my ETA, then fly the approach. In the second case I hold at the VOR until 2140, then proceed to the initial approach fix and begin the approach as close as possible to my ETA. ATC is watching the 7600 target and clearing the airspace for exactly that.",
  points: [
    { t: "The rule turns on whether the clearance limit is a fix from which an approach begins", kw: [/fix from which an approach|approach (begins|starts)|initial approach fix|\biaf\b/], ask: "What question do you ask about your clearance limit to know which rule applies?" },
    { t: "With an EFC: leave the clearance limit (or begin the approach) at the EFC time", kw: [/efc|expect further clearance|2140/], ask: "You were given an expect-further-clearance time of 2140 at the VOR. When do you leave it?" },
    { t: "Without an EFC: begin descent and approach as close as possible to the ETA", kw: [/\beta\b|estimated time of arrival|filed (time|ete)|estimated time en ?route|\bete\b/], ask: "With no EFC time, what time governs when you start down?" },
    { t: "ETA is calculated from the filed or amended estimated time en route", kw: [/filed|amended|flight plan/], ask: "Which ETA: the one you now expect, or the one ATC has?" },
    { t: "If you arrive early: hold at the approach fix until that time", kw: [/hold/], ask: "You reach the initial approach fix fifteen minutes early. What do you do?" }
  ],
  wrong: [
    { kw: /(start|begin|shoot|fly) the approach (immediately|right away|as soon as i (get|arrive))/, say: "Start the approach as soon as you arrive", fix: "Arriving early, you hold at the fix and begin the descent and approach as close as possible to the EFC or the ETA, because that is when ATC expects you." }
  ] },

/* ---------------- Alternates & fuel ---------------- */
{ id: "ex-af-01", area: "altfuel", exams: ["ipc"], ref: "14 CFR 91.169(a), (b)",
  q: "Your ETA at the destination is 2100Z. The TAF there reads: FM041900 18008KT 5SM BR BKN018 OVC040. The airport has an ILS. Do you have to file an alternate? Give me the rule precisely.",
  model: "Yes. An alternate must be filed unless the destination has a published instrument approach procedure and, from 1 hour before to 1 hour after my estimated time of arrival, the weather reports or forecasts indicate a ceiling of at least 2,000 feet above the airport elevation and visibility of at least 3 statute miles. That's the 1-2-3 rule. Here, from 2000Z to 2200Z the forecast is 5 miles, which is fine, but the ceiling is broken at 1,800, which is below 2,000, so an alternate is required. And if the destination had no instrument approach at all, I'd need an alternate no matter how good the weather was.",
  points: [
    { t: "Window: from 1 hour before to 1 hour after the ETA", kw: [/\b1 hour|\ban hour|2000z|2000 to 2200|20 to 22/, /before|after|plus|minus|either side|2200/], ask: "Over what period around your ETA is the forecast examined?" },
    { t: "Ceiling at least 2,000 ft above airport elevation", kw: [/\b2000\b/], ask: "What ceiling lets you skip the alternate?" },
    { t: "Visibility at least 3 statute miles", kw: [/\b3\b/, /mile|sm|visib/], ask: "And what visibility?" },
    { t: "The destination must also have a published instrument approach, or an alternate is always required", kw: [/instrument approach|published approach|\biap\b|no approach/], ask: "Clear and a million forecast, but the destination has no instrument approach. Alternate or not?" },
    { t: "Here: BKN018 is below 2,000, so an alternate is required", kw: [/1800|bkn018|broken/, /alternate|required|yes|below|less/], ask: "Apply it to this TAF. Which element fails the test?" }
  ],
  wrong: [
    { kw: /\b600\b|\b800\b/, say: "600-2 / 800-2", fix: "Those are the minimums an airport must be forecast to have in order to be listed as your alternate. Whether you need an alternate at all is the 1-2-3 test: 2,000 and 3, one hour either side of ETA." }
  ] },

{ id: "ex-af-02", area: "altfuel", exams: ["ipc"], ref: "14 CFR 91.169(c); TPP Alternate Minimums section",
  q: "So you need an alternate. What weather must an airport have for you to list it as one, where could those numbers be different, and when you actually divert there, what minimums do you fly to?",
  model: "At my estimated time of arrival at the alternate, the forecast must be at or above the alternate minimums. The standard ones are a 600-foot ceiling and 2 statute miles visibility if the airport has a precision approach, and 800 feet and 2 miles for a non-precision approach. But the approach procedure may specify its own: a triangle with an A on the plate means non-standard alternate minimums, which I look up in the TPP, and 'A NA' means that approach can't be used to qualify the airport as an alternate, often because there is no weather reporting or the navaid is unmonitored. If the alternate has no instrument approach at all, the forecast must allow a descent from the MEA, an approach and a landing under basic VFR. All of that is for planning. Once I actually divert, the alternate is simply my new destination and I fly the approach to its published landing minimums.",
  points: [
    { t: "Judged at the ETA at the alternate", kw: [/\beta\b|estimated time of arrival|time of arrival|when i (would )?(get|arrive)/], ask: "For what time must the alternate's forecast meet the minimums?" },
    { t: "Precision approach: 600 ft ceiling and 2 SM", kw: [/\b600\b/], ask: "Standard alternate minimums with a precision approach?" },
    { t: "Non-precision approach: 800 ft ceiling and 2 SM", kw: [/\b800\b/], ask: "And with only a non-precision approach?" },
    { t: "Triangle-A = non-standard alternate minimums; 'A NA' = not authorized as an alternate", kw: [/non ?standard|triangle|\ba na\b|not authorized|alternate minimums (section|page)/], ask: "What does a triangle with an A on the approach plate mean? And A NA?" },
    { t: "No instrument approach at the alternate: descent from the MEA, approach and landing under basic VFR", kw: [/basic vfr|vfr (conditions|descent)|from the mea/], ask: "Can an airport without an instrument approach be your alternate? What must the forecast allow?" },
    { t: "After diverting, the published landing minimums for the approach apply", kw: [/published (landing )?minimums|landing minimums|approach minimums|planning|only for (filing|planning)/], ask: "You've diverted and you're on the ILS at the alternate. Do you have to break out at 600 feet?" }
  ],
  wrong: [
    { kw: /(break out|descend|go) (no lower than|only (down )?to|at) (600|800)/, say: "You can only descend to 600 or 800 feet at the alternate", fix: "Alternate minimums are a flight-planning requirement. When you fly the approach, the published DA or MDA and visibility apply." }
  ] },

{ id: "ex-af-03", area: "altfuel", exams: ["ipc"], ref: "AIM 1-1-17 (GPS), 1-1-18 (WAAS); 14 CFR 91.169(c)",
  q: "Both your destination and the alternate you'd like have only RNAV (GPS) approaches. Can you file that? It depends on your GPS, so answer for a non-WAAS box and for a WAAS box.",
  model: "With a non-WAAS GPS, TSO-C129 or C196, I can plan a GPS-based approach at the destination or at the alternate, but not at both. One of the two has to have an approach I can fly without GPS, with the ground navaid operating and my airplane equipped for it. I also need a RAIM prediction for the GPS approach I plan to use. With WAAS, TSO-C145 or C146, I may plan RNAV (GPS) approaches at both. But at the alternate I have to plan on the LNAV or circling line of minimums, not LPV, unless I have approved baro-VNAV for LNAV/VNAV. That makes it a non-precision approach for planning, so the forecast at the alternate has to meet 800 and 2 unless non-standard alternate minimums are published. When I actually get there, if the box shows LPV available, I can fly the LPV.",
  points: [
    { t: "Non-WAAS (TSO-C129/C196): GPS approach at the destination or the alternate, not both", kw: [/not (at )?both|either|1 or the other|only 1/], ask: "With a non-WAAS GPS, at how many of the two airports may you plan a GPS approach?" },
    { t: "The other airport needs a non-GPS approach you are equipped to fly", kw: [/non ?gps|ground based|\bils\b|\bvor\b|conventional|other than gps|without gps/], ask: "What must the other airport have?" },
    { t: "Non-WAAS also needs a RAIM prediction", kw: [/raim/], ask: "What integrity check does the non-WAAS unit need before you rely on it for the approach?" },
    { t: "WAAS (TSO-C145/C146): GPS approaches may be planned at both", kw: [/waas/, /both|alternate/], ask: "What changes if the airplane has WAAS?" },
    { t: "At the alternate, plan on LNAV or circling minimums (non-precision: 800-2), not LPV", kw: [/lnav|circling|non ?precision|\b800\b/], ask: "With WAAS, which line of minimums do you use to qualify the alternate, and which alternate minimums go with it?" }
  ],
  wrong: [
    { kw: /(plan|use|file) (on |for )?(the )?lpv (minimums? )?(at|for) the alternate(?!.{0,30}(not|cant|cannot))|lpv.{0,30}600 (and )?2/, say: "Plan the alternate on LPV minimums with 600-2", fix: "For alternate planning a WAAS user must use the LNAV or circling line, which is non-precision: 800-2 unless otherwise published." }
  ] },

{ id: "ex-af-04", area: "altfuel", exams: ["ipc", "me"], ref: "14 CFR 91.167; 91.151",
  poh: true,
  q: "Fuel. You've planned 2 hours 30 to the destination and 30 minutes from there to the alternate in the Seminole, and for this exercise use 20 gallons an hour total. How much fuel does the regulation require at takeoff, and how does that compare with what the airplane holds?",
  model: "IFR fuel is enough to fly to the first airport of intended landing, then from there to the alternate when one is required, and then for 45 minutes at normal cruising speed. Here that is 50 gallons to the destination, 10 to the alternate, and 15 for the 45-minute reserve: 75 gallons at 20 an hour. The Seminole holds 108 usable, so I have about 33 gallons, a bit over an hour and a half, beyond the legal minimum. But the legal figure ignores taxi, takeoff and climb fuel, the heater at about half a gallon an hour, headwinds stronger than forecast, holding, and a missed approach before the diversion, so I plan with real numbers from the POH and land with at least an hour in the tanks. If I'm ever going to land with less than my planned reserve, I tell ATC 'minimum fuel' early, and declare an emergency if it comes to that. For comparison, VFR is 30 minutes by day and 45 at night.",
  points: [
    { t: "Fuel to the first airport of intended landing", kw: [/destination|first airport|intended landing/], ask: "What is the first leg the fuel must cover?" },
    { t: "Then to the alternate (when one is required)", kw: [/alternate/], ask: "And after the destination?" },
    { t: "Then 45 minutes at normal cruising speed", kw: [/\b45\b/], ask: "How big is the IFR reserve, and at what power?" },
    { t: "Arithmetic: 50 + 10 + 15 = 75 gallons", kw: [/\b75\b/], ask: "At 20 gallons an hour, what does that add up to for this flight?" },
    { t: "Seminole holds 108 usable; add taxi, climb, heater, winds, holding and a missed approach to the legal figure", kw: [/\b108\b|taxi|climb|heater|wind|holding|missed|margin|extra|more than (the )?(legal|minimum)/], ask: "Is 75 gallons what you'd actually depart with? What does the legal number leave out?" }
  ],
  wrong: [
    { kw: /\b30 minutes? (reserve|at)|reserve (of|is) 30/, say: "30-minute reserve", fix: "Thirty minutes is the day VFR reserve. IFR is 45 minutes at normal cruising speed, after the destination and the alternate." }
  ] },

/* ---------------- Approaches ---------------- */
{ id: "ex-ap-01", area: "approaches", exams: ["ipc"], ref: "Instrument ACS VI.A, VI.B; Instrument Procedures Handbook Ch. 4",
  q: "ATC says 'expect the ILS runway 27.' You have a few quiet minutes. Brief the approach to me the way you would to yourself, and tell me what you're setting up in the airplane as you go.",
  model: "I confirm I have the right chart: airport, ILS runway 27, current. I get the weather and compare it with the minimums. Frequencies: localizer tuned and identified, the final approach course of 270 set, the missed approach navaid or GPS set up. Then altitudes: the minimum safe altitude, the altitude until established, the glideslope intercept altitude, and the decision altitude, with the touchdown zone elevation so I know how high that is above the runway. Visibility required, and what approach lighting to expect when I break out. Then the missed approach, out loud: the first heading and altitude, and where I hold. I read the notes: inoperative components, altimeter source, anything not authorized. Then how I'll fly it: speeds and configuration, when the gear comes down, the before-landing checklist, how I identify the missed approach point, and a go-around if I'm not stabilized. On a non-precision approach I'd add the step-down fixes, timing or distance to the missed approach point, and the VDP.",
  points: [
    { t: "Right procedure and chart, current; weather compared with minimums", kw: [/chart|plate|procedure|current|weather|atis/], ask: "What do you verify before you read a single number off the plate?" },
    { t: "Frequencies tuned and identified; final approach course set", kw: [/frequenc|identif|localizer|course|tuned|\b270\b/], ask: "What do you set and identify in the radios?" },
    { t: "Altitudes: intercept altitude, DA or MDA, touchdown zone elevation", kw: [/\bda\b|decision altitude|\bmda\b|minimums?|intercept|tdze|altitudes?/], ask: "Which altitudes do you brief?" },
    { t: "Missed approach procedure: first heading and altitude, and the hold", kw: [/missed/], ask: "What do you brief so that it is already in your head at minimums?" },
    { t: "Visibility required and the runway environment and lighting to expect", kw: [/visib|\blights?\b|lighting|runway environment|rvr/], ask: "What will you be looking for at minimums, and how much visibility do you need?" },
    { t: "Aircraft: speeds, configuration, checklist, stabilized approach or go around", kw: [/speed|configur|gear|flaps|checklist|stabiliz/], ask: "That's the chart. What about the airplane?" }
  ],
  wrong: [] },

{ id: "ex-ap-02", area: "approaches", exams: ["ipc"], ref: "14 CFR 91.175(c), (d), (e)",
  q: "You're at decision altitude on the ILS, 200 feet above the touchdown zone, and all you can see is a row of approach lights going off into the murk. Can you continue? Give me everything the regulation requires before you go below DA or MDA, and before you land.",
  model: "Three things, all at once. One, the aircraft is continuously in a position from which a descent to a landing on the intended runway can be made at a normal rate of descent using normal maneuvers. Two, the flight visibility is not less than the visibility prescribed for the approach. Three, at least one of the listed visual references for the intended runway is distinctly visible and identifiable: the approach light system; the threshold, its markings or lights; the runway end identifier lights; the visual glideslope indicator; the touchdown zone, its markings or lights; or the runway, its markings or lights. With only the approach lights in sight I may continue, but not below 100 feet above the touchdown zone elevation unless I can also see the red terminating bars or the red side row bars. To land I still need the prescribed flight visibility. If at any time below DA or MDA those conditions aren't met, I go missed immediately.",
  points: [
    { t: "Continuously in a position to land on the intended runway with a normal descent rate and normal maneuvers", kw: [/normal (rate|descent|maneuver)|position (to|from which)/], ask: "What does the rule say about your position and the descent to the runway?" },
    { t: "Flight visibility not less than that prescribed for the approach", kw: [/flight visibility|visibility/], ask: "Which visibility counts, and who determines it?" },
    { t: "At least one listed visual reference for the intended runway distinctly visible and identifiable", kw: [/threshold|\breil|runway end identifier|\bvasi|\bpapi|visual glide|touchdown zone|runway (lights|markings)|the runway|visual references?/], ask: "Name some of the visual references that allow descent below DA." },
    { t: "Approach lights alone: no lower than 100 ft above TDZE", kw: [/\b100\b/], ask: "With only the approach lights in sight, how low may you go?" },
    { t: "Unless the red terminating bars or red side row bars are also visible", kw: [/red (terminating|side|bars?)|terminating bars?|side row/], ask: "What must you see in the lighting system to continue below that height?" },
    { t: "If the requirements are not met below DA/MDA or at the missed approach point: missed approach immediately", kw: [/missed|go around/], ask: "At 80 feet the lights fade and you have nothing else. What do you do?" }
  ],
  wrong: [
    { kw: /(reported|tower|ground|atis|rvr) visibility (is what|must|has to|controls|counts)/, say: "Reported visibility controls", fix: "Under Part 91, 91.175(c) and (d) refer to flight visibility, as observed by the pilot from the cockpit." }
  ] },

{ id: "ex-ap-03", area: "approaches", exams: ["ipc"], ref: "AIM 5-4 (Instrument Approach Procedure Charts: RNAV minima), 1-1-18 (WAAS)",
  q: "You load an RNAV (GPS) approach. The minimums section has four lines: LPV, LNAV/VNAV, LP on another chart, and LNAV. Explain each one, which have a DA and which an MDA, and how you know which line you're allowed to fly today.",
  model: "LPV is localizer performance with vertical guidance: WAAS lateral and vertical guidance that flies like an ILS, to a decision altitude that can be as low as 200 feet and half a mile. LNAV/VNAV has lateral guidance plus an approved vertical path, from WAAS or from baro-VNAV, and is also flown to a decision altitude, usually higher than LPV. LP is localizer performance without vertical guidance: WAAS lateral precision, flown to an MDA, published where terrain or obstacles don't allow a vertically guided procedure. LNAV is basic GPS lateral guidance to an MDA. Which one I may fly depends on my equipment and on what the navigator annunciates on the day: I check the annunciation before the final approach fix and use the minimums for that line. If LPV isn't available and it downgrades to LNAV, I fly to the LNAV MDA. An advisory glidepath such as LNAV+V is only advisory: the MDA and any step-down fixes still apply.",
  points: [
    { t: "LPV: WAAS lateral and vertical guidance to a DA (as low as 200 ft and 1/2 SM)", kw: [/lpv/, /\bda\b|decision|vertical|waas|\bils\b|\b200\b/], ask: "What is LPV, what equipment does it need, and is it flown to a DA or an MDA?" },
    { t: "LNAV/VNAV: vertical path from WAAS or baro-VNAV, flown to a DA", kw: [/lnav vnav|vnav/, /\bda\b|decision|baro|vertical/], ask: "What provides the vertical path for LNAV/VNAV, and what kind of minimum is it?" },
    { t: "LP and LNAV: lateral guidance only, flown to an MDA", kw: [/\bmda\b|minimum descent|lateral only|no vertical|non ?precision/], ask: "Which of the lines have no vertical guidance, and what kind of minimum do they use?" },
    { t: "Fly the line your equipment annunciates; check it before the final approach fix", kw: [/annunciat|display|shows|box (says|shows)|before the (faf|final approach fix)|equipment/], ask: "How do you know, on the day, which line of minimums applies to you?" },
    { t: "A downgrade to LNAV means the LNAV MDA; advisory glidepath (+V) does not replace the MDA or step-downs", kw: [/downgrad|advisory|\+v|plus v|step ?downs?|lnav (mda|minimums)/], ask: "On the intermediate segment the annunciation changes from LPV to LNAV. Now what?" }
  ],
  wrong: [
    { kw: /lpv (is|are) (a )?(mda|minimum descent)|lnav (is|has|uses) (a )?(da|decision altitude)\b(?!.{0,10}vnav)/, say: "LPV to an MDA or LNAV to a DA", fix: "LPV and LNAV/VNAV have vertical guidance and use a DA. LP and LNAV are lateral only and use an MDA." }
  ] },

{ id: "ex-ap-04", area: "approaches", exams: ["ipc"], ref: "14 CFR 91.175(e); AIM 5-4-21 (Missed Approach); AIM 5-3-3",
  q: "Missed approaches. When exactly are you required to go missed, how do you fly it if you decide to abandon the approach two miles before the missed approach point, and what's different if you lose sight of the runway while circling?",
  model: "I must execute the missed approach when I reach the missed approach point, or the DA on a precision approach, without the required visual references and visibility; any time I'm below the MDA or DA and those requirements stop being met; and when circling, whenever an identifiable part of the airport is not distinctly visible, unless it's only blocked for a moment by a normal bank. If I abandon the approach early, I do not turn right away: I continue along the approach course to the missed approach point at or above the MDA or DA, climbing if I like, and only then begin the turns in the published procedure, because obstacle protection for the missed approach starts at the missed approach point. From a circle, I make the initial climbing turn toward the landing runway, continue the turn until I'm established on the missed approach course, and then fly the published procedure. In every case: power, pitch for the climb, positive rate, gear and flaps up, then tell ATC I'm missed and what I want next.",
  points: [
    { t: "At the MAP or DA without the required visual references and visibility", kw: [/\bmap\b|missed approach point|\bda\b|decision|minimums/, /visual|runway|see|sight|references?|visibility/], ask: "At what point on the approach is the missed approach mandatory?" },
    { t: "Any time below DA or MDA that the 91.175(c) requirements are no longer met", kw: [/below (the )?(mda|da|minimums)|lose (sight|the runway|visual)|lost (sight|the runway|visual)|no longer|any time/], ask: "You had the runway at 300 feet and lost it at 150. What then?" },
    { t: "Early missed: fly to the MAP at or above MDA/DA before turning", kw: [/(to|until|reach|at) the (map|missed approach point)|before (turning|any turn|i turn)|not turn|dont turn|do not turn|no turns? (until|before)/], ask: "You go missed two miles before the missed approach point. May you start the published turn right there?" },
    { t: "From a circle: initial climbing turn toward the landing runway, then onto the missed approach course", kw: [/toward the (landing )?runway|towards? the (landing )?runway|over the (airport|runway)/], ask: "Circling, you lose the runway. Which way is your first turn?" },
    { t: "Fly it, then report the missed approach to ATC with your request", kw: [/report|tell atc|advise|call (atc|tower|approach)|atc/], ask: "After the airplane is climbing and cleaned up, who do you tell?" }
  ],
  wrong: [
    { kw: /turn (immediately|right away|straight away) (to|onto|toward) the (missed|published)/, say: "Turn immediately when you decide to go missed", fix: "Obstacle clearance for the missed approach is predicated on starting it at the MAP. Climb, but fly to the MAP before turning unless ATC says otherwise." }
  ] },

{ id: "ex-ap-05", area: "approaches", exams: ["ipc", "me"], ref: "AIM 5-4-20 (Approach and Landing Minimums), 5-4-7, 5-4-21; 14 CFR 91.175(e)(2)",
  poh: true,
  q: "The only approach in is a VOR-A with circling minimums: Category A 800 feet, Category B 840. You'll fly it in the Seminole and circle to land on runway 18. Which category are you, how much room do you have, and what are the rules while you're circling?",
  model: "Approach category comes from VREF, or 1.3 times VSO if no VREF is specified, at maximum landing weight. The Seminole's VSO is 55, so 1.3 times that is about 72 knots: Category A, which is below 91 knots. Category B is 91 up to but not including 121. If I'll actually circle faster than 90, say at 100 knots with an engine out, I should use the Category B minimums, because the protected area is sized by speed. That area is built from arcs around each runway end: 1.3 nautical miles for Category A and 1.5 for B on older procedures, and for procedures with the expanded areas, shown by a white C on a black square in the minimums line, the radius depends on the MDA altitude and is larger, for example 1.7 miles or more for Category B. While circling I stay at or above the circling MDA until I'm in a position to make a normal descent to the runway, I stay inside the protected area, I keep an identifiable part of the airport in sight the whole time, and I follow any restriction on the chart such as 'circling not authorized west of runway 18.' If I lose sight of the airport: climbing turn toward the runway and the missed approach.",
  points: [
    { t: "Category is based on VREF or 1.3 x VSO at max landing weight: Seminole about 72 kt = Category A (under 91)", kw: [/1\.3|vref|vso/, /category a|cat a|\b72\b|\b91\b|\b90\b/], ask: "How is approach category determined, and what is the Seminole?" },
    { t: "If you circle faster than the category's range, use the higher category's minimums (B: 91 to 120)", kw: [/category b|cat b|higher (category|minimums)|faster|next category/], ask: "You plan to circle at 100 knots. Which minimums should you use?" },
    { t: "Protected area radius: 1.3 NM (A), 1.5 NM (B) standard; expanded areas (inverse C) are larger and vary with MDA altitude", kw: [/1\.3|1\.5|1\.7|expanded|inverse c|negative c|radius/], ask: "How far from the runway ends does your obstacle protection extend?" },
    { t: "Stay at the circling MDA until in position for a normal descent to landing", kw: [/(at|above) (the )?(circling )?(mda|minimums)|not descend|dont descend|normal descent|until (i am |im )?in (a )?position/], ask: "When may you leave the circling MDA?" },
    { t: "Keep an identifiable part of the airport in sight; if lost, climbing turn toward the runway and go missed", kw: [/in sight|visual (contact|with)|see the (airport|runway)|lose (sight|the airport|the runway)|identifiable part/], ask: "What must you be able to see throughout the circle, and what if you can't?" }
  ],
  wrong: [
    { kw: /category (is )?based on (my |the )?(actual|approach|indicated) speed|category.{0,30}whatever speed/, say: "Category is whatever speed you fly", fix: "The category is fixed by VREF or 1.3 VSO at maximum landing weight. Flying faster doesn't change your category, but you should then use the higher category's minimums." }
  ] },

{ id: "ex-ap-06", area: "approaches", exams: ["ipc"], ref: "AIM 5-4-23 (Visual Approach), 5-4-25 (Contact Approach)",
  q: "Approach offers you 'the visual approach runway 9.' Another day, with 1 mile in haze at an airport you know well, you're thinking about asking for a contact approach. What's the difference, and what are you taking on with each?",
  model: "A visual approach is still an IFR procedure on an IFR flight plan, flown visually. ATC may offer it or I may request it. The reported weather must have a ceiling of at least 1,000 feet and 3 miles visibility, and I must have either the airport or the preceding aircraft I've been told to follow in sight. It isn't an instrument approach procedure, so there is no missed approach segment: if I go around, I stay visual and get instructions from the tower or ATC. I'm responsible for seeing and avoiding, and for wake turbulence separation if I'm following someone. A contact approach can only be requested by the pilot; ATC can't offer it. I need to be clear of clouds with at least 1 mile of flight visibility and a reasonable expectation of continuing that way to the airport, the reported ground visibility must be at least 1 statute mile, and the airport must have a published instrument approach. I take full responsibility for obstacle clearance, which is why I'd hardly ever ask for one, and certainly not after two years away.",
  points: [
    { t: "Visual approach: an IFR procedure; ATC may initiate it", kw: [/visual approach|visual/, /ifr|atc (can|may)|offer|initiat|assign/], ask: "Are you still IFR on a visual approach, and who can initiate it?" },
    { t: "Requires reported ceiling 1,000 ft and visibility 3 SM, with the airport or the preceding aircraft in sight", kw: [/\b1000\b|\b3\b/, /airport|preceding|traffic|aircraft|in sight/], ask: "What weather is needed for a visual approach, and what must you have in sight?" },
    { t: "No missed approach segment: on a go-around remain visual and follow ATC instructions", kw: [/no missed|not an instrument approach|go around|no published missed|remain (clear|visual)/], ask: "What is the missed approach procedure for a visual approach?" },
    { t: "Contact approach: only on the pilot's request", kw: [/pilot (must|has to|needs to)? ?request|request|ask for|cannot (offer|initiate|assign)|cant (offer|initiate|assign)|only the pilot/], ask: "Who may initiate a contact approach?" },
    { t: "Contact: 1 SM, clear of clouds, airport has a published instrument approach; pilot responsible for obstacle clearance", kw: [/\b1 (statute )?(mile|sm)|clear of clouds?|obstacle|obstruction|published (instrument )?approach|instrument approach/], ask: "What conditions apply to a contact approach, and who keeps you clear of obstacles?" }
  ],
  wrong: [
    { kw: /visual approach.{0,60}(cancels?|ends?|terminates?) (my |the |your )?ifr/, say: "A visual approach cancels IFR", fix: "A visual approach is conducted on an IFR flight plan. IFR is cancelled only when you cancel it or land at a towered airport." }
  ] },

{ id: "ex-ap-07", area: "approaches", exams: ["ipc"], ref: "AIM 5-4 (Visual Descent Points); Instrument Procedures Handbook Ch. 4",
  q: "Non-precision approach, MDA 600 feet above the touchdown zone, missed approach point at the runway threshold. You level at MDA and the runway appears right as you reach the missed approach point. Can you land? Explain the VDP and how you'd work one out when the chart doesn't show one.",
  model: "Seeing the runway at the threshold from 600 feet above it, I can't make a normal descent using normal maneuvers to a straight-in landing: that would need a dive. So I go missed, or I circle if circling is authorized and the weather allows. That's what the visual descent point is for. A VDP is a defined point on the final approach course of a straight-in non-precision approach from which a normal descent from the MDA to the runway touchdown point can begin, provided I have the visual references. I shouldn't descend below the MDA before the VDP, even with the runway in sight. If I reach it without the runway, I know a straight-in landing is unlikely and I can prepare for the missed approach, still flying to the missed approach point before turning. Where none is charted, I work one out: for a 3-degree path, height above touchdown divided by 300 gives the distance in nautical miles from the threshold. 600 divided by 300 is 2 miles. Better still, I fly a constant-angle descent to arrive at the MDA near that point instead of diving and driving.",
  points: [
    { t: "Runway first seen at the MAP over the threshold: no normal descent possible, so missed approach (or circle)", kw: [/missed|go around|cant land|cannot land|not land|too (high|steep)/], fkw: [/\bno\b|missed|go around|cant|cannot|not|too (high|steep)/], ask: "So, can you land straight in from there?" },
    { t: "VDP: the point on final from which a normal descent from the MDA to touchdown can begin", kw: [/normal descent|descent from (the )?mda|point (on final )?(from|where)|visual descent point|vdp/], ask: "Define a visual descent point." },
    { t: "Do not descend below the MDA before reaching the VDP, even with the runway in sight", kw: [/not (descend|go) below|dont descend|do not descend|before (the|reaching the) vdp|until the vdp/], ask: "You see the runway a mile before the VDP. May you start down?" },
    { t: "No charted VDP: height above touchdown / 300 = NM from the threshold", kw: [/\b300\b/], ask: "The chart has no VDP. How do you estimate one?" },
    { t: "Here: 600 / 300 = 2 NM from the threshold", kw: [/\b2 (nautical )?(miles?|nm)/], ask: "Work it out for an MDA 600 feet above the touchdown zone." }
  ],
  wrong: [
    { kw: /(the )?(vdp|visual descent point) is the missed approach point|go missed at the vdp|turn at the vdp/, say: "The VDP is where you go missed", fix: "The VDP is not the missed approach point. Past it without the runway, a straight-in landing is unlikely, but you still fly to the MAP before starting the missed approach turns." }
  ] },

{ id: "ex-ap-08", area: "approaches", exams: ["ipc"], ref: "14 CFR 91.175(k); AIM 1-1 (Instrument Landing System); TPP Inoperative Components table",
  q: "Back to the ILS. Name its basic components, tell me how sensitive the localizer and glideslope are, and tell me what you do if, on vectors to final, the glideslope flags, or the NOTAMs say the approach lights are out of service.",
  model: "The basic components are the localizer, the glide slope and the outer marker; a compass locator, radar, a DME, VOR or NDB fix on the procedure, or a suitable RNAV fix can substitute for the outer marker. The approach light system is part of what the minimums assume. The localizer course is adjusted to be 700 feet wide at the runway threshold, full scale left to full scale right, so it gets more sensitive the closer I get. The glide path is normally 3 degrees and only 1.4 degrees thick. I always intercept the glideslope from below at the published altitude. If the glideslope fails or flags, the approach becomes a localizer approach, provided localizer minimums are published and I identify them: I fly to the localizer MDA and I need a way to identify the missed approach point. If the approach lights are out, I go to the inoperative components table in the TPP, or the note on the chart, and raise the required visibility. If the localizer itself fails, there's no approach at all.",
  points: [
    { t: "Components: localizer, glide slope, outer marker (or an authorized substitute)", kw: [/localizer/, /glide ?slope|glide ?path/], ask: "What are the basic components of an ILS?" },
    { t: "Localizer is 700 ft wide at the threshold: sensitivity increases as you get closer", kw: [/\b700\b|more sensitive|sensitivity (increases|gets)|narrow/], ask: "How wide is the localizer course at the threshold, and what does that mean for your corrections on short final?" },
    { t: "Glide path about 3 degrees and 1.4 degrees thick; intercept from below", kw: [/\b3 degrees?|1\.4|from below/], ask: "What is the normal glide path angle, and from which side do you intercept it?" },
    { t: "Glideslope out: fly the localizer approach to the LOC MDA if published", kw: [/localizer (only|approach|minimums|mda)|\bloc\b (only|approach|minimums|mda)|\bmda\b/], ask: "The glideslope flag appears on the intermediate segment. Is the approach over?" },
    { t: "Approach lights out: raise the required visibility per the inoperative components table or chart note", kw: [/inoperative components?|increase (the )?(required )?visibility|higher visibility|visibility (goes up|increases|is raised|penalty)|raise the (required )?visibility/], ask: "The approach lighting system is out of service. What changes about your minimums, and where do you find it?" }
  ],
  wrong: [
    { kw: /(continue|fly|use) (the|to) (ils )?(da|decision altitude) (without|with no|using) (the )?(glide ?slope|gs)/, say: "Continue to the DA without a glideslope", fix: "Without the glideslope you may only use localizer minimums, an MDA, if the procedure publishes them." }
  ] },

/* ---------------- Instruments & navigation ---------------- */
{ id: "ex-in-01", area: "instruments", exams: ["ipc", "c172"], ref: "PHAK Ch. 8 (Pitot-Static Flight Instruments); IFH Ch. 5",
  q: "You're climbing in cloud near the freezing level at a constant pitch and power, and the airspeed indicator starts creeping up: 110, 120, 130. Nothing else has changed. What has failed, how do the other pitot-static failures look, and what do you do?",
  model: "The pitot tube's ram air inlet and its drain hole are both blocked, probably by ice. The pressure trapped in the pitot line can't change, so the airspeed indicator behaves like an altimeter: it reads higher as I climb and lower as I descend. I do not pitch up to chase it. I turn the pitot heat on, hold a known pitch attitude and power setting, and cross-check with groundspeed. If only the ram inlet is blocked and the drain is open, the pressure bleeds off and the airspeed falls to zero. If the static port is blocked, the altimeter freezes at the altitude where it blocked, the vertical speed indicator reads zero, and the airspeed indicator reads lower than actual when I'm above that altitude and higher when I'm below it. The fix for that is the alternate static source. Because cabin pressure is a little lower than outside, on alternate static the altimeter reads slightly high, the airspeed reads slightly high, and the vertical speed shows a momentary climb.",
  points: [
    { t: "Ram inlet and drain both blocked: the airspeed indicator acts like an altimeter (rises in a climb)", kw: [/like an altimeter|as an altimeter|acts as (an )?altimeter|both (blocked|iced)|drain.{0,20}blocked|ram.{0,20}drain/], ask: "Airspeed rising in a steady climb with nothing else changed: which openings are blocked, and what is the indicator behaving like?" },
    { t: "Do not chase the airspeed: pitot heat on, fly known pitch and power", kw: [/pitot heat/], ask: "What do you switch on, and what do you fly by in the meantime?" },
    { t: "Ram inlet blocked with the drain open: airspeed drops to zero", kw: [/zero|0\b|drops? to|falls? to/], ask: "If only the front of the pitot tube ices over and the drain stays open, what does the airspeed indicator do?" },
    { t: "Static port blocked: altimeter freezes, VSI reads zero, airspeed reads wrong (low above, high below)", kw: [/static/, /freez|frozen|stuck|stays|zero|0\b|constant/], ask: "What do the altimeter and the VSI do when the static port is blocked?" },
    { t: "Alternate static source: altimeter and airspeed read slightly high, VSI shows a momentary climb", kw: [/alternate static/], ask: "What is the remedy for a blocked static port, and how does it affect the readings?" }
  ],
  wrong: [
    { kw: /(pitch|pull|nose) up (to|and) (slow|reduce|bleed|correct)|reduce power to slow/, say: "Pitch up to slow down", fix: "The indication is false. Pitching up or pulling power to correct a false overspeed in a climb leads to a real stall. Hold pitch and power and turn on pitot heat." }
  ] },

{ id: "ex-in-02", area: "instruments", exams: ["ipc"], ref: "PHAK Ch. 8 (Gyroscopic Flight Instruments; Magnetic Compass); IFH Ch. 5",
  q: "In a conventional six-pack Seminole, which instruments are gyros, what powers each of them, and how would you notice a vacuum failure? Then you're down to the magnetic compass for heading: what errors do you have to allow for?",
  model: "The attitude indicator and the heading indicator are gyros that are normally driven by the vacuum system, engine-driven pumps with a suction gauge that should read in the green, about 4.5 to 5.5 inches of mercury. The turn coordinator is an electric gyro, deliberately on a different power source so one failure doesn't take all bank information. A vacuum failure is insidious: the suction gauge drops and the two vacuum instruments slowly wind down and start to disagree with the turn coordinator, the compass and the pitot-static instruments. The magnetic compass is only accurate in steady, level, unaccelerated flight. Turning errors, in the northern hemisphere: turning from a northerly heading the compass lags, and from a southerly heading it leads, so I undershoot when rolling out on north and overshoot on south, UNOS. Acceleration errors on east and west headings: accelerating shows a turn to the north, decelerating a turn to the south, ANDS. And I apply the deviation card. For anything precise I use timed standard-rate turns, 3 degrees per second.",
  points: [
    { t: "Attitude and heading indicators: vacuum-driven gyros (suction about 4.5-5.5 in. Hg)", kw: [/vacuum|suction/], ask: "What powers the attitude indicator and the heading indicator in a conventional panel?" },
    { t: "Turn coordinator: electric, a separate power source on purpose", kw: [/turn coordinator/, /electric/], ask: "What powers the turn coordinator, and why is it different?" },
    { t: "Recognizing vacuum failure: low suction; attitude and heading slowly disagree with the other instruments", kw: [/suction (gauge|drops|low)|disagree|slow(ly)?|wind down|tumbl|cross ?check|precess/], ask: "How does a vacuum failure show itself?" },
    { t: "Compass turning error: undershoot north, overshoot south (UNOS)", kw: [/unos|undershoot|overshoot|lags?|leads?/], ask: "Rolling out on north using only the compass, do you roll out early or late?" },
    { t: "Compass acceleration error on east/west headings: accelerate north, decelerate south (ANDS)", kw: [/ands|accelerat/], ask: "On an easterly heading you accelerate. What does the compass show?" },
    { t: "Use timed standard-rate turns (3 degrees per second)", kw: [/timed|standard rate|\b3 degrees/], ask: "What is a more reliable way to turn to a heading without a heading indicator?" }
  ],
  wrong: [
    { kw: /turn coordinator.{0,20}(is |runs on |uses )?vacuum/, say: "The turn coordinator is vacuum-driven", fix: "In the usual installation the turn coordinator is electric, so that a vacuum failure still leaves you a source of bank information." }
  ] },

{ id: "ex-in-03", area: "instruments", exams: ["ipc"], ref: "AIM 1-1-17 (GPS), 1-1-18 (WAAS)",
  q: "GPS integrity. What is RAIM, how many satellites does it take, what's the difference in your preflight between a non-WAAS and a WAAS navigator, and what do you do if you get a RAIM or integrity warning on an approach?",
  model: "RAIM is receiver autonomous integrity monitoring: the receiver checks the satellite signals against each other to detect a faulty one. It needs at least 5 satellites in view, or 4 plus a barometric altimeter input, called baro-aiding, to detect a fault, and 6, or 5 with baro-aiding, to detect and exclude it. With a non-WAAS unit, TSO-C129 or C196, I have to confirm RAIM will be available for the approach at my ETA, with the receiver's prediction function, the FAA's prediction site or Flight Service, and I must carry another approved navigation system appropriate to the route. A WAAS receiver, TSO-C145 or C146, monitors integrity through the WAAS signal, so I check WAAS NOTAMs instead of doing a RAIM prediction, and it allows LPV and LP minimums. In both cases the database must be current and the approach loaded from it by name. If I get an integrity warning before the final approach fix, I don't start the final segment: I ask for another approach or go elsewhere. After the final approach fix, I climb and fly the missed approach.",
  points: [
    { t: "RAIM: the receiver cross-checks satellites to detect a faulty signal (integrity)", kw: [/integrity/], ask: "What do the letters RAIM stand for, in plain words?" },
    { t: "Needs 5 satellites (or 4 with baro-aiding); 6 (or 5 with baro) to detect and exclude", kw: [/\b5\b/, /satellite|baro|\b6\b/], ask: "How many satellites does RAIM need to detect a fault?" },
    { t: "Non-WAAS: RAIM prediction before the approach, and another approved nav system on board", kw: [/predict|raim check|check raim|another (approved )?(means|nav|system)|alternate means|vor|backup/], ask: "With a non-WAAS box, what must you do in preflight and what else must be in the panel?" },
    { t: "WAAS: integrity through WAAS, no RAIM prediction, check WAAS NOTAMs; enables LPV and LP", kw: [/waas/], ask: "How is a WAAS navigator different on those points?" },
    { t: "Warning before the FAF: do not continue the approach. After the FAF: missed approach", kw: [/missed|not (continue|begin|start|descend)|dont (continue|begin|start|descend)|abandon|discontinue|go around/], ask: "The integrity warning comes on a mile inside the final approach fix. What do you do?" }
  ],
  wrong: [
    { kw: /raim.{0,30}\b(3|4) satellites(?!.{0,20}(plus|with|and) (a )?baro)/, say: "RAIM needs 4 satellites", fix: "Four satellites give a position. RAIM needs 5, or 4 plus baro-aiding, to check it." }
  ] },

{ id: "ex-in-04", area: "instruments", exams: ["ipc"], ref: "AIM 1-1 (VOR Minimum Operational Network); AIM 5-3-3; 14 CFR 91.187",
  q: "Halfway through your IFR flight the GPS shows 'loss of integrity' and then loses position altogether: there's interference testing in the area that you missed in the NOTAMs. You're in IMC. What's your plan?",
  model: "First I fly the airplane and tell ATC: loss or impairment of GPS is a required report, and they need to know I can no longer navigate RNAV routes or fly RNAV approaches. I revert to the VORs. The VOR minimum operational network exists for this: in the contiguous U.S. it keeps enough VORs running that I should have VOR signal coverage at 5,000 feet above ground level and higher, and an airport with an ILS or VOR approach that needs no GPS, DME, ADF or radar within 100 nautical miles of wherever I am. So I tune and identify a VOR, get a radial and distance to fix my position, ask ATC for vectors or an airway routing, and plan a conventional approach, ILS, localizer or VOR, at my destination or at a MON airport. That only works if the VOR receivers have a current 30-day check and I still know how to use them, which is why I keep the conventional frequencies set as a backup on every flight.",
  points: [
    { t: "Report the GPS loss to ATC (a required malfunction report) and say what you can no longer do", kw: [/atc|controller|report|advise|tell/], ask: "Who do you tell, and is that report optional?" },
    { t: "Revert to VOR navigation", kw: [/\bvors?\b/], ask: "What do you navigate with now?" },
    { t: "VOR MON: VOR coverage at 5,000 ft AGL and above across the contiguous U.S.", kw: [/5000|minimum operational network|\bmon\b/], ask: "What does the VOR minimum operational network promise about signal coverage?" },
    { t: "A MON airport with an ILS or VOR approach within 100 NM", kw: [/\b100\b/], ask: "How far away, at most, should an airport with a conventional approach be?" },
    { t: "Plan a conventional approach (ILS, LOC or VOR); ask for vectors", kw: [/\bils\b|localizer|vor approach|conventional|vectors/], ask: "What kind of approach can you still fly, and what help do you ask for?" }
  ],
  wrong: [
    { kw: /(continue|keep going|fly) (on )?(the )?(ipad|tablet|foreflight|phone)/, say: "Navigate with the tablet", fix: "A portable device isn't approved IFR navigation, and it is using the same jammed GPS signal. Revert to VOR and ATC." }
  ] },

{ id: "ex-in-05", area: "instruments", exams: ["ipc"], ref: "Instrument ACS IV.B; IFH Ch. 7 (Unusual Attitudes and Recoveries); AFH Ch. 5",
  q: "On the IPC I'll have you close your eyes, put the airplane in an unusual attitude, and hand it back. Give me the recovery for a nose-high attitude and for a nose-low one, in order, and tell me why the order matters.",
  model: "First I recognize which one it is from the instruments: attitude indicator if it's reliable, confirmed by airspeed, altimeter and vertical speed trends and the turn coordinator. Nose-high, airspeed decreasing: add power, lower the nose to reduce the angle of attack and prevent a stall, and level the wings, close to simultaneously, then return to the assigned altitude and heading. Nose-low, airspeed increasing: reduce power to keep the speed from building, level the wings, and only then raise the nose smoothly to level flight. The order matters in the nose-low case because pulling back with the wings still banked tightens the spiral and piles on g; I could overstress the airplane. So bank comes off before pitch comes up. In both cases I make smooth, deliberate inputs, avoid overcontrolling, and once it's level I re-trim and work out what distracted me in the first place.",
  points: [
    { t: "Recognize from the instruments: attitude confirmed by airspeed, altimeter and VSI trends", kw: [/airspeed|altimeter|vsi|vertical speed|attitude indicator|instruments?|trend/], ask: "How do you tell quickly whether you're nose-high or nose-low?" },
    { t: "Nose-high: add power, lower the nose, level the wings", kw: [/add power|full power|increase power|power (up|in|on)/, /lower (the )?nose|nose down|pitch down|reduce (the )?(pitch|angle of attack)|forward|push/], ask: "Nose-high with the airspeed falling: what do you do?" },
    { t: "Nose-low: reduce power first", kw: [/reduce (the )?power|power (back|off|to idle|idle)|throttles? (back|idle)|pull (the )?power/], ask: "Nose-low with the airspeed building: what is the first action?" },
    { t: "Nose-low: level the wings before raising the nose", kw: [/level (the )?wings|wings level|roll (wings )?level/], ask: "In the nose-low recovery, which comes first, pitch or bank?" },
    { t: "Why: pulling with bank on tightens the spiral and can overstress the airplane", kw: [/tighten|spiral|overstress|load factor|g load|g forces?|structur/], ask: "What happens if you pull back before you've rolled the wings level?" }
  ],
  wrong: [
    { kw: /nose low.{0,60}(pull (back|up)|raise the nose) (first|immediately|right away)/, say: "Nose-low: pull up first", fix: "Nose-low: reduce power, level the wings, then raise the nose. Pulling first tightens the spiral and can overstress the airplane." }
  ] },

{ id: "ex-in-06", area: "instruments", exams: ["ipc", "c172", "me"], ref: "Instrument ACS II.C (Instrument Flight Deck Check); AIM 7-2-3; IFH Ch. 5",
  q: "You've started up and you're taxiing out for an IFR departure. What are you checking on the flight instruments and avionics between the ramp and the runway to be satisfied they're fit for flight in cloud?",
  model: "Before taxi: the altimeter set to the current setting should read within 75 feet of the known field elevation. The attitude indicator should erect and stay steady within about five minutes, and I set the miniature airplane. The heading indicator is set to the magnetic compass, the airspeed indicator reads zero, the vertical speed indicator reads zero or I note its error, the clock is running and set, and suction or the standby instruments and electrical indications are normal. While taxiing I check the instruments in turns: the heading indicator and compass turn freely and in the correct direction, the turn coordinator shows the turn while the ball swings to the outside, and the attitude indicator doesn't tip more than about five degrees. I check pitot heat and the alternate static source. Then avionics: nav and com frequencies set and identified, GPS database current with the departure and route loaded, course and heading bugs set, the transponder code in, and an autopilot check including the disconnect, if there is one.",
  points: [
    { t: "Altimeter within 75 ft of field elevation with the current setting", kw: [/\b75\b/], ask: "How do you check the altimeter on the ramp, and what's the tolerance?" },
    { t: "Attitude indicator erects and stays stable (no more than about 5 degrees in taxi turns)", kw: [/attitude indicator|attitude|horizon/], ask: "What do you look for from the attitude indicator before and during taxi?" },
    { t: "Heading indicator set to the compass and turning correctly; compass swings freely", kw: [/heading indicator|\bdg\b|directional gyro|\bhsi\b|compass/], ask: "How do you check the heading information?" },
    { t: "Turn coordinator shows the turn, ball moves to the outside of the turn", kw: [/turn coordinator|ball|inclinometer/], ask: "In a taxi turn, what should the turn coordinator and the ball do?" },
    { t: "Airspeed zero, VSI zero (or error noted), clock, pitot heat, alternate static", kw: [/vsi|vertical speed|airspeed|clock|pitot heat|alternate static/], ask: "What about the remaining pitot-static instruments and their backups?" },
    { t: "Avionics: frequencies set and identified, GPS database current and route loaded, autopilot checked", kw: [/database|identif|frequenc|autopilot|avionics|\bgps\b|nav/], ask: "And what do you verify in the radios and the navigator?" }
  ],
  wrong: [
    { kw: /ball.{0,30}(inside|into the turn)/, say: "The ball moves to the inside of the turn", fix: "In a flat taxi turn the ball swings to the outside of the turn, while the turn coordinator's airplane banks in the direction of the turn." }
  ] },
]);
