import test from "node:test";
import assert from "node:assert/strict";
import {
  escapeHtml, normalizePowerLabel, getZwoDurationMinutes, estimateBurn, estimateTss, computeFutureFormMap,
  computeBlockConsistency, buildSaddleSaverBlocks, getWorkoutZwoXml, getWorkoutBarsSpec,
  isOutdoorRide, getCardVisualTheme, matchActualActivity, formatActualMetricLabel, zoneColorsForPct
} from "../js/workout.js";
import { encryptPayload, decryptPayload } from "../js/crypto.js";
import { DEFAULT_WEEKS } from "../js/data.js";

test("escapeHtml neutralizes HTML/script injection", () => {
  const dirty = `<img src=x onerror="alert('xss')"> & 'test'`;
  const clean = escapeHtml(dirty);
  assert.ok(!clean.includes("<"));
  assert.ok(!clean.includes(">"));
  assert.ok(clean.includes("&lt;img"));
  assert.ok(clean.includes("&quot;"));
});

test("estimateTss scores rest/gym at 0 and cycling workouts accurately", () => {
  assert.equal(estimateTss({ type: "rest", duration: "0 min", title: "Rest" }), 0);
  assert.equal(estimateTss({ type: "gym", duration: "50 min", title: "Lift A" }), 0);
  assert.equal(estimateTss({ type: "intervals", duration: "60 min", title: "Sweet Spot 2x15m" }), 70);
  assert.equal(estimateTss({ type: "intervals", duration: "60 min", title: "Threshold 3x10m" }), 78);
  assert.equal(estimateTss({ type: "endurance", duration: "90 min", title: "Zone 2 Base" }), 69);
});

test("normalizePowerLabel scales %FTP labels to 270W FTP", () => {
  assert.equal(normalizePowerLabel("235W (94%)"), "254W (94%)");
  assert.equal(normalizePowerLabel("175W (70%)"), "189W (70%)");
  assert.equal(normalizePowerLabel("N/A"), "N/A");
});

test("estimateBurn computes kcal for rides missing burn", () => {
  assert.equal(estimateBurn({ type: "rest", burn: "0 kcal" }), "0 kcal");
  assert.equal(estimateBurn({ type: "endurance", duration: "60 min", pwr: "175W (70%)", burn: "0 kcal" }), "708 kcal");
  assert.equal(estimateBurn({ type: "long", duration: "120 min", pwr: "170W", burn: "1,220 kcal" }), "1,220 kcal");
});

test("computeFutureFormMap skips completed today and projects next 7 days", () => {
  const sched = {
    "1": [
      { iso: "2026-12-15", type: "intervals", title: "Sweet Spot 2x15m", duration: "60 min" },
      { iso: "2026-12-16", type: "endurance", title: "Zone 2", duration: "60 min" }
    ]
  };
  const latest = { ctl: 42.0, atl: 50.0, tsb: -8.0 };
  const done = new Set(["2026-12-15"]);
  const { map, futurePts } = computeFutureFormMap(sched, latest, done, "2026-12-15");
  assert.equal(map["2026-12-15"].tsb, -8.0);
  assert.equal(futurePts.length, 1);
  assert.equal(futurePts[0].date, "2026-12-16");
  assert.ok(futurePts[0].ctl > 42.0);
});

test("getWorkoutZwoXml includes 15-min Saddle-Saver segments for long rides >= 90m", () => {
  const zwo = getWorkoutZwoXml({ type: "long", title: "2.5h Long Base", duration: "150 min", cad: "85 rpm", desc: "Endurance" });
  assert.ok(zwo.includes("STAND UP!"));
  assert.ok(zwo.includes('Power="0.72" Cadence="72"'));
  assert.equal(getWorkoutZwoXml({ type: "gym", title: "Lift A", duration: "50 min" }), null);
});

