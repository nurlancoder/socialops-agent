import { Router } from "express";
import { runSocialOpsWorkflow } from "../agents/workflowEngine.js";
import { getAllOrders, updateOrderStatus } from "../services/firestoreService.js";

const router = Router();

/**
 * POST /api/agent/process-message
 * Demo/webhook üçün əsas giriş nöqtəsi - gələn DM mətnini
 * tam agent workflow-undan keçirir.
 *
 * Body: { customerId: string, text: string, platform?: string }
 */
router.post("/process-message", async (req, res) => {
  try {
    const { customerId, text, platform } = req.body;

    if (!customerId || !text) {
      return res.status(400).json({
        error: "customerId və text sahələri məcburidir",
      });
    }

    const result = await runSocialOpsWorkflow({ customerId, text, platform });
    return res.status(200).json(result);
  } catch (error) {
    console.error("[agentRoutes] process-message xətası:", error);
    return res.status(500).json({ error: "Daxili server xətası" });
  }
});

/**
 * GET /api/agent/orders
 * Dashboard üçün bütün sifarişləri qaytarır.
 */
router.get("/orders", async (req, res) => {
  try {
    const orders = await getAllOrders();
    return res.status(200).json({ orders });
  } catch (error) {
    console.error("[agentRoutes] orders xətası:", error);
    return res.status(500).json({ error: "Sifarişləri gətirmək alınmadı" });
  }
});

/**
 * PATCH /api/agent/orders/:orderId/status
 * Sifariş statusunu əl ilə yeniləmək üçün (dashboard-dan).
 */
router.patch("/orders/:orderId/status", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: "status sahəsi məcburidir" });
    }

    await updateOrderStatus(orderId, status);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("[agentRoutes] status update xətası:", error);
    return res.status(500).json({ error: "Statusu yeniləmək alınmadı" });
  }
});

export default router;
