import test from "node:test";
import assert from "node:assert/strict";
import { classifyIntent, createDemoOrder, extractOrder } from "./demoAgent.mjs";

test("classifies the simulator presets", () => {
  assert.equal(classifyIntent("Salam, 2 ədəd qara qulaqcıq istəyirəm, qiyməti neçəyədir?"), "order");
  assert.equal(classifyIntent("Sifarişim 2 həftədir gəlmir, çox pis xidmətdir!"), "complaint");
  assert.equal(classifyIntent("İşiniz bazar günləri açıqdır?"), "question");
});

test("classifies promotional links as spam", () => {
  assert.equal(classifyIntent("Pulsuz izləyici üçün https://spam.example"), "spam");
});

test("extracts product and quantity", () => {
  assert.deepEqual(extractOrder("Salam, 2 ədəd qara qulaqcıq istəyirəm"), { product: "qara qulaqcıq", quantity: 2 });
  assert.deepEqual(extractOrder("Qulaqcıq istəyirəm"), { product: null, quantity: null });
});

test("notifies the owner only for orders and complaints", () => {
  const lastStep = (text) => createDemoOrder(text).workflowLog.steps.at(-1).step;
  assert.equal(lastStep("1 ədəd kabel istəyirəm"), "owner_notification");
  assert.equal(lastStep("Məhsul xarab gəldi"), "priority_alert");
  assert.equal(lastStep("Ünvanınız haradır?"), "save_local");
});