test("zoneColorsForPct matches Zwift 6-zone power color cutoffs", () => {
  assert.equal(zoneColorsForPct(59).tw, "bg-slate-400");
  assert.equal(zoneColorsForPct(60).tw, "bg-blue-500");
  assert.equal(zoneColorsForPct(75).tw, "bg-blue-500");
  assert.equal(zoneColorsForPct(76).tw, "bg-green-500");
  assert.equal(zoneColorsForPct(90).tw, "bg-green-500");
  assert.equal(zoneColorsForPct(91).tw, "bg-yellow-500");
  assert.equal(zoneColorsForPct(104).tw, "bg-yellow-500");
  assert.equal(zoneColorsForPct(105).tw, "bg-orange-500");
  assert.equal(zoneColorsForPct(118).tw, "bg-orange-500");
  assert.equal(zoneColorsForPct(119).tw, "bg-red-500");
  assert.equal(zoneColorsForPct(130).tw, "bg-red-500");
});

test("getWorkoutBarsSpec parses ZWO as single source of truth with Zwift colors", () => {
  const ss3 = getWorkoutBarsSpec({ type: "intervals", title: "Sweet Spot 3x15m", duration: "75 min" });
  assert.equal(ss3.kind, "blocks");
  assert.equal(ss3.explicitRest, true);
  assert.deepEqual(
    ss3.blocks.map(b => [b.label, b.isRest ? "rest" : b.tw]),
    [
      ["15m @ 90%", "bg-green-500"],
      ["5m Z1", "rest"],
      ["15m @ 90%", "bg-green-500"],
      ["5m Z1", "rest"],
      ["15m @ 91%", "bg-yellow-500"]
    ]
  );

  const ss2 = getWorkoutBarsSpec({ type: "intervals", title: "Sweet Spot 2x20m", duration: "70 min" });
  assert.equal(ss2.kind, "blocks");
  assert.equal(ss2.explicitRest, true);
  assert.deepEqual(
    ss2.blocks.map(b => [b.label, b.isRest ? "rest" : b.tw]),
    [
      ["20m @ 89%", "bg-green-500"],
      ["5m Z1", "rest"],
      ["20m @ 91%", "bg-yellow-500"]
    ]
  );

  const op = getWorkoutBarsSpec({ type: "intervals", title: "Zwift Openers", duration: "45 min" });
  const opWork = op.blocks.filter(b => !b.isRest);
  const opRest = op.blocks.filter(b => b.isRest);
  assert.equal(opWork.length, 3);
  assert.equal(opRest.length, 2);
  assert.equal(opWork[0].label, "3m @ 90%");
  assert.equal(opWork[0].tw, "bg-green-500");
  assert.equal(opRest[0].label, "3m Z1");

  const surge = getWorkoutBarsSpec({ type: "intervals", title: "Tempo Surges", duration: "60 min" });
  assert.equal(surge.kind, "blocks");
  assert.equal(surge.explicitRest, true);
  assert.equal(surge.blocks[0].label, "10m @ 84%");
  assert.equal(surge.blocks[0].tw, "bg-green-500");
  assert.equal(surge.blocks[1].label, "30s @ 105%");
  assert.equal(surge.blocks[1].tw, "bg-orange-500");

  const vo2 = getWorkoutBarsSpec({ type: "intervals", title: "VO2 Max Micro-Bursts", duration: "55 min" });
  const vo2Work = vo2.blocks.filter(b => !b.isRest);
  assert.equal(vo2Work.length, 4);
  assert.equal(vo2Work[0].label, "3m @ 115%");
  assert.equal(vo2Work[0].tw, "bg-orange-500");

  const pyr = getWorkoutBarsSpec({ type: "intervals", title: "Threshold Pyramids", duration: "60 min" });
  const pyrWork = pyr.blocks.filter(b => !b.isRest);
  assert.equal(pyrWork.length, 3);
  assert.deepEqual(pyrWork.map(b => [b.label, b.tw]), [
    ["5m @ 95%", "bg-yellow-500"],
    ["8m @ 100%", "bg-yellow-500"],
    ["5m @ 95%", "bg-yellow-500"]
  ]);

  const zwoCustom = getWorkoutBarsSpec({
    type: "intervals",
    title: "Custom Mystery Ride",
    duration: "50 min",
    zwo_xml: `<workout_file><workout><Warmup Duration="600" PowerLow="0.5" PowerHigh="0.7"/><IntervalsT Repeat="4" OnDuration="30" OnPower="1.20" OffDuration="30" OffPower="0.55"/><Cooldown Duration="600" PowerLow="0.6" PowerHigh="0.4"/></workout></workout_file>`
  });
  assert.equal(zwoCustom.kind, "blocks");
  assert.equal(zwoCustom.explicitRest, true);
  assert.equal(zwoCustom.blocks.filter(b => !b.isRest).length, 4);
  assert.equal(zwoCustom.blocks.filter(b => b.isRest).length, 3);
  assert.equal(zwoCustom.blocks[0].label, "30s @ 120%");
  assert.equal(zwoCustom.blocks[0].tw, "bg-red-500");

  const ouDefault = getWorkoutBarsSpec({ type: "intervals", title: "Over-Unders 3x10m", duration: "70 min" });
  assert.equal(ouDefault.blocks.filter(b => !b.isRest).length, 18);
  assert.equal(ouDefault.blocks.filter(b => b.isRest).length, 2);
  assert.equal(ouDefault.blocks.length, 20);

  const ouBackToBack = getWorkoutBarsSpec({
    type: "intervals",
    title: "Over-Unders",
    duration: "60 min",
    zwo_xml: `<workout_file><workout><SteadyState Duration="300" Power="0.88"/><SteadyState Duration="120" Power="1.02"/></workout></workout_file>`
  });
  assert.equal(ouBackToBack.blocks.length, 2);
  assert.equal(ouBackToBack.blocks.some(b => b.isRest), false);
});

