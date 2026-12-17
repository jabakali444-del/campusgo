const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  totals,
  printingPrice,
  validateUniversityEmail,
  slotEligibility,
  canCancel,
} = require("../src/utils/rules.cjs");
const mock = require("../src/data/campus.json");
test("university-domain validation", () => {
  assert.equal(validateUniversityEmail("student@ua.edu.lb"), true);
  assert.equal(validateUniversityEmail("student@gmail.com"), false);
});
test("free delivery applies strictly above $10", () => {
  assert.equal(
    totals([{ unitPrice: 10, quantity: 1 }], mock.delivery).deliveryFee,
    0.5,
  );
  assert.equal(
    totals([{ unitPrice: 10.01, quantity: 1 }], mock.delivery).deliveryFee,
    0,
  );
});
test("printing pricing and maximum page validation", () => {
  assert.equal(
    printingPrice(
      { pages: 10, copies: 2, color: false, binding: "spiral" },
      mock.printingPrices,
    ),
    4,
  );
  assert.throws(() =>
    printingPrice(
      { pages: 201, copies: 1, color: false, binding: "none" },
      mock.printingPrices,
    ),
  );
});
test("SmartBreak rejects too-late delivery", () => {
  const date = new Date(2026, 10, 17, 11, 25);
  const out = slotEligibility(
    mock.deliverySlots[1],
    date,
    12,
    mock.delivery,
    mock.stores[0],
  );
  assert.equal(out.valid, false);
});
test("only Received orders can be cancelled", () => {
  assert.equal(canCancel("Received"), true);
  assert.equal(canCancel("Preparing"), false);
});
test("mock data meets PDF minimum", () => {
  assert.ok(mock.stores.length >= 4);
  assert.ok(mock.products.length >= 25);
  assert.ok(mock.buildings.length >= 6);
  assert.ok(mock.deliverySlots.length >= 5);
});
