import { useCallback, useEffect, useState } from "react";
import { fetchVehicle } from "../api";

export function useVehicle(initialVRM = "MC08YSA") {
  const [vrm, setVrm] = useState(initialVRM);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = useCallback(async (nextVrm = vrm) => {
    setLoading(true); setErr(""); setData(null);
    try { setData(await fetchVehicle(nextVrm)); }
    catch (e) { setErr(String(e?.message || e)); }
    finally { setLoading(false); }
  }, [vrm]);

  useEffect(()=>{ load(vrm); }, []);

  const v = data || {};
  const engineLiters = v.engineCapacity ? (v.engineCapacity/1000).toFixed(1) : null;
  const norm = {
    title: v.title || v.make || "—",
    make: v.make || "—",
    model: v.model || "—",
    fuel: v.fuelType || "—",
    vrm: v.vrm || vrm,
    engine: engineLiters ? `${engineLiters} L (${v.engineCapacity} cc)` : (v.engineCapacity ? `${v.engineCapacity} cc` : "—"),
    power: v?.topBar?.power ?? "—",
    co2: v.co2Emissions ?? null,
    debug: v.__debug || {},
    raw: v,
  };

  return { vrm, setVrm, data, loading, err, load, norm };
}