test("computeBlockConsistency handles planned rest days, uncompleted today, and 1 Streak Saver", () => {
  const days = [
    { iso: "2026-12-11", type: "gym" },
    { iso: "2026-12-12", type: "endurance" }, // missed -> uses Streak Saver
    { iso: "2026-12-13", type: "rest" },      // planned rest -> doesn't hurt streak or %
    { iso: "2026-12-14", type: "gym" },
    { iso: "2026-12-15", type: "intervals" }  // today, not done yet -> shouldn't drop % below 100%
  ];
  const done = new Set(["2026-12-11", "2026-12-14"]);
  const res = computeBlockConsistency(days, done, {}, "2026-12-15");
  assert.equal(res.saverUsedIso, "2026-12-12");
  assert.equal(res.streak, 2); // 12-14 + 12-11 bridged by rest + 1 Streak Saver
  assert.equal(res.pct, 100);
});

test("getZwoDurationMinutes computes true ZWO duration overriding Gemini estimates", () => {
  const zwo47 = `<workout_file><workout><Warmup Duration="600" PowerLow="0.5" PowerHigh="0.7"/><SteadyState Duration="180" Power="0.95"/><SteadyState Duration="300" Power="1.0"/><SteadyState Duration="180" Power="0.95"/><SteadyState Duration="300" Power="0.55"/><SteadyState Duration="180" Power="0.95"/><SteadyState Duration="300" Power="1.0"/><SteadyState Duration="180" Power="0.95"/><Cooldown Duration="600" PowerLow="0.6" PowerHigh="0.4"/></workout></workout_file>`;
  assert.equal(getZwoDurationMinutes(zwo47), 47);
  assert.equal(estimateTss({ type: "intervals", title: "Threshold Pyramids", duration: "65 min", zwo_xml: zwo47 }), 61);
});

test("WebCrypto encryptPayload/decryptPayload round-trips cleanly", async () => {
  const payload = { schedule: { "1": [] }, updated_at: "2026-12-15T12:00:00Z" };
  const enc = await encryptPayload(payload, "test-secret-pw");
  const dec = await decryptPayload(enc, "test-secret-pw");
  assert.deepEqual(dec, payload);
});

