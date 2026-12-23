import test from "node:test"; import assert from "node:assert/strict"; import "../cards.js";
const T = globalThis.TEKSER, m = T.match;
test("15 карточек, по 5 на модель, оба языка и источник", () => {
  assert.equal(T.CARDS.length, 15);
  for (const c of T.CARS) assert.equal(T.CARDS.filter(x => x.car === c.id).length, 5);
  for (const c of T.CARDS) { for (const l of ["ru", "kk"]) for (const k of ["t", "check", "say"]) assert.ok(c[l][k], c.id); assert.ok(c.src.every(s => T.SRC[s])); }
});
test("все признаки карточек существуют", () => { const all = Object.values(T.TAGS).flatMap(Object.keys); for (const c of T.CARDS) for (const t of c.tags) assert.ok(all.includes(t), c.id + t); });
test("любой опасный признак и тормоза дают красный", () => {
  for (const c of T.CARS) { for (const f of Object.keys(T.FLAGS)) assert.equal(m(c.id, ["rattle", "cold"], [f]).light, "red"); assert.equal(m(c.id, ["brake"], []).light, "red"); }
});
test("зелёный только при полном совпадении", () => {
  assert.equal(m("camry", ["rattle", "cold"], []).light, "green");
  for (const x of [["cold"], ["rattle"], ["rattle", "cold", "knock"], ["rattle", "cold", "weak"], []]) assert.notEqual(m("camry", x, []).light, "green");
});
test("ИИ не может смягчить цвет", () => {
  const a = { light: "green", causes: [{ title: "x" }] };
  assert.equal(T.cleanAI(a, "red").light, "red"); assert.equal(T.cleanAI(a, "yellow").light, "yellow");
  assert.equal(T.cleanAI({ ...a, light: "red" }, "green").light, "red"); assert.equal(T.cleanAI({ light: "green", causes: [] }, "green"), null);
});
