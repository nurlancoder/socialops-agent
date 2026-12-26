/**
 * Backend olmadan işləyən demo agent.
 *
 * backend/src/agents/workflowEngine.js ilə eyni addım ardıcıllığını qaytarır,
 * lakin niyyəti Gemini ilə yox, sadə açar söz qaydaları ilə müəyyən edir.
 * Buna görə `confidence` qaytarılmır: qaydaların real əminlik dərəcəsi yoxdur.
 */

const STORAGE_KEY = "socialops.demo.orders";
const MAX_ORDERS = 50;

const RULES = [
  { intent: "spam", pattern: /pulsuz izləyici|izləyici (al|sat)|kripto|bitcoin|qazan(c|ma)|free followers|crypto|https?:\/\//i },
  { intent: "complaint", pattern: /şikayət|gəlmir|gəlməyib|gəlmədi|\bpis|xarab|qırıq|narazı|geri qaytar|aldat|complain|broken|refund|\blate\b/i },
  { intent: "order", pattern: /istəyirəm|istəyirik|sifariş (et|ver)|almaq|alıram|göndərin|i want|order|buy/i },
];

const ORDER_PATTERN =
  /(\d+)\s*(?:ədəd|dənə|eded|dene|x)?\s+([^,.!?]+?)\s+(?:istəyirəm|istəyirik|sifariş|almaq|alıram|göndərin)/i;

export function classifyIntent(text) {
  return RULES.find(({ pattern }) => pattern.test(text))?.intent ?? "question";
}

export function extractOrder(text) {
  const match = text.match(ORDER_PATTERN);
  return match
    ? { product: match[2].trim(), quantity: Number(match[1]) }
    : { product: null, quantity: null };
}

function buildSteps(intent) {
  const steps = [
    { step: "intent_analysis", status: "completed", result: intent },
    { step: "save_local", status: "completed" },
  ];
  if (intent === "order") return [...steps, { step: "owner_notification", status: "completed" }];
  if (intent === "complaint") return [...steps, { step: "priority_alert", status: "triggered" }];
  return steps;
}

export function createDemoOrder(text, now = new Date()) {
  const intent = classifyIntent(text);
  const id = `demo_${now.getTime()}`;
  return {
    id,
    customerId: id,
    originalMessage: text,
    intent,
    extractedData: intent === "order" ? extractOrder(text) : { product: null, quantity: null },
    createdAt: now.toISOString(),
    workflowLog: { steps: buildSteps(intent) },
  };
}

export function loadDemoOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

export function saveDemoOrder(order) {
  const orders = [order, ...loadDemoOrders()].slice(0, MAX_ORDERS);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Yaddaş bağlıdır: siyahı səhifə yenilənənə qədər ekranda qalır.
  }
  return orders;
}
