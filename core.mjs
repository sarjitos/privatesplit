// PrivateSplit core — deterministic, fail-closed split-bill planner for the
// AnomaPay track. No network, no keys, no fake settlement: it produces
// payment intents + a privacy disclosure receipt. Real shielded settlement
// needs AnomaPay backend/indexer credentials (Heliax) — stated, not faked.

export function splitBill({ totalCents, members }) {
  if (!Number.isInteger(totalCents) || totalCents <= 0) throw new Error("total must be positive integer cents");
  if (!Array.isArray(members) || members.length === 0) throw new Error("members required");
  const names = members.map(m => String(m?.name ?? "").trim());
  if (names.some(n => !n)) throw new Error("every member needs a name");
  if (new Set(names).size !== names.length) throw new Error("duplicate member name");
  const weights = members.map(m => m.weight ?? 1);
  if (weights.some(w => !(w > 0) || !Number.isFinite(w))) throw new Error("weights must be positive");
  const W = weights.reduce((a, b) => a + b, 0);
  // Largest-remainder allocation: shares always sum exactly to total.
  const raw = weights.map(w => (totalCents * w) / W);
  const shares = raw.map(Math.floor);
  let rest = totalCents - shares.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - shares[i], i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; rest > 0; k++, rest--) shares[order[k % order.length][1]]++;
  return names.map((name, i) => ({ name, shareCents: shares[i] }));
}

const PAYADDR_RE = /^[1-9A-HJ-NP-Za-km-z]{100,220}$/; // base58-ish, length-gated; real validation is SDK-side
export function validateIntent({ payAddress, amountCents, note = "" }) {
  const errors = [];
  if (typeof payAddress !== "string" || !PAYADDR_RE.test(payAddress.trim()))
    errors.push("recipient must be an AnomaPay Pay Address (not a 0x address)");
  if (typeof payAddress === "string" && payAddress.trim().startsWith("0x"))
    errors.push("0x address would make this a public withdrawal, not a shielded payment");
  if (!Number.isInteger(amountCents) || amountCents <= 0) errors.push("amount must be positive integer cents");
  if (String(note).length > 140) errors.push("note too long (max 140 chars)");
  return { ok: errors.length === 0, errors };
}

export function disclosureReceipt({ shares, mode = "shielded" }) {
  if (!Array.isArray(shares) || shares.length === 0) throw new Error("shares required");
  const total = shares.reduce((a, s) => a + s.shareCents, 0);
  const shielded = mode === "shielded";
  return {
    mode,
    totalCents: total,
    members: shares.length,
    publicOnChain: shielded
      ? ["that a shielded transfer happened", "deposit/withdrawal boundaries (amount + timing at the edges)"]
      : ["sender address", "recipient address", "exact amount per member", "full member list"],
    hiddenFromPublic: shielded
      ? ["who paid whom inside the pool", "each member's share", "the member list"]
      : [],
    stillVisibleTo: shielded
      ? ["the AnomaPay backend that builds the proof", "anyone you share a receipt with", "tax/compliance duties still apply"]
      : ["everyone"],
    warning: shielded
      ? "Shielding exactly the bill total and unshielding minutes later is a timing/amount fingerprint. Vary amounts and timing at the boundaries."
      : "Public split: every share is permanently visible and linkable.",
  };
}

export function planSplit(input) {
  const shares = splitBill(input);
  const intents = shares.map(s => ({
    to: s.name, amountCents: s.shareCents,
    rail: "anomapay-shielded", status: "intent-only",
    needs: "recipient Pay Address + AnomaPay backend credentials to settle",
  }));
  return { shares, intents, receipt: disclosureReceipt({ shares }) };
}
