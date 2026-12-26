import test from "node:test";
import assert from "node:assert/strict";
import { runSocialOpsWorkflow } from "../src/agents/workflowEngine.js";

const EMPTY_DATA = { product: null, quantity: null, customer_note: null };
const MESSAGE = { customerId: "user_1", text: "Salam" };

async function runWith(analysis) {
  const saved = [];
  const notifications = [];
  const result = await runSocialOpsWorkflow(MESSAGE, {
    analyzeIntent: async () => ({ suggested_reply: "Salam!", extracted_data: EMPTY_DATA, ...analysis }),
    saveOrder: async (order) => {
      saved.push(order);
      return "order_1";
    },
    updateOrderWorkflowLog: async () => {},
    sendOwnerNotification: async (payload) => {
      notifications.push(payload);
      return true;
    },
  });
  return { result, saved, notifications };
}

test("an unusable analysis is stored for review and the owner is told", async () => {
  const { result, saved, notifications } = await runWith({
    intent: "question",
    confidence: 0,
    error: "parse_failed",
  });
  assert.equal(saved[0].status, "needs_review");
  assert.equal(result.needsReview, true);
  assert.deepEqual(notifications, [
    { orderId: "order_1", customerId: "user_1", reason: "needs_review", message: "Salam" },
  ]);
  assert.equal(result.workflowLog.steps.at(-1).step, "owner_notification");
});

test("a valid order still waits for confirmation", async () => {
  const { result, saved, notifications } = await runWith({
    intent: "order",
    confidence: 0.9,
    extracted_data: { product: "kabel", quantity: 2, customer_note: null },
  });
  assert.equal(saved[0].status, "pending_confirmation");
  assert.equal(result.needsReview, false);
  assert.deepEqual(notifications, [
    { orderId: "order_1", customerId: "user_1", product: "kabel", quantity: 2 },
  ]);
});

test("complaints alert the owner and valid questions are only logged", async () => {
  const complaint = await runWith({ intent: "complaint", confidence: 0.9 });
  assert.equal(complaint.saved[0].status, "logged");
  assert.equal(complaint.notifications[0].priority, "high");

  const question = await runWith({ intent: "question", confidence: 0.9 });
  assert.equal(question.saved[0].status, "logged");
  assert.equal(question.notifications.length, 0);
});
