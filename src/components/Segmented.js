import React from "react";
import { View, Text, Pressable } from "react-native";
import { colors } from "../theme";
export function Segmented({ value, onChange, items=["Year","Month","per km"] }) {
  return (
    <View style={{ flexDirection:"row", flexWrap:"wrap", gap:6 }}>
      {items.map(label=>{
        const active = value===label;
        return (
          <Pressable key={label} onPress={()=>onChange?.(label)} style={{
            paddingHorizontal:10, height:28, borderRadius:999, alignItems:"center", justifyContent:"center",
            backgroundColor: active ? colors.pillActiveBg : colors.pillBg
          }}>
            <Text style={{ fontSize:12, fontWeight:"600", color: active ? colors.pillActiveText : colors.text }}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
