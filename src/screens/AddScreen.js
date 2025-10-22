import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../theme";
import { useVehicle } from "../hooks/useVehicle";
import { fetchVehicle } from "../api";
import { Card } from "../components/Card";
import { useNavigation } from "@react-navigation/native";
export default function AddScreen() {

  const navigation = useNavigation();
const { norm } = useVehicle();
const { setLastVehicle: _setLastVehicle, setVehicle: _setVehicle } = (function(){ try { return useVehicle(); } catch(e){ return {}; }})();
const [vrm, setVrm] = useState("YK23UWD");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  async function decode() {
    setLoading(true); setErr(""); setResult(null);
      navigation.navigate("Auto", { vehicle: null });
      navigation.navigate("Auto", { vehicle: null });
      try { navigation.navigate("Auto", { vehicle: null }); } catch(e) { console.log("[Add->Auto] navigate error", e); }
      try { navigation.navigate("Auto", { vehicle: null }); } catch(e) { console.log("[Add->Auto] navigate error", e); }
      try { navigation.navigate("Auto", { vehicle: null }); } catch(e) { console.log("[Add->Auto] navigate error", e); }
      try { navigation.navigate("Auto", { vehicle: null }); } catch(e) { console.log("[Add->Auto] navigate error", e); }
    try { setResult(await fetchVehicle(vrm)); }
    catch (e) { setErr(String(e?.message || e)); }
    finally { setLoading(false); }
  }

  React.useEffect(() => {
  const v = norm && norm.raw;
  if (v && v.vrm) {
    try { navigation.navigate("Auto", { vehicle: v }); } catch(e) { console.log("[Add->Auto] navigate error", e); }
  }
}, [norm?.raw?.vrm]);

return (
    <SafeAreaView edges={["top","left","right"]} style={{ flex:1, backgroundColor: colors.bg }}>
      <ScrollView
        style={{ flex:1 }}
        contentContainerStyle={{ padding:16, paddingBottom:28 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <Card title="Enter Plate">
          <View style={{ flexDirection:"row", gap:10, alignItems:"center" }}>
            <TextInput value={vrm} onChangeText={setVrm} autoCapitalize="characters"
              placeholder="Plate (e.g., MC08YSA)"
              style={{ flex:1, borderWidth:1, borderColor:"#e5e7eb", borderRadius:12, paddingHorizontal:12, height:44 }} />
          </View>
          <View style={{ height:10 }} />
          <Button title="Decode" onPress={decode} />
          {loading ? <ActivityIndicator style={{ marginTop:12 }}/> : null}
          {err ? <Text style={{ color:"red", marginTop:8 }}>{err}</Text> : null}
          
        </Card>

        <Card title="Manual Select">
          <Text>Pick Make → Model → Year → Trim</Text>
          <View style={{ height:8 }} />
          <Button title="Open Picker" onPress={()=>{}} />
        </Card>

        <Card title="Scan with Camera">
          <Text>Open camera and take a photo; OCR номера добавим позже.</Text>
          <View style={{ height:8 }} />
          <Button title="Open Camera" onPress={()=>{}} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
