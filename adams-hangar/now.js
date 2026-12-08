/* Built by tools/build-patch-history.mjs from the official update notes. Do not edit by hand.
   Damage and durability are ratios (the notes give max level figures, so the hangar's own level
   numbers scale by the same ratio); reload and speed are the new values. */
const NOW = {"ver":"12.6","items":{}};
/* Apply NOW to the hangar arrays in place. Returns the old values, keyed like "weapon/shatter". */
function applyNow(W, R, TITANS) {
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), was = {};
  const set = (key, row, i, v) => { if (v == null || !(+row[i]) || row[i] === v) return; (was[key] ||= {})[i] = row[i]; row[i] = v; };
  for (const w of W) { const n = NOW.items["weapon/" + slug(w[0])]; if (!n) continue;
    const k = "weapon/" + slug(w[0]); if (n.dmg) set(k, w, 4, Math.round(w[4] * n.dmg)); set(k, w, 6, n.reload); }
  for (const r of R) { const n = NOW.items["robot/" + slug(r[0])]; if (!n) continue;
    const k = "robot/" + slug(r[0]); if (n.hp) set(k, r, 4, Math.round(r[4] * n.hp)); set(k, r, 5, n.speed); }
  for (const t of TITANS) { const n = NOW.items["titan/" + slug(t[0])]; if (!n) continue;
    const k = "titan/" + slug(t[0]); if (n.hp) set(k, t, 3, Math.round(t[3] * n.hp)); set(k, t, 4, n.speed); }
  return was;
}
