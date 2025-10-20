import React, { useEffect, useState } from "react";
import { ScrollView, View, Text, TextInput, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import { colors } from "../theme";
import { Card } from "../components/Card";
import { loadProfile, saveProfile } from "../storage";

export default function ProfileScreen(){
  const [p,setP] = useState({
    name:"", email:"", country:"United Kingdom", currency:"GBP",
    annualMileage: 10000, cityShare: 0.6,
    postcode:"", residentPermit:false, ccDays:0, ulezDays:0,
    publicChargingShare: 0.2,
  });

  useEffect(()=>{ (async()=>{ const loaded = await loadProfile(); setP(prev=>({ ...prev, ...loaded })); })(); },[]);
  useEffect(()=>{ saveProfile(p); },[p]);

  const cityPct = Math.round(p.cityShare*100);
  const hwPct = 100 - cityPct;

  return (
    <SafeAreaView edges={["top","left","right"]} style={{ flex:1, backgroundColor: colors.bg }}>
      <ScrollView
        style={{ flex:1 }}
        contentContainerStyle={{ padding:16, paddingBottom:28 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <Card title="Account">
          <TextInput placeholder="Name" value={p.name} onChangeText={v=>setP({...p,name:v})} style={input} />
          <View style={{ height: 8 }} />
          <TextInput placeholder="Email" value={p.email} onChangeText={v=>setP({...p,email:v})} keyboardType="email-address" style={input} />
          <View style={{ height: 8 }} />
          <View style={{ flexDirection:"row", gap: 8 }}>
            <TextInput placeholder="Country" value={p.country} onChangeText={v=>setP({...p,country:v})} style={[input,{ flex:1 }]} />
            <TextInput placeholder="GBP" value={p.currency} onChangeText={v=>setP({...p,currency:v.toUpperCase().slice(0,3)})} style={[input,{ width:90, textAlign:"center" }]} />
          </View>
        </Card>

        <Card title="Driving Profile">
          <Text style={dim}>Annual mileage: {p.annualMileage.toLocaleString()} km</Text>
          <Slider minimumValue={1000} maximumValue={50000} step={500}
            value={p.annualMileage} onValueChange={v=>setP({...p, annualMileage: Math.round(v)})} />
          <View style={{ height: 6 }} />
          <Text style={dim}>City / Highway: {cityPct}% / {hwPct}%</Text>
          <Slider minimumValue={0} maximumValue={1} step={0.05}
            value={p.cityShare} onValueChange={v=>setP({...p, cityShare: v})} />
        </Card>

        <Card title="Location & London">
          <TextInput placeholder="Postcode" value={p.postcode} onChangeText={v=>setP({...p,postcode:v})} style={input} />
          <View style={{ height:10 }} />
          <Row label="Resident parking permit">
            <Switch value={p.residentPermit} onValueChange={v=>setP({...p,residentPermit:v})}/>
          </Row>
          <Row label={`CC days per month: ${p.ccDays}`}>
            <Slider minimumValue={0} maximumValue={31} step={1} value={p.ccDays} onValueChange={v=>setP({...p,ccDays:Math.round(v)})}/>
          </Row>
          <Row label={`ULEZ days per month: ${p.ulezDays}`}>
            <Slider minimumValue={0} maximumValue={31} step={1} value={p.ulezDays} onValueChange={v=>setP({...p,ulezDays:Math.round(v)})}/>
          </Row>
        </Card>

        <Card title="Fuel & Energy">
          <Row label={`Public charging share: ${Math.round(p.publicChargingShare*100)}%`}>
            <Slider minimumValue={0} maximumValue={1} step={0.05}
              value={p.publicChargingShare} onValueChange={v=>setP({...p, publicChargingShare:v})}/>
          </Row>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, children }) {
  return (
    <View style={{ marginBottom:10 }}>
      <Text style={{ marginBottom:6, fontWeight:"600" }}>{label}</Text>
      {children}
    </View>
  );
}
const input = { borderWidth:1, borderColor:"#e5e7eb", borderRadius:12, paddingHorizontal:12, height:44, backgroundColor:"#fff" };
const dim = { color:"#6B7280", marginBottom:6, fontWeight:"500" };
