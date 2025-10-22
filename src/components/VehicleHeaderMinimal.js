import React from "react";
import { Pressable, View, Text } from "react-native";

export default function VehicleHeaderMinimal({ make, model, vrm, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
        marginBottom: 12
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" }}>
        <View style={{ flexShrink: 1, paddingRight: 12 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", color: "#0B0F17" }} numberOfLines={1}>
            {(make || "—") + " " + (model || "")}
          </Text>
          <Text style={{ marginTop: 4, fontSize: 15, fontWeight: "700", letterSpacing: 1, color: "#2E3138" }}>
            {vrm || "—"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
