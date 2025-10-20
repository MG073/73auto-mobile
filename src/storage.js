import AsyncStorage from "@react-native-async-storage/async-storage";

const K = { profile: "73auto/profile/v1", history: "73auto/history/v1" };

export async function loadProfile() {
  try { return JSON.parse((await AsyncStorage.getItem(K.profile)) || "{}"); }
  catch { return {}; }
}
export async function saveProfile(p) { return AsyncStorage.setItem(K.profile, JSON.stringify(p)); }

export async function loadHistory() {
  try { return JSON.parse((await AsyncStorage.getItem(K.history)) || "[]"); }
  catch { return []; }
}
export async function saveHistory(arr) { return AsyncStorage.setItem(K.history, JSON.stringify(arr)); }
export async function addHistoryItem(item) {
  const cur = await loadHistory();
  cur.unshift({ id: `${Date.now()}_${Math.random().toString(36).slice(2)}`, ...item });
  await saveHistory(cur);
  return cur;
}
export async function removeHistoryItem(id) {
  const cur = await loadHistory();
  const next = cur.filter(x => x.id !== id);
  await saveHistory(next);
  return next;
}
export async function clearHistory() { await saveHistory([]); }
