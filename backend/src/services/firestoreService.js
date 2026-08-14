import admin from "firebase-admin";

// Firebase Admin SDK-nı yalnız bir dəfə başlat
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    projectId: process.env.GOOGLE_CLOUD_PROJECT,
  });
}

const db = admin.firestore();
const ORDERS_COLLECTION = "orders";

/**
 * Yeni sifariş/DM qeydini Firestore-a yazır.
 * @param {object} orderData - { customerId, message, intent, extractedData, status }
 * @returns {Promise<string>} - yaradılan sənədin ID-si
 */
export async function saveOrder(orderData) {
  const docRef = await db.collection(ORDERS_COLLECTION).add({
    ...orderData,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    status: orderData.status || "pending",
  });
  return docRef.id;
}

/**
 * Sifarişin statusunu yeniləyir (məs: pending -> confirmed -> shipped)
 */
export async function updateOrderStatus(orderId, newStatus) {
  await db.collection(ORDERS_COLLECTION).doc(orderId).update({
    status: newStatus,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

/**
 * Workflow tamamlandıqdan sonra tam addım tarixçəsini (bildiriş addımı
 * daxil olmaqla) sənədə yazır - dashboard-da WorkflowTrail komponenti
 * səhifə yeniləndikdən sonra da bütün addımları göstərə bilsin deyə.
 */
export async function updateOrderWorkflowLog(orderId, workflowLog) {
  await db.collection(ORDERS_COLLECTION).doc(orderId).update({
    workflowLog,
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

/**
 * Bütün sifarişləri gətirir (dashboard üçün, ən yenidən köhnəyə doğru)
 */
export async function getAllOrders(limit = 50) {
  const snapshot = await db
    .collection(ORDERS_COLLECTION)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();

  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export { db };
