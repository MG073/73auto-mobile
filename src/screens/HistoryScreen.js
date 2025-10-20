import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Modal, Pressable, TextInput, Button, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme";
import { Card } from "../components/Card";
import { loadHistory, addHistoryItem, removeHistoryItem, clearHistory } from "../storage";

const TYPES = ["Fuel","Insurance","MOT","VED","Tyres","Parking","Tolls","London (CC/ULEZ)","Service","Other"];

export default function HistoryScreen(){
  const [items,setItems] = useState([]);
  const [open,setOpen] = useState(false);
  const [type,setType] = useState("Fuel");
  const [amount,setAmount] = useState("");
  const [currency,setCurrency] = useState("GBP");
  const [note,setNote] = useState("");

  async function refresh(){ setItems(await loadHistory()); }
  useEffect(()=>{ refresh(); },[]);

  async function onAdd(){
    const value = Number(amount);
    if (Number.isNaN(value) || value <= 0) { Alert.alert("Введите сумму > 0"); return; }
    await addHistoryItem({ type, value, currency, note, date: new Date().toISOString() });
    setAmount(""); setNote(""); setOpen(false); refresh();
  }
  async function onDelete(id){ await removeHistoryItem(id); refresh(); }

  return (
    <SafeAreaView edges={["top","left","right"]} style={{ flex:1, backgroundColor: colors.bg }}>
      <ScrollView
        style={{ flex:1 }}
        contentContainerStyle={{ padding:16, paddingBottom: 90 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {items.length === 0 ? (
          <Card title="History"><Text style={{ color:"#6B7280" }}>Пока пусто — добавь первое событие кнопкой ниже.</Text></Card>
        ) : items.map(it => (
          <Card key={it.id} title={it.type} right={<Text style={{ opacity:0.6 }}>{fmtDate(it.date)}</Text>} footer={it.note || undefined}>
            <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"center" }}>
              <Text style={{ fontSize:28, fontWeight:"800" }}>{fmtMoney(it.value, it.currency)}</Text>
              <Pressable onPress={()=>onDelete(it.id)} style={{ padding:8 }}>
                <Text style={{ color:"#EF4444", fontWeight:"700" }}>Delete</Text>
              </Pressable>
            </View>
          </Card>
        ))}
        {items.length ? (
          <Pressable onPress={async()=>{ await clearHistory(); refresh(); }} style={{ alignSelf:"center", padding:8 }}>
            <Text style={{ color:"#6B7280" }}>Clear all</Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Floating Add */}
      <Pressable onPress={()=>setOpen(true)} style={{
        position:"absolute", right:20, bottom:30, backgroundColor:"#111827", paddingHorizontal:18, height:48,
        borderRadius:999, alignItems:"center", justifyContent:"center"
      }}>
        <Text style={{ color:"#fff", fontWeight:"800" }}>＋ Add</Text>
      </Pressable>

      <Modal visible={open} animationType="slide" transparent onRequestClose={()=>setOpen(false)}>
        <View style={{ flex:1, backgroundColor:"#00000055", justifyContent:"flex-end" }}>
          <View style={{ backgroundColor:"#fff", padding:16, borderTopLeftRadius:16, borderTopRightRadius:16 }}>
            <Text style={{ fontSize:18, fontWeight:"700", marginBottom:12 }}>New entry</Text>

            <Row label="Type">
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap:8 }}>
                {TYPES.map(t=>(
                  <Pressable key={t} onPress={()=>setType(t)} style={{
                    paddingHorizontal:12, height:34, borderRadius:999, justifyContent:"center",
                    backgroundColor: type===t ? "#111827" : "#E5E7EB"
                  }}>
                    <Text style={{ color: type===t ? "#fff" : "#111827", fontWeight:"600" }}>{t}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </Row>

            <Row label="Amount">
              <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0.00" style={input} />
              <View style={{ width:8 }}/>
              <TextInput value={currency} onChangeText={setCurrency} autoCapitalize="characters" style={[input,{ width:90, textAlign:"center" }]} />
            </Row>

            <Row label="Note">
              <TextInput value={note} onChangeText={setNote} placeholder="Optional…" style={[input,{ flex:1 }]} />
            </Row>

            <View style={{ flexDirection:"row", justifyContent:"flex-end", gap:12, marginTop:12 }}>
              <Button title="Cancel" color="#6B7280" onPress={()=>setOpen(false)} />
              <Button title="Save" onPress={onAdd} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function Row({ label, children }) {
  return (<View style={{ marginBottom:12 }}><Text style={{ marginBottom:6, fontWeight:"600" }}>{label}</Text><View style={{ flexDirection:"row", alignItems:"center" }}>{children}</View></View>);
}
const input = { borderWidth:1, borderColor:"#e5e7eb", borderRadius:12, paddingHorizontal:12, height:44, backgroundColor:"#fff" };
function fmtMoney(v, cur="GBP"){ return new Intl.NumberFormat(undefined,{ style:"currency", currency:cur }).format(v); }
function fmtDate(iso){ try{ return new Date(iso).toLocaleDateString(); }catch{ return ""; } }
