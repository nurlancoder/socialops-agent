"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Bot } from "lucide-react";
import StatsBar from "../components/StatsBar";
import OrderCard from "../components/OrderCard";
import DmSimulator from "../components/DmSimulator";
import EmptyState from "../components/EmptyState";
import { createDemoOrder, loadDemoOrders, saveDemoOrder } from "../lib/demoAgent.mjs";

// Backend ünvanı verilməyibsə, dashboard brauzerdəki demo agentlə işləyir.
const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const IS_DEMO = !API_BASE;

const FILTERS = [
  { key: "all", label: "Hamısı" },
  { key: "order", label: "Sifarişlər" },
  { key: "complaint", label: "Diqqət tələb edir" },
];

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [newOrderId, setNewOrderId] = useState(null);
  const [isBackendUp, setIsBackendUp] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/agent/orders`);
      if (!res.ok) throw new Error("Sifarişləri gətirmək alınmadı");
      const data = await res.json();
      setOrders(data.orders || []);
      setError(null);
      setIsBackendUp(true);
    } catch (err) {
      setIsBackendUp(false);
      setError("Backend serverə qoşulmaq alınmadı. `npm run dev` işlədiyini yoxla.");
    }
  }, []);

  useEffect(() => {
    if (IS_DEMO) {
      setOrders(loadDemoOrders());
      return undefined;
    }
    fetchOrders();
    const interval = setInterval(fetchOrders, 8000); // yumşaq polling - real-time hissi üçün
    return () => clearInterval(interval);
  }, [fetchOrders]);

  function highlightOrder(orderId) {
    setNewOrderId(orderId);
    setTimeout(() => setNewOrderId(null), 3000);
  }

  async function handleSendMessage(text) {
    if (IS_DEMO) {
      const order = createDemoOrder(text);
      const saved = saveDemoOrder(order);
      setOrders((current) => (saved[0]?.id === order.id ? saved : [order, ...current]));
      highlightOrder(order.id);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/agent/process-message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: `demo_${Date.now()}`,
          text,
          platform: "instagram",
        }),
      });
      if (!res.ok) throw new Error("Agent cavab vermədi");
      const result = await res.json();
      await fetchOrders();
      if (result.orderId) {
        highlightOrder(result.orderId);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  const filteredOrders = useMemo(() => {
    if (filter === "all") return orders;
    return orders.filter((o) => o.intent === filter);
  }, [orders, filter]);

  const complaintCount = orders.filter((o) => o.intent === "complaint").length;

  return (
    <main className="min-h-screen bg-base">
      <header className="border-b border-line px-6 py-4 sticky top-0 bg-base/90 backdrop-blur-sm z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-agent/10 flex items-center justify-center">
              <Bot size={16} className="text-agent" strokeWidth={2} />
            </div>
            <div>
              <h1 className="font-display text-base font-semibold text-ink leading-tight">
                SocialOps <span className="text-agent">Agent</span>
              </h1>
              <p className="text-[11px] text-muted font-mono">
                Taskmaster Track — All Things Agentic Hackathon
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isBackendUp ? "bg-order animate-pulse" : "bg-alert"
              }`}
            />
            {IS_DEMO ? "Demo rejimi" : isBackendUp ? "Agent aktiv" : "Bağlantı yoxdur"}
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {IS_DEMO && (
          <p
            role="note"
            className="bg-surface border border-line rounded-xl px-4 py-3 mb-4 text-xs text-muted leading-relaxed"
          >
            <span className="text-agent font-medium">Demo rejimi.</span> Tam versiyada mesajı Gemini
            təhlil edir və nəticə Firestore-a yazılır. Burada backend qoşulmayıb: niyyət sadə qaydalarla
            müəyyən olunur, bildirişlər simulyasiyadır, mesajlar yalnız brauzerinizdə saxlanılır.
          </p>
        )}

        <DmSimulator onSend={handleSendMessage} isLoading={isLoading} />

        <div className="mt-6">
          <StatsBar orders={orders} />
        </div>

        {error && (
          <div className="bg-alert/10 border border-alert/20 text-alert text-sm rounded-lg px-4 py-3 mt-6">
            {error}
          </div>
        )}

        <div className="flex items-center gap-1 mt-6 mb-4">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                filter === f.key
                  ? "bg-surface2 text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {f.label}
              {f.key === "complaint" && complaintCount > 0 && (
                <span className="text-[10px] bg-alert/15 text-alert rounded-full px-1.5 py-0.5 font-mono">
                  {complaintCount}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredOrders.length === 0 && !error && <EmptyState />}
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} isNew={order.id === newOrderId} />
          ))}
        </div>
      </div>

      <footer className="max-w-3xl mx-auto px-6 py-8 text-center">
        <p className="text-[11px] text-muted/60 font-mono">
          Gemini 3.5 Flash · Cloud Run · Firestore — built for All Things Agentic Hackathon
        </p>
      </footer>
    </main>
  );
}
