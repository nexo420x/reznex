export async function workerMessage(type: string, data: Record<string, unknown> = {}) {
  if (!("serviceWorker" in navigator)) throw new Error("Browserul nu oferă modul offline.");
  const registration = await navigator.serviceWorker.getRegistration();
  const worker = registration?.active;
  if (!worker) throw new Error("Atelierul se pregătește. Reîncearcă în câteva secunde.");
  return new Promise<void>((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => { channel.port1.close(); reject(new Error("Pregătirea a durat prea mult. Verifică internetul și reîncearcă.")); }, 45000);
    channel.port1.onmessage = event => {
      clearTimeout(timer); channel.port1.close();
      if (event.data?.ok) resolve(); else reject(new Error(event.data?.error || "Pregătirea offline nu a reușit."));
    };
    worker.postMessage({ type, ...data }, [channel.port2]);
  });
}
export async function prepareOffline() {
  const assets = performance.getEntriesByType("resource").map(item => item.name)
    .filter(value => { const url = new URL(value); return url.origin === location.origin && url.pathname.startsWith("/_next/static/"); });
  await workerMessage("PREPARE", { assets });
  localStorage.setItem("reznex:offline-ready", "1");
  window.dispatchEvent(new Event("reznex:workshop-change"));
}
