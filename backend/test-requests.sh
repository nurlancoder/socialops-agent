#!/bin/bash
# Lokal server işlədikdən sonra bu skripti işə sal: bash test-requests.sh
# Əvvəlcə: npm run dev (başqa terminalda)

BASE_URL="http://localhost:8080"

echo "1) Health check..."
curl -s "$BASE_URL/health" | python3 -m json.tool
echo ""

echo "2) Sifariş niyyəti olan mesaj göndərilir..."
curl -s -X POST "$BASE_URL/api/agent/process-message" \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "test_user_001",
    "text": "Salam, mən 2 ədəd qara rəngli qulaqcıq istəyirəm, qiyməti nə qədərdir?",
    "platform": "instagram"
  }' | python3 -m json.tool
echo ""

echo "3) Şikayət mesajı göndərilir..."
curl -s -X POST "$BASE_URL/api/agent/process-message" \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "test_user_002",
    "text": "Sifarişim 2 həftədir gəlmir, çox pis xidmətdir!",
    "platform": "instagram"
  }' | python3 -m json.tool
echo ""

echo "4) Bütün sifarişlər gətirilir..."
curl -s "$BASE_URL/api/agent/orders" | python3 -m json.tool
