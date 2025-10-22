import React, { useState } from "react";
import { View, Text, ActivityIndicator, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useVehicle } from "../hooks/useVehicle";
import { colors } from "../theme";
import { Card } from "../components/Card";
import { Segmented } from "../components/Segmented";
import VehicleHeaderMinimal from "../components/VehicleHeaderMinimal";

export default function AutoScreen() {

  const navigation = useNavigation();
  const route = useRoute();
  const { norm, loading, err } = useVehicle();
  const derivedVehicle = route?.params?.vehicle ?? norm?.raw ?? null;
const [unit, setUnit] = useState("Year");
  const nav = useNavigation();

  return (
    <SafeAreaView edges={["top","left","right"]} style={{ flex:1, backgroundColor: colors.bg }}>
      <ScrollView
        style={{ flex:1 }}
        contentContainerStyle={{ padding:16, paddingBottom: 28 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {derivedVehicle && (
  <VehicleHeaderMinimal
    make={derivedVehicle?.make}
    model={derivedVehicle?.model}
    vrm={derivedVehicle?.vrm}
    onPress={() => navigation.navigate("VehicleDetails", { vehicle: derivedVehicle })}
  />
)}
{derivedVehicle && (
  <VehicleHeaderMinimal
    make={derivedVehicle?.make}
    model={derivedVehicle?.model}
    vrm={derivedVehicle?.vrm}
    onPress={() => navigation.navigate("VehicleDetails", { vehicle: derivedVehicle })}
  />
)}
{/* Верхняя карточка: тап => полный экран */}
        <Card onPress={()=> nav.navigate("VehicleDetails", { vehicle: norm.raw, title: norm.title })}>
          <View style={{ flexDirection:"row", justifyContent:"space-between" }}>
            <View style={{ flex:1, paddingRight:12 }}>
              <Text style={{ fontSize:28, fontWeight:"800", marginBottom:10, color:colors.text }}>{norm.title}</Text>
              <Row label="Model" value={norm.model} />
              <Row label="Fuel"  value={norm.fuel} />
            </View>
            <View style={{ alignItems:"flex-end", flex:1 }}>
              <Row label="VRM"    value={norm.vrm} align="right" />
              <Row label="Engine" value={norm.engine} align="right" />
              <Row label="Power"  value={norm.power}  align="right" />
            </View>
          </View>
          <Text style={{ marginTop:10, color:"#6B7280" }}>Tap to view full details</Text>
        </Card>

        {/* Каждая карточка со своими «пилюлями» ниже заголовка */}
        <CostCard title="Amortisation"     unit={unit} onUnit={setUnit} source="Model/Valuation" />
        <CostCard title="Insurance"        unit={unit} onUnit={setUnit} source="User input" />
        <CostCard title="VED (Road Tax)"   unit={unit} onUnit={setUnit} source={norm.fuel ? `DVLA • ${norm.fuel.toLowerCase()}` : "DVLA"} />
        <CostCard title="MOT"              unit={unit} onUnit={setUnit} source="DVSA • next due: unknown" />
        <CostCard title="Fuel"             unit={unit} onUnit={setUnit} source={norm.fuel || "—"} />
        <CostCard title="Tyres"            unit={unit} onUnit={setUnit} source="Pattern/Size" />
        <CostCard title="Home Charging"    unit={unit} onUnit={setUnit} source="Energy tariff" />
        <CostCard title="Public Charging"  unit={unit} onUnit={setUnit} source="OCM/Tariff" />
        <CostCard title="Parking"          unit={unit} onUnit={setUnit} source="Permit/City" />
        <CostCard title="Tolls"            unit={unit} onUnit={setUnit} source="Dart/M6" />
        <CostCard title="London (CC/ULEZ)" unit={unit} onUnit={setUnit} source="TfL Rules" />
        <CostCard title="Total (est.)"     unit={unit} onUnit={setUnit} source="—" />

        {loading ? <ActivityIndicator style={{ marginTop:12 }}/> : null}
        {err ? <Text style={{ color:"red", marginTop:8 }}>Error: {err}</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, align="left" }) {
  return (
    <View style={{ flexDirection:"row", marginBottom:6, justifyContent:"space-between" }}>
      <Text style={{ color:"#6B7280" }}>{label}</Text>
      <Text style={{ fontWeight:"600", textAlign:align, maxWidth:180 }}>{value ?? "—"}</Text>
    </View>
  );
}

function CostCard({ title, unit, onUnit, source }) {
  return (
    <Card title={title} right={null} footer={source}>
      <Segmented value={unit} onChange={onUnit} />
      <Text style={{ fontSize:28, fontWeight:"800", color:"#0B0F17", marginTop:10 }}>—</Text>
    </Card>
  );
}
