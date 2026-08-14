import "dotenv/config";
import express from "express";
import cors from "cors";
import agentRoutes from "./routes/agentRoutes.js";

const app = express();

// Cloud Run PORT environment variable-ı avtomatik verir - buna hörmət et
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check - Cloud Run və monitoring alətləri üçün vacibdir
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "socialops-agent-backend",
    timestamp: new Date().toISOString(),
  });
});

// Əsas agent route-ları
app.use("/api/agent", agentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint tapılmadı" });
});

// Qlobal error handler - gözlənilməz xətalar server-i çökdürməsin
app.use((err, req, res, next) => {
  console.error("[server] Gözlənilməz xəta:", err);
  res.status(500).json({ error: "Daxili server xətası" });
});

app.listen(PORT, () => {
  console.log(`🚀 SocialOps Agent backend işə düşdü: http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/health`);
});
