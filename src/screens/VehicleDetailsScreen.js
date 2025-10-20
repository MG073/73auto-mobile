import React, { useMemo } from "react";
import { ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card } from "../components/Card";
import { colors } from "../theme";

export default function VehicleDetailsScreen({ route }) {
  const v = route?.params?.vehicle || {};
  const kv = (k, d="—") => (v[k] ?? d);

  const basic = useMemo(()=>[
    ["VRM", kv("vrm")],
    ["Make", kv("make")],
    ["Model", kv("model")],
    ["Colour", kv("colour")],
    ["Fuel", kv("fuelType")],
    ["Engine", v.engineCapacity ? `${(v.engineCapacity/1000).toFixed(1)} L (${v.engineCapacity} cc)` : "—"],
    ["CO₂", v.co2Emissions != null ? `${v.co2Emissions} g/km` : "—"],
    ["First reg.", kv("firstRegistrationDate")],
    ["MOT status", kv("motStatus")],
    ["Tax status", kv("taxStatus")],
  ], [v]);

  const tests = Array.isArray(v.tests) ? v.tests : [];

  return (
    <SafeAreaView edges={["top","left","right"]} style={{ flex:1, backgroundColor: colors.bg }}>
      <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16, paddingBottom:28 }} contentInsetAdjustmentBehavior="automatic">
        <Card title="Basic specs">
          {basic.map(([k,val])=>(
            <Row key={k} label={k} value={String(val)} />
          ))}
        </Card>

        <Card title={`MOT history (${tests.length})`} footer="DVSA / trade">
          {tests.length === 0 ? (
            <Text style={{ color:"#6B7280" }}>No test records.</Text>
          ) : tests.slice(0,50).map((t, i)=>(
            <View key={i} style={{ paddingVertical:10, borderTopWidth: i?1:0, borderTopColor:"#eef2f7" }}>
              <Text style={{ fontWeight:"700" }}>
                {t.testResult || "Result"} • {t.completedDate || t.date || ""}
              </Text>
              <Text>Odometer: {t.odometerValue ? `${t.odometerValue} ${t.odometerUnit||""}` : "—"}</Text>
              {t.defects && t.defects.length ? (
                <Text numberOfLines={2} style={{ color:"#6B7280" }}>
                  Defects: {t.defects.map(d=>d.text).join("; ")}
                </Text>
              ) : null}
            </View>
          ))}
        </Card>

        <Card title="Raw JSON">
          <Text selectable>{JSON.stringify(v, null, 2)}</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }) {
  return (
    <View style={{ flexDirection:"row", justifyContent:"space-between", paddingVertical:6 }}>
      <Text style={{ color:"#6B7280" }}>{label}</Text>
      <Text style={{ fontWeight:"600", maxWidth:"60%", textAlign:"right" }}>{value}</Text>
    </View>
  );
}
