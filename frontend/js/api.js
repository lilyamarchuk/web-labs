const API_BASE = window.location.port === "3000"
  ? "/api/printers"
  : "http://localhost:3000/api/printers";

async function apiGetAll(params) {
  let url = API_BASE;
  if (params && (params.q || params.sort)) {
    const qs = new URLSearchParams();
    if (params.q) qs.set("q", params.q);
    if (params.sort) qs.set("sort", params.sort);
    url = API_BASE + "?" + qs.toString();
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to load printers");
  return res.json();
}

async function apiGetOne(id) {
  const res = await fetch(API_BASE + "/" + id);
  if (!res.ok) throw new Error("Printer not found");
  return res.json();
}

async function apiCreate(data) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(function () { return {}; });
  if (!res.ok) throw new Error(body.error || "Create failed");
  return body;
}

async function apiUpdate(id, data) {
  const res = await fetch(API_BASE + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(function () { return {}; });
  if (!res.ok) throw new Error(body.error || "Update failed");
  return body;
}

async function apiDelete(id) {
  const res = await fetch(API_BASE + "/" + id, { method: "DELETE" });
  const body = await res.json().catch(function () { return {}; });
  if (!res.ok) throw new Error(body.error || "Delete failed");
  return body;
}
