declare global {
  interface Window { fbq?: (...args: any[]) => void; }
}

/** Registra o início do checkout no Meta Pixel. */
export function trackInitiateCheckout() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout");
  }
}

/** Registra Purchase somente após retorno com indicador explícito de pagamento aprovado. */
export function trackPurchaseOnConfirmedReturn() {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  const params = new URLSearchParams(window.location.search);
  const status = (params.get("status") || params.get("payment_status") || params.get("payment") || "").toLowerCase();
  const path = window.location.pathname.toLowerCase();
  const confirmedStatus = ["approved", "paid", "success", "succeeded", "completed"].includes(status);
  const confirmedPath = /(^|\/)(obrigado|sucesso|compra-aprovada|pagamento-aprovado)(\/|$)/.test(path);
  if (!confirmedStatus && !confirmedPath) return;
  const orderId = params.get("order_id") || params.get("transaction_id") || params.get("payment_id") || "confirmed";
  const dedupeKey = `meta_purchase_${orderId}`;
  if (window.sessionStorage.getItem(dedupeKey)) return;
  window.fbq("track", "Purchase");
  window.sessionStorage.setItem(dedupeKey, "1");
}
