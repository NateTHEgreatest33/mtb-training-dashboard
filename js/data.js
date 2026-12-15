/**
 * Master 16-week training plan, Sunday presets, type badge styles, and Garmin-calibrated MTB trails.
 */

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const DEFAULT_WEEKS = {
      "1": [
        { id: "w1-mon", day: "Mon", date: "Nov 23", iso: "2026-11-23", type: "gym", title: "Full Body Lift A", duration: "49 min", pwr: "N/A", cad: "N/A", burn: "320 kcal", desc: "Hack Squats (3x8), EMOM Pull-ups (6x5), DB Shoulder Press (4x8), Leg Curls (3x10), Curls + Deadbugs." },
        { id: "w1-tue", day: "Tue", date: "Nov 24", iso: "2026-11-24", type: "intervals", title: "Sweet Spot 2x15m", duration: "60 min", pwr: "240W (90%)", cad: "90 rpm", burn: "650 kcal", desc: "2x 15m @ 220-245W with 5m recovery.", file: "Phase1_SweetSpot_2x15m.zwo", profileType: "sweetspot" },
        { id: "w1-wed", day: "Wed", date: "Nov 25", iso: "2026-11-25", type: "endurance", title: "75m Zone 2 Engine", duration: "75 min", pwr: "175W (70%)", cad: "85 rpm", burn: "791 kcal", desc: "Extended aerobic fat oxidation with 3x 3-min spinups.", file: "Phase1_Aerobic_Cadence_Pyramid.zwo", profileType: "zone2" },
        { id: "w1-thu", day: "Thu", date: "Nov 26", iso: "2026-11-26", type: "endurance", title: "Thanksgiving Ride", duration: "84 min", pwr: "180W (72%)", cad: "82 rpm", burn: "848 kcal", desc: "Steady aerobic / low tempo cruise.", file: "Phase1_Aerobic_Cadence_Pyramid.zwo", profileType: "zone2" },
        { id: "w1-fri", day: "Fri", date: "Nov 27", iso: "2026-11-27", type: "long", title: "90m Base Ride", duration: "83 min", pwr: "165W NP", cad: "82 rpm", burn: "780 kcal", desc: "Pure Zone 2! Avg 162W (NP 165W) | Avg HR: 121 bpm.", file: "Phase1_Long_Base_90m_SaddleSaver.zwo", profileType: "long" },
        { id: "w1-sat", day: "Sat", date: "Nov 28", iso: "2026-11-28", type: "gym", title: "Full Body Lift B", duration: "58 min", pwr: "N/A", cad: "N/A", burn: "340 kcal", desc: "Seated Rows (6x8 w/ 5s hold), Leg Press, DB Chest Press, Calf Raises, Curls + Pallof Press." },
        { id: "w1-sun", day: "Sun", date: "Nov 29", iso: "2026-11-29", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Full rest to reset HRV for Week 2." }
      ],
      "2": [
        { id: "w2-mon", day: "Mon", date: "Nov 30", iso: "2026-11-30", type: "intervals", title: "Sweet Spot 2x18m", duration: "65 min", pwr: "216W NP", cad: "86 rpm", burn: "758 kcal", desc: "2x 18m @ 240-245W. Zero late drift!", file: "Phase1_Week2_SweetSpot_2x18m.zwo", profileType: "sweetspot" },
        { id: "w2-tue", day: "Tue", date: "Dec 1", iso: "2026-12-01", type: "endurance", title: "2h Zone 2 Base", duration: "120 min", pwr: "179W NP", cad: "84 rpm", burn: "1,220 kcal", desc: "177W avg @ 130 bpm over 36.4 mi. 4.3% decoupling!", file: "Phase1_Long_Base_2h_SaddleSaver.zwo", profileType: "long" },
        { id: "w2-wed", day: "Wed", date: "Dec 2", iso: "2026-12-02", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Hack Squats (3x8), EMOM Pull-ups (6x5), DB Shoulder Press, Leg Curls + Deadbugs." },
        { id: "w2-thu", day: "Thu", date: "Dec 3", iso: "2026-12-03", type: "intervals", title: "Tempo Surges", duration: "60 min", pwr: "215W (86%)", cad: "85 rpm", burn: "640 kcal", desc: "3x 10m @ 84% FTP with 30s punchy singletrack bursts @ 105%.", file: "Phase1_Week2_Tempo_Surges.zwo", profileType: "sweetspot" },
        { id: "w2-fri", day: "Fri", date: "Dec 4", iso: "2026-12-04", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "5s eccentric rows + Leg Press (2 RIR) + Pallof Press." },
        { id: "w2-sat", day: "Sat", date: "Dec 5", iso: "2026-12-05", type: "long", title: "2.0h Long Base", duration: "120 min", pwr: "172W (64%)", cad: "84 rpm", burn: "1,150 kcal", desc: "Weekend Split Pt 1: 2h Zone 2 @ 168-180W (HR < 135 bpm). Fuel 40g carbs/hr.", file: "Phase1_Long_Base_2h_SaddleSaver.zwo", profileType: "long" },
        { id: "w2-sun", day: "Sun", date: "Dec 6", iso: "2026-12-06", type: "endurance", title: "90m Base Ride", duration: "90 min", pwr: "168W (62%)", cad: "82 rpm", burn: "820 kcal", desc: "Weekend Split Pt 2: 90m steady Zone 2 @ 165-175W to finish 3.5h weekend volume.", file: "Phase1_Long_Base_90m_SaddleSaver.zwo", profileType: "long" }
      ],
      "3": [
        { id: "w3-mon", day: "Mon", date: "Dec 7", iso: "2026-12-07", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Hack Squats (3x8), EMOM Pull-ups (6x5), DB Shoulder Press, Leg Curls + Deadbugs." },
        { id: "w3-tue", day: "Tue", date: "Dec 8", iso: "2026-12-08", type: "intervals", title: "Sweet Spot 2x20m", duration: "70 min", pwr: "245W (91%)", cad: "90 rpm", burn: "750 kcal", desc: "Peak Block 1 Sweet Spot: 2x 20m @ 242-250W.", file: "Phase1_SweetSpot_2x15m.zwo", profileType: "sweetspot" },
        { id: "w3-wed", day: "Wed", date: "Dec 9", iso: "2026-12-09", type: "gym", title: "Full Body Lift B", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "5s eccentric rows + Leg Press + Pallof Press." },
        { id: "w3-thu", day: "Thu", date: "Dec 10", iso: "2026-12-10", type: "intervals", title: "Tempo / SS Combo", duration: "65 min", pwr: "225W (88%)", cad: "88 rpm", burn: "690 kcal", desc: "Sustained tempo & sweet spot durability blocks.", file: "Phase1_SweetSpot_2x15m.zwo", profileType: "sweetspot" },
        { id: "w3-fri", day: "Fri", date: "Dec 11", iso: "2026-12-11", type: "endurance", title: "Zone 2 Aerobic", duration: "75 min", pwr: "175W (70%)", cad: "85 rpm", burn: "780 kcal", desc: "Steady fat oxidation ride @ 170-190W.", file: "Phase1_Aerobic_Cadence_Pyramid.zwo", profileType: "zone2" },
        { id: "w3-sat", day: "Sat", date: "Dec 12", iso: "2026-12-12", type: "long", title: "2.5h Long Base", duration: "150 min", pwr: "170W (68%)", cad: "85 rpm", burn: "1,400 kcal", desc: "Block 1 peak weekend endurance. Target 50g carbs/hr.", file: "Phase1_Long_Base_2h_SaddleSaver.zwo", profileType: "long" },
        { id: "w3-sun", day: "Sun", date: "Dec 13", iso: "2026-12-13", type: "rest", title: "Zwift Spin or Off", duration: "45 min", pwr: "120W (48%)", cad: "85 rpm", burn: "250 kcal", desc: "Easy recovery spin (<120W) or full rest." }
      ],
      "4": [
        { id: "w4-mon", day: "Mon", date: "Dec 14", iso: "2026-12-14", type: "gym", title: "Lift A (Deload)", duration: "35 min", pwr: "N/A", cad: "N/A", burn: "230 kcal", desc: "Deload: 2 sets instead of 3, weights at RPE 6.5." },
        { id: "w4-tue", day: "Tue", date: "Dec 15", iso: "2026-12-15", type: "intervals", title: "Zwift Openers", duration: "45 min", pwr: "240W (89%)", cad: "90 rpm", burn: "460 kcal", desc: "3x 3m @ Sweet Spot (240W).", file: "Zwift_Openers_3x3m.zwo", profileType: "sweetspot" },
        { id: "w4-wed", day: "Wed", date: "Dec 16", iso: "2026-12-16", type: "endurance", title: "Easy Z1/Z2 Spin", duration: "45 min", pwr: "150W (60%)", cad: "85 rpm", burn: "400 kcal", desc: "Low-stress aerobic flush before KC trip.", file: "Phase1_Aerobic_Cadence_Pyramid.zwo", profileType: "zone2" },
        { id: "w4-thu", day: "Thu", date: "Dec 17", iso: "2026-12-17", type: "rest", title: "KC Trip / Bike Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Travel to Kansas City (Dec 17–23)." },
        { id: "w4-fri", day: "Fri", date: "Dec 18", iso: "2026-12-18", type: "gym", title: "Lift B (Deload)", duration: "30 min", pwr: "N/A", cad: "N/A", burn: "200 kcal", desc: "Express 2-set maintenance." },
        { id: "w4-sat", day: "Sat", date: "Dec 19", iso: "2026-12-19", type: "long", title: "1.5h Z2 Foundation", duration: "90 min", pwr: "165W (66%)", cad: "82 rpm", burn: "820 kcal", desc: "KC gravel ride if >40°F & dry.", file: "Phase1_Long_Base_90m_SaddleSaver.zwo", profileType: "long" },
        { id: "w4-sun", day: "Sun", date: "Dec 20", iso: "2026-12-20", type: "rest", title: "Full Rest", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Check Garmin HRV and prepare for Block 2!" }
      ],
      "5": [
        { id: "w5-mon", day: "Mon", date: "Dec 21", iso: "2026-12-21", type: "rest", title: "KC Trip / Mobility", duration: "30 min", pwr: "0W", cad: "0 rpm", burn: "120 kcal", desc: "Kansas City trip (Dec 17–23). Easy Z2 on Crux if >40°F, or mobility." },
        { id: "w5-tue", day: "Tue", date: "Dec 22", iso: "2026-12-22", type: "endurance", title: "KC Gravel / Walk", duration: "60 min", pwr: "165W (66%)", cad: "82 rpm", burn: "550 kcal", desc: "Explore KC gravel or active holiday recovery.", file: "Phase1_Aerobic_Cadence_Pyramid.zwo", profileType: "zone2" },
        { id: "w5-wed", day: "Wed", date: "Dec 23", iso: "2026-12-23", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Travel home. Heavy compound Lift A (3x5-6 @ RPE 7.5)." },
        { id: "w5-thu", day: "Thu", date: "Dec 24", iso: "2026-12-24", type: "intervals", title: "Sweet Spot 2x20m", duration: "70 min", pwr: "242W (90%)", cad: "88 rpm", burn: "750 kcal", desc: "Christmas Eve Sweet Spot engine builder!", file: "Phase1_Week2_SweetSpot_2x18m.zwo", profileType: "sweetspot" },
        { id: "w5-fri", day: "Fri", date: "Dec 25", iso: "2026-12-25", type: "rest", title: "Christmas Day Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Full holiday rest with family." },
        { id: "w5-sat", day: "Sat", date: "Dec 26", iso: "2026-12-26", type: "long", title: "2.5h Long Base", duration: "150 min", pwr: "168W (67%)", cad: "84 rpm", burn: "1,400 kcal", desc: "Block 2 weekend endurance (split 1.5h + 1h OK).", file: "Phase1_Long_Base_2h_SaddleSaver.zwo", profileType: "long" },
        { id: "w5-sun", day: "Sun", date: "Dec 27", iso: "2026-12-27", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "5s eccentric rows + Leg Press + Pallof Press." }
      ],
      "6": [
        { id: "w6-mon", day: "Mon", date: "Dec 28", iso: "2026-12-28", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Hack Squats (3x6 heavy), EMOM Pull-ups, DB Shoulder Press." },
        { id: "w6-tue", day: "Tue", date: "Dec 29", iso: "2026-12-29", type: "intervals", title: "Sweet Spot 3x15m", duration: "75 min", pwr: "245W (91%)", cad: "88 rpm", burn: "820 kcal", desc: "Block 2 progression: 45 mins total Sweet Spot!", file: "Phase1_Week2_SweetSpot_2x18m.zwo", profileType: "sweetspot" },
        { id: "w6-wed", day: "Wed", date: "Dec 30", iso: "2026-12-30", type: "endurance", title: "90m Zone 2 Base", duration: "90 min", pwr: "168W (67%)", cad: "84 rpm", burn: "850 kcal", desc: "Pure aerobic fat oxidation flush.", file: "Phase1_Long_Base_90m_SaddleSaver.zwo", profileType: "long" },
        { id: "w6-thu", day: "Thu", date: "Dec 31", iso: "2026-12-31", type: "intervals", title: "Tempo Surges", duration: "60 min", pwr: "220W (88%)", cad: "86 rpm", burn: "660 kcal", desc: "New Year's Eve Tempo + XC Surges!", file: "Phase1_Week2_Tempo_Surges.zwo", profileType: "sweetspot" },
        { id: "w6-fri", day: "Fri", date: "Jan 1", iso: "2027-01-01", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "5s eccentric rows + Leg Press + Pallof Press." },
        { id: "w6-sat", day: "Sat", date: "Jan 2", iso: "2027-01-02", type: "long", title: "3.0h Long Base", duration: "180 min", pwr: "168W (67%)", cad: "84 rpm", burn: "1,680 kcal", desc: "Block 2 peak base (2h AM + 1h PM split OK).", file: "Phase1_Long_Base_2h_SaddleSaver.zwo", profileType: "long" },
        { id: "w6-sun", day: "Sun", date: "Jan 3", iso: "2027-01-03", type: "rest", title: "Zwift Spin or Off", duration: "45 min", pwr: "120W (48%)", cad: "84 rpm", burn: "250 kcal", desc: "Easy recovery spin (<120W) or full rest." }
      ],
      "7": [
        { id: "w7-mon", day: "Mon", date: "Jan 4", iso: "2027-01-04", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Heavy compound Lift A (3x5-6 @ RPE 7.5): Hack Squats, Pull-ups, DB Press." },
        { id: "w7-tue", day: "Tue", date: "Jan 5", iso: "2027-01-05", type: "intervals", title: "Sweet Spot 3x15m", duration: "75 min", pwr: "245W (91%)", cad: "88 rpm", burn: "820 kcal", desc: "Block 2 peak Sweet Spot: 3x 15m @ 242-248W.", profileType: "sweetspot" },
        { id: "w7-wed", day: "Wed", date: "Jan 6", iso: "2027-01-06", type: "endurance", title: "90m Zone 2 Base", duration: "90 min", pwr: "170W (65%)", cad: "85 rpm", burn: "850 kcal", desc: "Steady aerobic fat oxidation ride @ 168-178W.", profileType: "zone2" },
        { id: "w7-thu", day: "Thu", date: "Jan 7", iso: "2027-01-07", type: "intervals", title: "Tempo / SS Combo", duration: "70 min", pwr: "228W (88%)", cad: "88 rpm", burn: "740 kcal", desc: "Sustained tempo + sweet spot durability blocks.", profileType: "sweetspot" },
        { id: "w7-fri", day: "Fri", date: "Jan 8", iso: "2027-01-08", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "5s eccentric rows + Leg Press (2 RIR) + Pallof Press." },
        { id: "w7-sat", day: "Sat", date: "Jan 9", iso: "2027-01-09", type: "long", title: "3.0h Long Base", duration: "180 min", pwr: "168W (67%)", cad: "84 rpm", burn: "1,680 kcal", desc: "Block 2 peak weekend endurance. Target 50g carbs/hr.", profileType: "long" },
        { id: "w7-sun", day: "Sun", date: "Jan 10", iso: "2027-01-10", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Full rest or ski / 1h Z2 optional." }
      ],
      "8": [
        { id: "w8-mon", day: "Mon", date: "Jan 11", iso: "2027-01-11", type: "gym", title: "Lift A (Deload)", duration: "35 min", pwr: "N/A", cad: "N/A", burn: "230 kcal", desc: "Deload: 2 sets instead of 3 at RPE 6.5." },
        { id: "w8-tue", day: "Tue", date: "Jan 12", iso: "2027-01-12", type: "intervals", title: "Zwift Openers", duration: "45 min", pwr: "240W (89%)", cad: "90 rpm", burn: "460 kcal", desc: "3x 3m @ Sweet Spot to keep legs snappy.", profileType: "sweetspot" },
        { id: "w8-wed", day: "Wed", date: "Jan 13", iso: "2027-01-13", type: "endurance", title: "60m Easy Z2 Spin", duration: "60 min", pwr: "155W (60%)", cad: "85 rpm", burn: "520 kcal", desc: "Low-stress aerobic flush.", profileType: "zone2" },
        { id: "w8-thu", day: "Thu", date: "Jan 14", iso: "2027-01-14", type: "endurance", title: "45m Easy Z1/Z2", duration: "45 min", pwr: "150W (58%)", cad: "85 rpm", burn: "390 kcal", desc: "Easy recovery spin.", profileType: "zone2" },
        { id: "w8-fri", day: "Fri", date: "Jan 15", iso: "2027-01-15", type: "gym", title: "Lift B (Deload)", duration: "30 min", pwr: "N/A", cad: "N/A", burn: "200 kcal", desc: "Express 2-set maintenance." },
        { id: "w8-sat", day: "Sat", date: "Jan 16", iso: "2027-01-16", type: "long", title: "90m Easy Base", duration: "90 min", pwr: "162W (63%)", cad: "84 rpm", burn: "790 kcal", desc: "Relaxed deload weekend ride.", profileType: "long" },
        { id: "w8-sun", day: "Sun", date: "Jan 17", iso: "2027-01-17", type: "rest", title: "Full Rest", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Reset HRV & prep for Block 3." }
      ],
      "9": [
        { id: "w9-mon", day: "Mon", date: "Jan 18", iso: "2027-01-18", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Block 3 Heavy Strength Maintenance (3x5)." },
        { id: "w9-tue", day: "Tue", date: "Jan 19", iso: "2027-01-19", type: "intervals", title: "Low-Cadence Torque 4x8m", duration: "65 min", pwr: "230W (85%)", cad: "60 rpm", burn: "690 kcal", desc: "Seated 55-65 rpm torque intervals for gravel climbing strength.", profileType: "sweetspot" },
        { id: "w9-wed", day: "Wed", date: "Jan 20", iso: "2027-01-20", type: "endurance", title: "90m High Z2 Engine", duration: "90 min", pwr: "178W (68%)", cad: "86 rpm", burn: "880 kcal", desc: "Upper Zone 2 aerobic engine builder.", profileType: "zone2" },
        { id: "w9-thu", day: "Thu", date: "Jan 21", iso: "2027-01-21", type: "intervals", title: "Tempo Surges", duration: "65 min", pwr: "225W (86%)", cad: "88 rpm", burn: "690 kcal", desc: "3x 12m Tempo with 30s XC surges.", profileType: "sweetspot" },
        { id: "w9-fri", day: "Fri", date: "Jan 22", iso: "2027-01-22", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Heavy rows, Leg Press (2 RIR), core anti-rotation." },
        { id: "w9-sat", day: "Sat", date: "Jan 23", iso: "2027-01-23", type: "long", title: "2.75h Long Base", duration: "165 min", pwr: "170W (65%)", cad: "84 rpm", burn: "1,560 kcal", desc: "Steady endurance + 55g carbs/hr gut training.", profileType: "long" },
        { id: "w9-sun", day: "Sun", date: "Jan 24", iso: "2027-01-24", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Rest, ski day, or optional 1h Z2." }
      ],
      "10": [
        { id: "w10-mon", day: "Mon", date: "Jan 25", iso: "2027-01-25", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Heavy Strength Maintenance (3x5)." },
        { id: "w10-tue", day: "Tue", date: "Jan 26", iso: "2027-01-26", type: "intervals", title: "Low-Cadence Torque 4x10m", duration: "70 min", pwr: "235W (87%)", cad: "60 rpm", burn: "760 kcal", desc: "4x 10m seated torque @ 58-65 rpm.", profileType: "sweetspot" },
        { id: "w10-wed", day: "Wed", date: "Jan 27", iso: "2027-01-27", type: "endurance", title: "90m High Z2 Engine", duration: "90 min", pwr: "178W (68%)", cad: "86 rpm", burn: "880 kcal", desc: "Upper Zone 2 aerobic durability.", profileType: "zone2" },
        { id: "w10-thu", day: "Thu", date: "Jan 28", iso: "2027-01-28", type: "intervals", title: "Sweet Spot 3x15m", duration: "75 min", pwr: "245W (91%)", cad: "88 rpm", burn: "820 kcal", desc: "3x 15m @ 90-91% FTP.", profileType: "sweetspot" },
        { id: "w10-fri", day: "Fri", date: "Jan 29", iso: "2027-01-29", type: "gym", title: "Full Body Lift B", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Heavy rows, Leg Press (2 RIR), core." },
        { id: "w10-sat", day: "Sat", date: "Jan 30", iso: "2027-01-30", type: "long", title: "3.0h Long Base", duration: "180 min", pwr: "170W (65%)", cad: "84 rpm", burn: "1,700 kcal", desc: "3.0h aerobic base + 60g carbs/hr.", profileType: "long" },
        { id: "w10-sun", day: "Sun", date: "Jan 31", iso: "2027-01-31", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Rest, ski day, or optional 1h Z2." }
      ],
      "11": [
        { id: "w11-mon", day: "Mon", date: "Feb 1", iso: "2027-02-01", type: "gym", title: "Full Body Lift A", duration: "50 min", pwr: "N/A", cad: "N/A", burn: "330 kcal", desc: "Heavy Strength Maintenance (3x5)." },
        { id: "w11-tue", day: "Tue", date: "Feb 2", iso: "2027-02-02", type: "intervals", title: "Sweet Spot 2x20m", duration: "75 min", pwr: "245W (91%)", cad: "88 rpm", burn: "820 kcal", desc: "2x 20m @ 90-91% FTP.", profileType: "sweetspot" },
        { id: "w11-wed", day: "Wed", date: "Feb 3", iso: "2027-02-03", type: "endurance", title: "105m High Z2 Engine", duration: "105 min", pwr: "178W (68%)", cad: "86 rpm", burn: "1,020 kcal", desc: "Extended upper Zone 2 ride.", profileType: "zone2" },
        { id: "w11-thu", day: "Thu", date: "Feb 4", iso: "2027-02-04", type: "intervals", title: "Threshold Intro 2x12m", duration: "65 min", pwr: "265W (98%)", cad: "90 rpm", burn: "740 kcal", desc: "2x 12m @ 98-100% FTP priming Block 4.", profileType: "sweetspot" },
        { id: "w11-fri", day: "Fri", date: "Feb 5", iso: "2027-02-05", type: "gym", title: "Full Body Lift B", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Protect legs for 3.25h Saturday ride." },
        { id: "w11-sat", day: "Sat", date: "Feb 6", iso: "2027-02-06", type: "long", title: "3.25h Long Base", duration: "195 min", pwr: "172W (66%)", cad: "84 rpm", burn: "1,850 kcal", desc: "Block 3 peak endurance volume.", profileType: "long" },
        { id: "w11-sun", day: "Sun", date: "Feb 7", iso: "2027-02-07", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Full rest before Block 3 deload." }
      ],
      "12": [
        { id: "w12-mon", day: "Mon", date: "Feb 8", iso: "2027-02-08", type: "gym", title: "Lift A (Deload)", duration: "35 min", pwr: "N/A", cad: "N/A", burn: "230 kcal", desc: "Deload: 2 light sets." },
        { id: "w12-tue", day: "Tue", date: "Feb 9", iso: "2027-02-09", type: "intervals", title: "Zwift Openers", duration: "45 min", pwr: "240W (89%)", cad: "90 rpm", burn: "460 kcal", desc: "3x 3m @ Sweet Spot.", profileType: "sweetspot" },
        { id: "w12-wed", day: "Wed", date: "Feb 10", iso: "2027-02-10", type: "endurance", title: "60m Easy Z2 Spin", duration: "60 min", pwr: "155W (60%)", cad: "85 rpm", burn: "520 kcal", desc: "Easy aerobic flush.", profileType: "zone2" },
        { id: "w12-thu", day: "Thu", date: "Feb 11", iso: "2027-02-11", type: "endurance", title: "45m Easy Z1/Z2", duration: "45 min", pwr: "150W (58%)", cad: "85 rpm", burn: "390 kcal", desc: "Active recovery spin.", profileType: "zone2" },
        { id: "w12-fri", day: "Fri", date: "Feb 12", iso: "2027-02-12", type: "gym", title: "Lift B (Deload)", duration: "30 min", pwr: "N/A", cad: "N/A", burn: "200 kcal", desc: "Express 2-set maintenance." },
        { id: "w12-sat", day: "Sat", date: "Feb 13", iso: "2027-02-13", type: "long", title: "90m Easy Base", duration: "90 min", pwr: "162W (63%)", cad: "84 rpm", burn: "790 kcal", desc: "Relaxed deload ride.", profileType: "long" },
        { id: "w12-sun", day: "Sun", date: "Feb 14", iso: "2027-02-14", type: "rest", title: "Full Rest", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Fresh for Block 4 Threshold!" }
      ],
      "13": [
        { id: "w13-mon", day: "Mon", date: "Feb 15", iso: "2027-02-15", type: "gym", title: "Lift A (Power & Speed)", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Block 4 Speed Sets: explosive concentric squats + pull-ups." },
        { id: "w13-tue", day: "Tue", date: "Feb 16", iso: "2027-02-16", type: "intervals", title: "Threshold 3x10m", duration: "70 min", pwr: "270W (100%)", cad: "92 rpm", burn: "810 kcal", desc: "3x 10m @ 100% FTP with 5m recovery.", profileType: "sweetspot" },
        { id: "w13-wed", day: "Wed", date: "Feb 17", iso: "2027-02-17", type: "endurance", title: "90m Zone 2 Base", duration: "90 min", pwr: "175W (67%)", cad: "86 rpm", burn: "860 kcal", desc: "Steady aerobic recovery between hard days.", profileType: "zone2" },
        { id: "w13-thu", day: "Thu", date: "Feb 18", iso: "2027-02-18", type: "intervals", title: "Sweet Spot 2x20m", duration: "75 min", pwr: "245W (91%)", cad: "88 rpm", burn: "820 kcal", desc: "2x 20m @ 90-91% FTP muscular endurance.", profileType: "sweetspot" },
        { id: "w13-fri", day: "Fri", date: "Feb 19", iso: "2027-02-19", type: "gym", title: "Lift B (Power & Speed)", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Fast bar speed + core stability." },
        { id: "w13-sat", day: "Sat", date: "Feb 20", iso: "2027-02-20", type: "long", title: "3.0h Long Base", duration: "180 min", pwr: "172W (66%)", cad: "85 rpm", burn: "1,720 kcal", desc: "3.0h endurance + 60g carbs/hr.", profileType: "long" },
        { id: "w13-sun", day: "Sun", date: "Feb 21", iso: "2027-02-21", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Rest or optional 1h Z2." }
      ],
      "14": [
        { id: "w14-mon", day: "Mon", date: "Feb 22", iso: "2027-02-22", type: "gym", title: "Lift A (Power & Speed)", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Speed sets, low fatigue." },
        { id: "w14-tue", day: "Tue", date: "Feb 23", iso: "2027-02-23", type: "intervals", title: "Threshold 3x12m", duration: "75 min", pwr: "270W (100%)", cad: "92 rpm", burn: "870 kcal", desc: "3x 12m @ 100% FTP.", profileType: "sweetspot" },
        { id: "w14-wed", day: "Wed", date: "Feb 24", iso: "2027-02-24", type: "endurance", title: "90m Zone 2 Base", duration: "90 min", pwr: "175W (67%)", cad: "86 rpm", burn: "860 kcal", desc: "Steady Z2 engine.", profileType: "zone2" },
        { id: "w14-thu", day: "Thu", date: "Feb 25", iso: "2027-02-25", type: "intervals", title: "Tempo / SS Combo", duration: "70 min", pwr: "235W (88%)", cad: "88 rpm", burn: "760 kcal", desc: "Sustained gravel race-pace durability.", profileType: "sweetspot" },
        { id: "w14-fri", day: "Fri", date: "Feb 26", iso: "2027-02-26", type: "gym", title: "Lift B (Power & Speed)", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Explosive single-leg + posture." },
        { id: "w14-sat", day: "Sat", date: "Feb 27", iso: "2027-02-27", type: "long", title: "3.25h Long Base", duration: "195 min", pwr: "172W (66%)", cad: "85 rpm", burn: "1,860 kcal", desc: "3.25h endurance + 65g carbs/hr.", profileType: "long" },
        { id: "w14-sun", day: "Sun", date: "Feb 28", iso: "2027-02-28", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Rest or optional 1h Z2." }
      ],
      "15": [
        { id: "w15-mon", day: "Mon", date: "Mar 1", iso: "2027-03-01", type: "gym", title: "Lift A (Power & Speed)", duration: "45 min", pwr: "N/A", cad: "N/A", burn: "310 kcal", desc: "Speed sets, minimal soreness." },
        { id: "w15-tue", day: "Tue", date: "Mar 2", iso: "2027-03-02", type: "intervals", title: "Threshold 2x20m", duration: "75 min", pwr: "270W (100%)", cad: "92 rpm", burn: "880 kcal", desc: "Peak Block 4 FTP test-pace: 2x 20m @ 99-100% FTP.", profileType: "sweetspot" },
        { id: "w15-wed", day: "Wed", date: "Mar 3", iso: "2027-03-03", type: "endurance", title: "105m Zone 2 Base", duration: "105 min", pwr: "175W (67%)", cad: "86 rpm", burn: "1,000 kcal", desc: "Aerobic base flush.", profileType: "zone2" },
        { id: "w15-thu", day: "Thu", date: "Mar 4", iso: "2027-03-04", type: "intervals", title: "Over-Unders 3x10m", duration: "70 min", pwr: "260W (96%)", cad: "92 rpm", burn: "810 kcal", desc: "Lactate clearance: 2m @ 95% / 1m @ 105% FTP.", profileType: "sweetspot" },
        { id: "w15-fri", day: "Fri", date: "Mar 5", iso: "2027-03-05", type: "gym", title: "Lift B (Power & Speed)", duration: "40 min", pwr: "N/A", cad: "N/A", burn: "280 kcal", desc: "Light explosive prep before 3.5h Sat." },
        { id: "w15-sat", day: "Sat", date: "Mar 6", iso: "2027-03-06", type: "long", title: "3.5h Long Base", duration: "210 min", pwr: "174W (67%)", cad: "85 rpm", burn: "2,020 kcal", desc: "Block 4 peak 3.5h endurance + 65g carbs/hr.", profileType: "long" },
        { id: "w15-sun", day: "Sun", date: "Mar 7", iso: "2027-03-07", type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Full rest before Block 4 deload." }
      ],
      "16": [
        { id: "w16-mon", day: "Mon", date: "Mar 8", iso: "2027-03-08", type: "gym", title: "Lift A (Deload)", duration: "35 min", pwr: "N/A", cad: "N/A", burn: "230 kcal", desc: "Deload: 2 light sets." },
        { id: "w16-tue", day: "Tue", date: "Mar 9", iso: "2027-03-09", type: "intervals", title: "Zwift Openers", duration: "45 min", pwr: "240W (89%)", cad: "90 rpm", burn: "460 kcal", desc: "3x 3m @ Sweet Spot.", profileType: "sweetspot" },
        { id: "w16-wed", day: "Wed", date: "Mar 10", iso: "2027-03-10", type: "endurance", title: "60m Easy Z2 Spin", duration: "60 min", pwr: "155W (60%)", cad: "85 rpm", burn: "520 kcal", desc: "Easy aerobic flush.", profileType: "zone2" },
        { id: "w16-thu", day: "Thu", date: "Mar 11", iso: "2027-03-11", type: "endurance", title: "45m Easy Z1/Z2", duration: "45 min", pwr: "150W (58%)", cad: "85 rpm", burn: "390 kcal", desc: "Active recovery spin.", profileType: "zone2" },
        { id: "w16-fri", day: "Fri", date: "Mar 12", iso: "2027-03-12", type: "gym", title: "Lift B (Deload)", duration: "30 min", pwr: "N/A", cad: "N/A", burn: "200 kcal", desc: "Express 2-set maintenance." },
        { id: "w16-sat", day: "Sat", date: "Mar 13", iso: "2027-03-13", type: "long", title: "2.0h Easy Base", duration: "120 min", pwr: "165W (63%)", cad: "84 rpm", burn: "1,080 kcal", desc: "Relaxed deload ride before Block 5 Race Sim.", profileType: "long" },
        { id: "w16-sun", day: "Sun", date: "Mar 14", iso: "2027-03-14", type: "rest", title: "Full Rest", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", desc: "Fresh for Block 5 & Barry-Roubaix prep!" }
      ]
    };


export const TYPE_COLORS = {
      intervals: { badge: "bg-red-500/15 text-red-400 border-red-500/30", label: "INTERVALS" },
      endurance: { badge: "bg-blue-500/15 text-blue-400 border-blue-500/30", label: "ZONE 2" },
      long: { badge: "bg-purple-500/15 text-purple-400 border-purple-500/30", label: "LONG BASE" },
      gym: { badge: "bg-amber-500/15 text-amber-400 border-amber-500/30", label: "STRENGTH" },
      rest: { badge: "bg-slate-500/15 text-slate-400 border-slate-500/30", label: "REST" }
    };


export const SUNDAY_PRESETS = {
      rest: { type: "rest", title: "Recovery / Off", duration: "0 min", pwr: "0W", cad: "0 rpm", burn: "0 kcal", tss: 0, desc: "Full rest or travel day to reset HRV.", file: null, profileType: null },
      z2_60: {
        type: "endurance", title: "1h Z2 Calorie Burner", duration: "60 min", pwr: "170W (63%)", cad: "82 rpm", burn: "580 kcal", tss: 46,
        desc: "60m steady Zone 2 fat oxidation & calorie burn (165-175W, HR < 135 bpm).", file: "Sunday_1h_Z2_Burner.zwo", profileType: "zone2",
        zwo_xml: `<workout_file><author>Antigravity</author><name>Sunday 1h Z2 Calorie Burner</name><sportType>bike</sportType><workout><Warmup Duration="480" PowerLow="0.48" PowerHigh="0.63"/><SteadyState Duration="2640" Power="0.63" Cadence="82"><textevent timeoffset="900" message="15m in: Sit upright hands-free for 45s to relieve sit-bone pressure."/><textevent timeoffset="1800" message="Halfway! 30m down, keep HR relaxed under 135 bpm."/><textevent timeoffset="2500" message="Almost done! Smooth Zone 2 calorie burn."/></SteadyState><Cooldown Duration="480" PowerLow="0.60" PowerHigh="0.45"/></workout></workout_file>`
      },
      z2_90: {
        type: "long", title: "90m Base Ride", duration: "90 min", pwr: "168W (62%)", cad: "82 rpm", burn: "820 kcal", tss: 65,
        desc: "90m steady Zone 2 aerobic base (165-175W) with 15-min Saddle-Saver relief segments.", file: "Phase1_Long_Base_90m_SaddleSaver.zwo", profileType: "long"
      },
      ski: { type: "rest", title: "Ski Day (Cross-Train)", duration: "360 min", pwr: "N/A", cad: "N/A", burn: "600 kcal", tss: 0, desc: "Full day Michigan downhill skiing: eccentric quad endurance, hip stability & line selection.", file: null, profileType: null }
    };


export const TRAILS_DB = [
      { id: "full-ski-csga", name: "Full CSGA + Full Ski Hill Loop", garmin: "Kent Co MTB (2026-07-03)", miles: 20.2, elev: 1990, mins: 141, density: 99, sand: true, dir: "Fixed (CCW)", flow: "Full Combo: Steep + Rolling", best: ["long","vo2","tempo"],
        tip: { long: "Cap Ski Hill pitches <250W; settle into 175–195W steady through CSGA.", tempo: "Push Ski Hill climbs @ 260–290W, hold 215–230W NP in CSGA.", vo2: "All-out 300W+ on Ski Hill kickers; recover 150–170W on CSGA rollers.", z2: "Use granny gear on Ski Hill (<220W).", recovery: "Too much vertical (1,990 ft)." } },
      { id: "csga-conn", name: "CSGA + Ski Hill Connector (No Ski Loop)", garmin: "Kent Co MTB (Jul–Nov logs)", miles: 15.0, elev: 1450, mins: 92, density: 97, sand: true, dir: "Fixed", flow: "Extended Rolling + Connector", best: ["tempo","z2","long"],
        tip: { tempo: "Hold 215–235W NP across the rolling connector without redlining.", z2: "Steady 175–190W NP; avoids the steepest Ski Hill pitches.", long: "Great 1.5–2h dirt endurance option.", vo2: "Attack every punchy connector rise @ 290–330W.", recovery: "Too hilly for true recovery." } },
      { id: "csga", name: "Cannonsburg State Game Area (CSGA Only)", garmin: "Kent Co MTB (Aug–Oct logs)", miles: 10.7, elev: 1000, mins: 70, density: 94, sand: true, dir: "Fixed (CCW)", flow: "Rolling Wooded Singletrack", best: ["z2","tempo"],
        tip: { z2: "1 Lap (~70m): Keep climbs <215W, target 170–185W NP.", tempo: "1.5 Laps (~100m): 215–235W NP across wooded benches.", vo2: "1 Lap: Hard 45s surges up every punchy rise.", long: "2 Laps (~2.3h) steady dirt volume.", recovery: "1 easy lap <170W NP." } },
      { id: "ski-hill", name: "Cannonsburg Ski Hill Loop Only", garmin: "Kent Co MTB (Aug–Sep logs)", miles: 7.4, elev: 680, mins: 45, density: 92, sand: true, dir: "Fixed", flow: "Steep & Gritty Kickers", best: ["vo2","tempo"],
        tip: { vo2: "2 Laps (~90m): Smash climbs @ 300–350W (Z5/Z6), coast descents.", tempo: "2 Laps: Smooth 220–245W NP; cap climbs <280W.", z2: "Strict <215W climb cap—spin easiest gear.", long: "Link into CSGA for 15–20 mi.", recovery: "Skip for recovery; too steep." } },
      { id: "johnson-1", name: "Johnson Park (1 Lap Main Loop)", garmin: "Walker MTB (Oct–Nov logs)", miles: 8.8, elev: 815, mins: 61, density: 93, sand: false, dir: "Fixed", flow: "Progressive Bluff Flow", best: ["recovery","z2"],
        tip: { recovery: "1 Lap (~60m): Keep NP <170W; focus on smooth cornering.", z2: "1 Lap (~61m): Steady 175–190W NP; pump rollers.", tempo: "Add a 2nd lap for 215–235W NP bluff climbs.", vo2: "Sprint out of flow berms (320W+).", long: "Do 2 laps (~17.6 mi / 2h)." } },
      { id: "johnson-2", name: "Johnson Park (2 Laps)", garmin: "Walker MTB (2x 8.8 mi)", miles: 17.6, elev: 1630, mins: 122, density: 93, sand: false, dir: "Fixed", flow: "Extended Flow & Bluffs", best: ["tempo","long"],
        tip: { tempo: "Hold 215–235W NP across both laps.", long: "2.0h local endurance @ 175–185W NP.", z2: "Steady aerobic cruise <205W on bluffs.", vo2: "Max bluff climbs on Lap 2.", recovery: "Too long for recovery." } },
      { id: "merrell-short", name: "Merrell Trail (Short / Cutoff Loop)", garmin: "Plainfield MTB (2026-09-24)", miles: 6.1, elev: 536, mins: 44, density: 88, sand: false, dir: "Alternating (M/W/F/Su vs Tu/Th/Sa)", flow: "Fast Bermed Flow (Short)", best: ["recovery","vo2"],
        tip: { recovery: "45m easy spin (<170W NP); zero braking into berms.", vo2: "High-speed berm sprint intervals (350W+ out of turns).", z2: "Quick 45m Z2 flush.", tempo: "Do full 10.8 mi loop instead.", long: "Too short." } },
      { id: "merrell-full", name: "Merrell Trail (Full Loop / 1–2 Laps)", garmin: "Plainfield MTB (Jul–Nov logs)", miles: 10.8, elev: 920, mins: 72, density: 85, sand: false, dir: "Alternating (M/W/F/Su vs Tu/Th/Sa)", flow: "Premier Bermed Flow", best: ["tempo","z2"],
        tip: { tempo: "1–1.5 Laps (~75–105m): Pedal out of berms to hold 220–240W NP.", z2: "1 Lap (~72m): Smooth 175–190W NP.", long: "2 Laps (~21.6 mi / 2.4h) @ 175–185W NP.", vo2: "Max-effort berm sprints every lap.", recovery: "1 easy lap <170W NP." } },
      { id: "yankee", name: "Yankee Springs (1–2 Laps Deep Lake)", garmin: "Middleville (~11 mi est.)", miles: 11.0, elev: 750, mins: 75, density: 68, sand: true, dir: "Alternating (M/W/F/Su vs Tu/Th/Sa)", flow: "Roots, Sand & Old-School XC", best: ["vo2","tempo","z2"],
        tip: { vo2: "Iceman simulator! Hit sandy/rooty kickers @ 290–330W (75–80 RPM).", tempo: "1.5 Laps (~110m): 215–235W NP over rough chunder.", z2: "1 Lap (~75m): Smooth torque <200W.", long: "2 Laps (~22 mi / 2.5h) — premier Iceman prep.", recovery: "Skip; roots demand high core tension." } },
      { id: "dragon-17", name: "The Dragon (17mi Out-and-Back)", garmin: "Newaygo MTB (2026-06-06)", miles: 17.2, elev: 856, mins: 98, density: 50, sand: true, dir: "Two-Way (Both Directions)", flow: "Fast Bench-Cut Flow", best: ["z2","tempo"],
        tip: { z2: "~98m: Low climbing density makes holding 175–185W NP effortless.", tempo: "Ride at 215–230W NP—great steady gravel/XC crossover.", long: "Extend to 25 mi or 40 mi if you have 2+ hours.", vo2: "Too flowy for pure VO2 repeats.", recovery: "Easy 60m out-and-back." } },
      { id: "dragon-25", name: "The Dragon (Half / 25mi Route)", garmin: "Newaygo MTB (2026-10-18)", miles: 25.0, elev: 1022, mins: 121, density: 41, sand: true, dir: "Two-Way (Both Directions)", flow: "Roller Coaster Endurance", best: ["long","z2","tempo"],
        tip: { long: "2.0h (~25 mi): Hold 170–185W NP; fuel 45g carbs/hr!", z2: "Easiest trail to lock pure Zone 2 for 2 straight hours.", tempo: "215–230W NP steady threshold-tempo.", vo2: "Not ideal for VO2 repeats.", recovery: "Too long." } },
      { id: "dragon-40", name: "The Dragon (Full 40mi Loop)", garmin: "Newaygo MTB (Oct 2026 logs)", miles: 40.1, elev: 1595, mins: 240, density: 40, sand: true, dir: "Two-Way (Both Directions)", flow: "Endurance Dirt Roller Coaster", best: ["long"],
        tip: { long: "4.0h (~40 mi): Ultimate Spring Endurance Builder! Cap climbs <220W, fuel 60–75g carbs/hr.", z2: "4.0h pure Zone 2 diesel engine.", tempo: "Steady 185–205W NP.", vo2: "Too long.", recovery: "Way too long." } }
    ];

