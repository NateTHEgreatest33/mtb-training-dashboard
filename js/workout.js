/**
 * Pure workout math, Banister form projections, ZWO generation, and visual bar specifications.
 */

export const getNow = () => new Date();

export function getTodayIso(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escXml(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const ATHLETE_FTP = 270;

export function normalizePowerLabel(pwr, ftp = ATHLETE_FTP) {
  if (!pwr || pwr === "N/A" || pwr === "0W") return pwr;
  return String(pwr).replace(/(\d+)\s*W\s*\((\d+)%\)/i, (_, _w, pct) => {
    const p = parseInt(pct, 10);
    return `${Math.round((ftp * p) / 100)}W (${p}%)`;
  });
}

export function getZwoDurationMinutes(zwoXml) {
  if (!zwoXml || typeof zwoXml !== "string") return null;
  const tagRegex = /<(Warmup|Cooldown|SteadyState|Ramp|FreeRide|IntervalsT)\s+([^>]+?)\/?>(?:<\/\1>)?/gi;
  let totalSecs = 0;
  let match;
  while ((match = tagRegex.exec(zwoXml)) !== null) {
    const tag = match[1].toLowerCase();
    const attrs = match[2];
    const attrNum = (name, def = 0) => {
      const m = attrs.match(new RegExp(`${name}=["']([\\d.]+)["']`, "i"));
      return m ? parseFloat(m[1]) : def;
    };
    if (tag === "intervalst") {
      const rep = attrNum("Repeat", 1);
      totalSecs += rep * (attrNum("OnDuration", 0) + attrNum("OffDuration", 0));
    } else {
      totalSecs += attrNum("Duration", 0);
    }
  }
  return totalSecs > 0 ? Math.round(totalSecs / 60) : null;
}

export function getEffectiveDurationMins(item) {
  if (!item) return 0;
  const zwoMins = item.zwo_xml ? getZwoDurationMinutes(item.zwo_xml) : null;
  return zwoMins || (parseInt(item.duration, 10) || 0);
}

export function estimateBurn(item) {
  if (!item || item.type === "rest" || item.type === "gym") return item?.burn || "0 kcal";
  const zwoMins = item.zwo_xml ? getZwoDurationMinutes(item.zwo_xml) : null;
  const rawMins = parseInt(item.duration, 10) || 0;
  const durationMismatch = zwoMins && Math.abs(zwoMins - rawMins) > 2;
  if (item.burn && item.burn !== "0 kcal" && !durationMismatch) return item.burn;
  const mins = zwoMins || rawMins;
  if (mins <= 0) return "0 kcal";
  const normPwr = normalizePowerLabel(item.pwr);
  const wattsMatch = String(normPwr || "").match(/(\d+)\s*W/i);
  const watts = wattsMatch ? parseInt(wattsMatch[1], 10) : (item.type === "intervals" ? 230 : 180);
  return `${Math.round((watts * mins * 60 / 1000) * 1.04).toLocaleString()} kcal`;
}

export function estimateTss(item) {
  if (typeof item.tss === "number") return item.tss;
  if (item.type === "rest" || item.type === "gym") return 0;
  const mins = getEffectiveDurationMins(item);
  if (mins <= 0) return 0;
  const t = (item.title || "").toLowerCase();
  if (t.includes("threshold") || t.includes("over-under")) return Math.round((mins / 60) * 78);
  if (t.includes("torque")) return Math.round((mins / 60) * 68);
  if (t.includes("sweet spot")) return Math.round((mins / 60) * 70);
  if (t.includes("surge") || t.includes("tempo")) return Math.round((mins / 60) * 72);
  if (t.includes("opener")) return Math.round((mins / 60) * 60);
  return Math.round((mins / 60) * 46);
}

export function computeFutureFormMap(scheduleData, latest, completedDatesSet, todayIso = getTodayIso()) {
  if (!latest || latest.ctl == null || latest.atl == null) return { map: {}, futurePts: [] };
  let ctl = latest.ctl;
  let atl = latest.atl;

  const allDays = [];
  Object.values(scheduleData).forEach(w => w.forEach(d => allDays.push(d)));
  allDays.sort((a, b) => a.iso.localeCompare(b.iso));

  const map = {};
  const futurePts = [];
  allDays.forEach(item => {
    if (item.iso === todayIso) {
      if (completedDatesSet.has(todayIso)) {
        map[todayIso] = { tss: estimateTss(item), ctl: Math.round(ctl * 10) / 10, atl: Math.round(atl * 10) / 10, tsb: Math.round((ctl - atl) * 10) / 10 };
      } else {
        const tss = estimateTss(item);
        ctl = ctl * (41 / 42) + tss * (1 / 42);
        atl = atl * (6 / 7) + tss * (1 / 7);
        map[todayIso] = { tss, ctl: Math.round(ctl * 10) / 10, atl: Math.round(atl * 10) / 10, tsb: Math.round((ctl - atl) * 10) / 10 };
      }
    } else if (item.iso > todayIso && futurePts.length < 7) {
      const tss = estimateTss(item);
      ctl = ctl * (41 / 42) + tss * (1 / 42);
      atl = atl * (6 / 7) + tss * (1 / 7);
      const tsb = Math.round((ctl - atl) * 10) / 10;
      map[item.iso] = { tss, ctl: Math.round(ctl * 10) / 10, atl: Math.round(atl * 10) / 10, tsb };
      futurePts.push({ date: item.iso, ctl: map[item.iso].ctl, atl: map[item.iso].atl, tsb, projected: true });
    }
  });
  return { map, futurePts };
}

export function buildSaddleSaverBlocks(totalMins, pwr = "0.65", cad = 85) {
  const warmup = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="${pwr}"><textevent timeoffset="10" message="Long Base Ride with 15-min Saddle-Saver cues!"/><textevent timeoffset="300" message="Relax shoulders, soft elbows, steady breathing."/></Warmup>`;
  const cooldown = `<Cooldown Duration="600" PowerLow="0.62" PowerHigh="0.45"><textevent timeoffset="0" message="Cooldown! Spin light to flush the legs."/></Cooldown>`;
  let rem = Math.max(900, totalMins * 60 - 1200);
  let mid = "";
  let blockIdx = 1;
  while (rem >= 900) {
    const fuelMsg = blockIdx % 2 === 0 ? "🍌 FUEL & HYDRATION CHECK: Sip fluids + carbs." : "💧 HYDRATION CHECK: 2-3 big gulps of water/electrolytes.";
    mid += `<SteadyState Duration="840" Power="${pwr}" Cadence="${cad}"><textevent timeoffset="300" message="${fuelMsg}"/><textevent timeoffset="780" message="🚨 SADDLE RELIEF in 60s! Get ready to stand."/></SteadyState>`;
    mid += `<SteadyState Duration="60" Power="0.72" Cadence="72"><textevent timeoffset="0" message="STAND UP! Out of the saddle for 45-60s to relieve sit-bone pressure!"/><textevent timeoffset="45" message="Sit back down smoothly and spin back up to ${cad} RPM."/></SteadyState>`;
    rem -= 900;
    blockIdx++;
  }
  if (rem > 0) {
    mid += `<SteadyState Duration="${rem}" Power="${pwr}" Cadence="${cad}"/>`;
  }
  return warmup + mid + cooldown;
}

export function getWorkoutZwoXml(item) {
  if (!item || item.type === "rest" || item.type === "gym" || isOutdoorRide(item)) return null;
  if (item.zwo_xml) return item.zwo_xml;
  const mins = parseInt(item.duration, 10) || 60;
  const cad = parseInt(item.cad, 10) || 86;
  const title = item.title || "Training Ride";
  const t = title.toLowerCase();
  let blocks = "";

  if (t.includes("2x20") && t.includes("threshold")) {
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.78"/><SteadyState Duration="1200" Power="1.00" Cadence="${cad}"/><SteadyState Duration="300" Power="0.55" Cadence="85"/><SteadyState Duration="1200" Power="1.00" Cadence="${cad}"/><Cooldown Duration="1200" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("threshold")) {
    const rep = t.includes("3x12") || t.includes("2x12") ? 720 : 600;
    const count = t.includes("2x12") ? 2 : 3;
    const repsXml = Array.from({ length: count }, () => `<SteadyState Duration="${rep}" Power="1.00" Cadence="${cad}"/>`).join(`<SteadyState Duration="300" Power="0.55" Cadence="85"/>`);
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.78"/>${repsXml}<Cooldown Duration="900" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("over-under")) {
    const ou = `<SteadyState Duration="120" Power="0.95" Cadence="${cad}"/><SteadyState Duration="60" Power="1.05" Cadence="95"/><SteadyState Duration="120" Power="0.95" Cadence="${cad}"/><SteadyState Duration="60" Power="1.05" Cadence="95"/><SteadyState Duration="120" Power="0.95" Cadence="${cad}"/><SteadyState Duration="60" Power="1.05" Cadence="95"/>`;
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.78"/>${ou}<SteadyState Duration="300" Power="0.55" Cadence="85"/>${ou}<SteadyState Duration="300" Power="0.55" Cadence="85"/>${ou}<Cooldown Duration="900" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("torque")) {
    const rep = t.includes("4x10") ? 600 : 480;
    const repsXml = Array.from({ length: 4 }, () => `<SteadyState Duration="${rep}" Power="0.86" Cadence="60"/>`).join(`<SteadyState Duration="240" Power="0.55" Cadence="90"/>`);
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.72"/>${repsXml}<Cooldown Duration="600" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("2x20")) {
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.75"/><SteadyState Duration="1200" Power="0.89" Cadence="${cad}"/><SteadyState Duration="300" Power="0.55" Cadence="85"/><SteadyState Duration="1200" Power="0.91" Cadence="${cad}"/><Cooldown Duration="900" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("3x15")) {
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.75"/><SteadyState Duration="900" Power="0.90" Cadence="${cad}"/><SteadyState Duration="300" Power="0.55" Cadence="85"/><SteadyState Duration="900" Power="0.90" Cadence="${cad}"/><SteadyState Duration="300" Power="0.55" Cadence="85"/><SteadyState Duration="900" Power="0.91" Cadence="${cad}"/><Cooldown Duration="600" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("tempo / ss") || t.includes("combo")) {
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.72"/><SteadyState Duration="1200" Power="0.84" Cadence="${cad}"/><SteadyState Duration="300" Power="0.55" Cadence="85"/><SteadyState Duration="1200" Power="0.89" Cadence="${cad}"/><Cooldown Duration="600" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("surge")) {
    blocks = `<Warmup Duration="600" PowerLow="0.50" PowerHigh="0.72"/><SteadyState Duration="600" Power="0.84" Cadence="${cad}"/><SteadyState Duration="30" Power="1.05" Cadence="95"/><SteadyState Duration="180" Power="0.55" Cadence="85"/><SteadyState Duration="600" Power="0.84" Cadence="${cad}"/><SteadyState Duration="30" Power="1.05" Cadence="95"/><SteadyState Duration="180" Power="0.55" Cadence="85"/><SteadyState Duration="600" Power="0.84" Cadence="${cad}"/><SteadyState Duration="30" Power="1.05" Cadence="95"/><Cooldown Duration="750" PowerLow="0.65" PowerHigh="0.45"/>`;
  } else if (t.includes("opener")) {
    blocks = `<Warmup Duration="600" PowerLow="0.48" PowerHigh="0.70"/><SteadyState Duration="180" Power="0.90" Cadence="92"/><SteadyState Duration="180" Power="0.55" Cadence="85"/><SteadyState Duration="180" Power="0.90" Cadence="92"/><SteadyState Duration="180" Power="0.55" Cadence="85"/><SteadyState Duration="180" Power="0.90" Cadence="92"/><Cooldown Duration="1200" PowerLow="0.62" PowerHigh="0.45"/>`;
  } else if ((mins >= 90 || item.type === "long") && !t.includes("easy") && !t.includes("z1")) {
    const pwr = mins >= 150 ? "0.65" : "0.63";
    blocks = buildSaddleSaverBlocks(mins, pwr, cad);
  } else {
    const steadySecs = Math.max(600, mins * 60 - 960);
    const pwr = t.includes("easy") || t.includes("z1") ? "0.60" : "0.65";
    blocks = `<Warmup Duration="480" PowerLow="0.48" PowerHigh="0.63"/><SteadyState Duration="${steadySecs}" Power="${pwr}" Cadence="${cad}"/><Cooldown Duration="480" PowerLow="0.60" PowerHigh="0.45"/>`;
  }

  return `<workout_file><author>Antigravity</author><name>${escXml(title)}</name><description>${escXml(item.desc || "")}</description><sportType>bike</sportType><workout>${blocks}</workout></workout_file>`;
}

function zoneColorsForPct(pct) {
  if (pct >= 96) return { tw: "bg-red-500", hex: "#ef4444", textHex: "#ffffff" };
  if (pct >= 88) return { tw: "bg-yellow-500", hex: "#eab308", textHex: "#000000" };
  if (pct >= 76) return { tw: "bg-green-500", hex: "#22c55e", textHex: "#ffffff" };
  return { tw: "bg-blue-500", hex: "#3b82f6", textHex: "#ffffff" };
}

export function parseZwoToSpec(zwoXml, item = {}) {
  if (!zwoXml || typeof zwoXml !== "string") return null;
  const tagRegex = /<(SteadyState|IntervalsT)\s+([^>]+?)\/?>(?:<\/\1>)?/gi;
  const blocks = [];
  let match;
  while ((match = tagRegex.exec(zwoXml)) !== null) {
    const tag = match[1];
    const attrs = match[2];
    const attrNum = (name, def = 0) => {
      const m = attrs.match(new RegExp(`${name}=["']([\\d.]+)["']`, "i"));
      return m ? parseFloat(m[1]) : def;
    };
    if (tag.toLowerCase() === "intervalst") {
      const repeat = Math.min(6, Math.max(1, Math.round(attrNum("Repeat", 1))));
      const onSecs = attrNum("OnDuration", 60);
      const onPct = Math.round(attrNum("OnPower", 1.0) * 100);
      const offSecs = attrNum("OffDuration", 0);
      const offPct = Math.round(attrNum("OffPower", 0.55) * 100);
      const col = zoneColorsForPct(onPct);
      const durLbl = onSecs >= 60 ? `${Math.round(onSecs / 60)}m` : `${Math.round(onSecs)}s`;
      for (let i = 0; i < repeat; i++) {
        blocks.push({ label: `${durLbl} @ ${onPct}%`, ...col });
        if (offSecs > 0 && i < repeat - 1) {
          const offLbl = offSecs >= 60 ? `${Math.round(offSecs / 60)}m` : `${Math.round(offSecs)}s`;
          if (offPct < 62) {
            blocks.push({ isRest: true, label: `${offLbl} Z1` });
          } else {
            blocks.push({ label: `${offLbl} @ ${offPct}%`, ...zoneColorsForPct(offPct) });
          }
        }
      }
    } else {
      const secs = attrNum("Duration", 0);
      const pct = Math.round(attrNum("Power", 0.65) * 100);
      const durLbl = secs >= 60 ? `${Math.round(secs / 60)}m` : `${Math.round(secs)}s`;
      if (pct < 62 && secs <= 600) {
        if (blocks.length > 0) blocks.push({ isRest: true, label: `${durLbl} Z1` });
        continue;
      }
      const col = zoneColorsForPct(pct);
      blocks.push({ label: `${durLbl} @ ${pct}%`, ...col });
    }
  }
  while (blocks.length && blocks[blocks.length - 1].isRest) blocks.pop();
  if (blocks.length === 0) return null;
  if (blocks.length === 1 && item.type !== "intervals") {
    return {
      kind: "steady",
      tw: blocks[0].tw,
      hex: blocks[0].hex,
      label: `${item.duration || ""} Steady (${normalizePowerLabel(item.pwr) || blocks[0].label})`.trim()
    };
  }
  const capped = blocks.length > 9 ? blocks.slice(0, 9) : blocks;
  return { kind: "blocks", explicitRest: true, blocks: capped };
}

export function computeBlockConsistency(blockDays, completedDatesSet, manualChecks, todayIso = getTodayIso()) {
  if (!blockDays || blockDays.length === 0) {
    return { cells: [], streak: 0, pct: 100, saverUsedIso: null };
  }
  let todayIdx = blockDays.findIndex(d => d.iso === todayIso);
  if (todayIdx === -1) todayIdx = todayIso > blockDays[blockDays.length - 1].iso ? blockDays.length - 1 : 0;

  // Determine which single missed past workout day (if any) uses the 1-per-block Streak Saver,
  // walking backwards from today (or yesterday if today is not yet completed).
  const isDoneAt = (idx) => {
    const d = blockDays[idx];
    return Boolean(completedDatesSet.has(d.iso) || manualChecks[d.iso]);
  };
  const isRestAt = (idx) => blockDays[idx]?.type === "rest";

  let startIdx = isDoneAt(todayIdx) || isRestAt(todayIdx) ? todayIdx : todayIdx - 1;
  let saverUsedIso = null;
  let streak = 0;
  for (let i = startIdx; i >= 0; i--) {
    if (isDoneAt(i)) {
      streak++;
    } else if (isRestAt(i)) {
      // Planned rest days never break streak or consume the Streak Saver
      continue;
    } else if (!saverUsedIso) {
      saverUsedIso = blockDays[i].iso;
      // Streak Saver bridges 1 missed workout day per 4-week block
    } else {
      break;
    }
  }

  let eligibleCount = 0;
  let earnedCount = 0;
  const cells = blockDays.map((d, idx) => {
    const done = isDoneAt(idx);
    const rest = isRestAt(idx);
    const isToday = d.iso === todayIso;
    const isFuture = idx > todayIdx;
    const isSaved = d.iso === saverUsedIso;

    // Adherence % excludes planned rest days, future days, and uncompleted "today"
    if (!isFuture && !rest && (!isToday || done)) {
      eligibleCount++;
      if (done || isSaved) earnedCount++;
    }
    return { iso: d.iso, done, rest, isToday, isPast: idx < todayIdx, isFuture, isSaved };
  });

  const pct = eligibleCount > 0 ? Math.min(100, Math.round((earnedCount / eligibleCount) * 100)) : 100;
  return { cells, streak, pct, saverUsedIso };
}

export function isOutdoorRide(item) {
  if (!item || item.type === "rest" || item.type === "gym") return false;
  if (item.outdoor === true) return true;
  return /\b(mtb|gravel|trail|outdoor|singletrack|brx|barry)\b/i.test(item.title || "");
}

export function getCardVisualTheme(item) {
  if (!item || item.type === "rest") {
    return { pill: "bg-slate-800/70 text-slate-400 border-slate-700", badge: "bg-slate-500/15 text-slate-400 border-slate-500/30", label: "REST" };
  }
  if (item.type === "gym") {
    return { pill: "bg-purple-500/15 text-purple-300 border-purple-500/35", badge: "bg-purple-500/15 text-purple-300 border-purple-500/35", label: "STRENGTH" };
  }
  if (isOutdoorRide(item)) {
    return { pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35", label: "🌲 OUTDOOR" };
  }
  if (item.type === "intervals") {
    const tl = (item.title || "").toLowerCase();
    const isHard = /(threshold|vo2|micro|burst|over-under|pyramid|surge|ftp)/i.test(tl);
    return isHard
      ? { pill: "bg-red-500/15 text-red-300 border-red-500/35", badge: "bg-red-500/15 text-red-400 border-red-500/30", label: "HARD HIIT" }
      : { pill: "bg-yellow-500/15 text-yellow-300 border-yellow-500/35", badge: "bg-yellow-500/15 text-yellow-300 border-yellow-500/35", label: "SWEET SPOT" };
  }
  if (item.type === "long") {
    return { pill: "bg-blue-500/20 text-blue-200 border-blue-500/40", badge: "bg-blue-500/20 text-blue-300 border-blue-500/40", label: "LONG BASE" };
  }
  return { pill: "bg-blue-500/15 text-blue-300 border-blue-500/30", badge: "bg-blue-500/15 text-blue-400 border-blue-500/30", label: "ZONE 2" };
}

export function getWorkoutBarsSpec(item) {
  if (!item || item.type === "rest") return { kind: "rest" };
  if (item.type === "gym") return { kind: "gym" };
  if (isOutdoorRide(item)) {
    return { kind: "outdoor", label: item.title, pwr: normalizePowerLabel(item.pwr) };
  }
  if (item.zwo_xml) {
    const parsed = parseZwoToSpec(item.zwo_xml, item);
    if (parsed) return parsed;
  }
  if (item.type === "endurance" || item.type === "long") {
    return { kind: "steady", tw: "bg-blue-500", hex: "#3b82f6", label: `${item.duration} Steady Zone 2 (${normalizePowerLabel(item.pwr)}) • Blue Z2 Base` };
  }

  const tl = (item.title || "").toLowerCase();
  if (tl.includes("surge")) {
    return {
      kind: "surge",
      blocks: Array.from({ length: 3 }, () => ({
        label: "10m Z3", tw: "bg-green-500", hex: "#22c55e", textHex: "#ffffff",
        spikeTw: "bg-red-500", spikeHex: "#ef4444", spikeLabel: "30s"
      }))
    };
  }
  if (tl.includes("vo2") || tl.includes("micro") || tl.includes("burst")) {
    return {
      kind: "blocks", gapLabel: "2m Z1",
      blocks: Array.from({ length: 4 }, () => ({ label: "VO2 115%", tw: "bg-red-500", hex: "#ef4444", textHex: "#ffffff" }))
    };
  }
  if (tl.includes("pyramid")) {
    return {
      kind: "blocks", gapLabel: "3m Z1",
      blocks: [
        { label: "5m @ 95%", tw: "bg-orange-500", hex: "#f97316", textHex: "#000000" },
        { label: "8m @ 100%", tw: "bg-red-500", hex: "#ef4444", textHex: "#ffffff" },
        { label: "5m @ 95%", tw: "bg-orange-500", hex: "#f97316", textHex: "#000000" }
      ]
    };
  }
  if (tl.includes("opener")) {
    return {
      kind: "blocks", gapLabel: "3m Z1",
      blocks: Array.from({ length: 3 }, () => ({ label: "3m @ 90%", tw: "bg-yellow-500", hex: "#eab308", textHex: "#000000" }))
    };
  }
  if (tl.includes("combo") || tl.includes("tempo / ss")) {
    return {
      kind: "blocks", gapLabel: "5m Z1",
      blocks: [
        { label: "20m @ 84% (Z3)", tw: "bg-green-500", hex: "#22c55e", textHex: "#ffffff" },
        { label: "20m @ 89% (SS)", tw: "bg-yellow-500", hex: "#eab308", textHex: "#000000" }
      ]
    };
  }
  const repMatch = tl.match(/(\d+)\s*x\s*(\d+)\s*m/);
  const count = repMatch ? Math.min(4, Math.max(2, parseInt(repMatch[1], 10))) : 2;
  const mins = repMatch ? repMatch[2] : "15";
  const isThresh = tl.includes("threshold") || tl.includes("over-under");
  const isTorque = tl.includes("torque");
  const tw = isThresh ? "bg-red-500" : isTorque ? "bg-orange-500" : "bg-yellow-500";
  const hex = isThresh ? "#ef4444" : isTorque ? "#f97316" : "#eab308";
  const textHex = isThresh ? "#ffffff" : "#000000";
  const pwrLbl = tl.includes("over-under") ? "O/U 95–105%" : isThresh ? "100% (Z4)" : isTorque ? "86% @ 60rpm" : "90% (SS)";
  return {
    kind: "blocks", gapLabel: "5m Z1",
    blocks: Array.from({ length: count }, () => ({ label: `${mins}m @ ${pwrLbl}`, tw, hex, textHex }))
  };
}

export function matchActualActivity(item, activities) {
  if (!item || !item.iso || !Array.isArray(activities)) return null;
  const sameDay = activities.filter(a => a && a.date === item.iso && (a.duration_mins || 0) > 0);
  if (!sameDay.length) return null;

  const classify = (a) => {
    const t = String(a.type || "").toLowerCase();
    const isRideAct = /ride|cycl|mtb|mountain|gravel|bike/.test(t);
    const isGymAct = /strength|weight|gym|training|workout/.test(t) && !isRideAct;
    return { isRideAct, isGymAct };
  };

  const score = (a) => {
    const { isRideAct, isGymAct } = classify(a);
    let s = 0;
    if (item.type === "gym" && isGymAct) s += 100;
    else if (item.type !== "gym" && item.type !== "rest" && isRideAct) s += 100;
    if (a.source === "intervals" && a.tss) s += 15;
    if (a.np_watts || a.avg_watts) s += 10;
    s += (a.duration_mins || 0) * 0.1;
    return s;
  };

  const ranked = [...sameDay].sort((a, b) => score(b) - score(a));
  const best = { ...ranked[0] };
  if (best.calories == null) {
    const bestCls = classify(best);
    const garminMatch = sameDay.find(a => {
      if (a.source !== "garmin" || a.calories == null) return false;
      const cls = classify(a);
      return (bestCls.isRideAct && cls.isRideAct) || (bestCls.isGymAct && cls.isGymAct);
    });
    if (garminMatch) best.calories = garminMatch.calories;
  }
  return best;
}

export function formatActualMetricLabel(actual) {
  if (!actual) return null;
  if (actual.np_watts) return `${actual.np_watts}W NP`;
  if (actual.avg_watts) return `${actual.avg_watts}W`;
  if (actual.avg_hr) return `${actual.avg_hr} bpm`;
  return null;
}