test("DEFAULT_WEEKS covers 16 weeks with 7 valid ISO days each", () => {
  assert.equal(Object.keys(DEFAULT_WEEKS).length, 16);
  for (let w = 1; w <= 16; w++) {
    const days = DEFAULT_WEEKS[String(w)];
    assert.equal(days.length, 7);
    days.forEach(d => assert.match(d.iso, /^\d{4}-\d{2}-\d{2}$/));
  }
});

test("isOutdoorRide, getCardVisualTheme, and getWorkoutBarsSpec differentiate outdoor MTB, lift, hard HIIT, moderate SS, and Z2", () => {
  const mtb = { type: "endurance", title: "MTB Base Day 2", pwr: "175W (70%)" };
  assert.equal(isOutdoorRide(mtb), true);
  assert.equal(getWorkoutBarsSpec(mtb).kind, "outdoor");
  assert.ok(getCardVisualTheme(mtb).pill.includes("emerald"));

  const gym = { type: "gym", title: "Full Body Lift A" };
  assert.equal(isOutdoorRide(gym), false);
  assert.ok(getCardVisualTheme(gym).pill.includes("purple"));

  const hard = { type: "intervals", title: "Threshold Pyramids" };
  assert.ok(getCardVisualTheme(hard).pill.includes("red"));

  const mod = { type: "intervals", title: "Sweet Spot 2x20m" };
  assert.ok(getCardVisualTheme(mod).pill.includes("yellow"));

  const z2 = { type: "endurance", title: "Zone 2 Base" };
  assert.ok(getCardVisualTheme(z2).pill.includes("blue"));
});

test("getWorkoutZwoXml skips outdoor MTB/gravel rides", () => {
  assert.equal(getWorkoutZwoXml({ type: "endurance", title: "MTB Base Day 2", duration: "110 min" }), null);
  assert.equal(getWorkoutZwoXml({ type: "endurance", title: "Gravel Ride", duration: "90 min", outdoor: true }), null);
  assert.ok(getWorkoutZwoXml({ type: "endurance", title: "Zone 2 Base", duration: "60 min" }).includes("<workout_file>"));
});

test("matchActualActivity prioritizes matching type, merges Garmin calories, and handles unmatched dates", () => {
  const acts = [
    { date: "2026-12-20", name: "Morning Walk", type: "Walk", duration_mins: 45, calories: 220, source: "garmin" },
    { date: "2026-12-20", name: "Shawnee MTB", type: "MountainBikeRide", duration_mins: 88, np_watts: 205, avg_hr: 158, tss: 89, calories: null, source: "intervals" },
    { date: "2026-12-20", name: "Mountain Biking", type: "mountain_biking", duration_mins: 88, calories: 940, source: "garmin" },
    { date: "2026-12-20", name: "Full Body", type: "strength_training", duration_mins: 50, calories: 310, source: "garmin" }
  ];
  const ride = matchActualActivity({ iso: "2026-12-20", type: "endurance" }, acts);
  assert.equal(ride.name, "Shawnee MTB");
  assert.equal(ride.duration_mins, 88);
  assert.equal(ride.calories, 940);

  const gym = matchActualActivity({ iso: "2026-12-20", type: "gym" }, acts);
  assert.equal(gym.name, "Full Body");
  assert.equal(gym.calories, 310);

  assert.equal(matchActualActivity({ iso: "2026-12-21", type: "endurance" }, acts), null);
});

test("formatActualMetricLabel prioritizes NP > avg watts > avg HR > null", () => {
  assert.equal(formatActualMetricLabel({ np_watts: 210, avg_watts: 180, avg_hr: 155 }), "210W NP");
  assert.equal(formatActualMetricLabel({ avg_watts: 180, avg_hr: 155 }), "180W");
  assert.equal(formatActualMetricLabel({ avg_hr: 155 }), "155 bpm");
  assert.equal(formatActualMetricLabel({}), null);
  assert.equal(formatActualMetricLabel(null), null);
});
