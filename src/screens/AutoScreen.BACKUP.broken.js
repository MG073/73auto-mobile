import React, 
{(VehicleHeaderMinimal && derivedVehicle) ? (
  <VehicleHeaderMinimal
    make={derivedVehicle?.make}
    model={derivedVehicle?.model}
    vrm={derivedVehicle?.vrm}
    onPress={() => navigation.navigate("VehicleDetails", { vehicle: derivedVehicle })}
  />
) : null}
    model={derivedVehicle?.model}
    vrm={derivedVehicle?.vrm}
    onPress={() => navigation.navigate("VehicleDetails", { vehicle: derivedVehicle })}
  />
) : null}
  />
)}
  />
)}
  />
)}
  />
)}
  />
)}
{/* Верхняя карточка: тап => полный экран */}
        {/* removed top Vehicle details card */}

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