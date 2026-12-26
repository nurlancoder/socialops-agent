const INTENTS = ["order", "question", "complaint", "spam"];
const MAX_QUANTITY = 1000;
const MAX_PRODUCT_LENGTH = 200;
const MAX_NOTE_LENGTH = 500;
const MAX_REPLY_LENGTH = 1000;

const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const isText = (value, maxLength) => typeof value === "string" && value.length <= maxLength;

function assertField(isValid, field) {
  if (!isValid) throw new Error(`modelin cavabında yanlış sahə: ${field}`);
}

/**
 * Modelin cavabını yoxlayır və yalnız tanınan sahələri qaytarır.
 * Yanlış dəyər düzəldilmir, xəta atılır: belə mesaja insan baxmalıdır.
 */
export function parseIntentAnalysis(value) {
  assertField(isObject(value), "cavab");
  const { intent, confidence, extracted_data: extracted, suggested_reply: reply } = value;

  assertField(INTENTS.includes(intent), "intent");
  assertField(typeof confidence === "number" && confidence >= 0 && confidence <= 1, "confidence");
  assertField(isObject(extracted), "extracted_data");

  const { product = null, quantity = null, customer_note: note = null } = extracted;
  assertField(product === null || isText(product, MAX_PRODUCT_LENGTH), "product");
  assertField(
    quantity === null || (Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY),
    "quantity"
  );
  assertField(note === null || isText(note, MAX_NOTE_LENGTH), "customer_note");
  assertField(isText(reply, MAX_REPLY_LENGTH) && reply.trim() !== "", "suggested_reply");

  return {
    intent,
    confidence,
    extracted_data: { product, quantity, customer_note: note },
    suggested_reply: reply,
  };
}
