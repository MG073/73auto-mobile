export const API_BASE = "http://209.250.229.33:3001";
export async function fetchVehicle(vrm) {
  const url = `${API_BASE}/api/vehicle?vrm=${encodeURIComponent(vrm)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
