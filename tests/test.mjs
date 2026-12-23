import { splitBill, validateIntent, disclosureReceipt, planSplit } from "../core.mjs";
let pass = 0, fail = 0;
const t = (name, fn) => { try { fn(); pass++; console.log("ok", name); } catch (e) { fail++; console.log("FAIL", name, e.message); } };
const eq = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} != ${JSON.stringify(b)}`); };

t("equal split sums exactly", () => {
  const s = splitBill({ totalCents: 10000, members: [{name:"A"},{name:"B"},{name:"C"}] });
  eq(s.reduce((a,x)=>a+x.shareCents,0), 10000);
});
t("largest remainder is fair", () => {
  const s = splitBill({ totalCents: 100, members: [{name:"A"},{name:"B"},{name:"C"}] });
  eq(s.map(x=>x.shareCents).sort(), [33,33,34]);
});
t("weighted split", () => {
  const s = splitBill({ totalCents: 9000, members: [{name:"A",weight:2},{name:"B",weight:1}] });
  eq(s.map(x=>x.shareCents), [6000,3000]);
});
t("rejects zero total", () => { let threw=false; try{ splitBill({totalCents:0,members:[{name:"A"}]}) }catch{threw=true} eq(threw,true); });
t("rejects duplicate names", () => { let threw=false; try{ splitBill({totalCents:100,members:[{name:"A"},{name:"A"}]}) }catch{threw=true} eq(threw,true); });
t("rejects 0x recipient as not shielded", () => {
  const v = validateIntent({ payAddress: "0x" + "a".repeat(40), amountCents: 500 });
  eq(v.ok, false);
});
t("accepts base58 pay address shape", () => {
  const v = validateIntent({ payAddress: "7".repeat(184), amountCents: 500 });
  eq(v.ok, true);
});
t("receipt hides shares when shielded", () => {
  const r = disclosureReceipt({ shares: [{name:"A",shareCents:500},{name:"B",shareCents:500}] });
  eq(r.hiddenFromPublic.includes("each member's share"), true);
  eq(r.totalCents, 1000);
});
t("receipt warns about boundary fingerprint", () => {
  const r = disclosureReceipt({ shares: [{name:"A",shareCents:500}] });
  eq(r.warning.includes("fingerprint"), true);
});
t("plan is intent-only, never fakes settlement", () => {
  const p = planSplit({ totalCents: 3000, members: [{name:"A"},{name:"B"}] });
  eq(p.intents.every(i => i.status === "intent-only"), true);
});
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
