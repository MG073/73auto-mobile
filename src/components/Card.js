import React from "react";
import { View, Text, Pressable } from "react-native";
import { colors, shadow, radius } from "../theme";
export function Card({ title, right, children, footer, onPress }) {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={{ backgroundColor:colors.card, borderRadius:radius, padding:16, marginBottom:14, ...shadow }}
    >
      {(title || right) && (
        <View style={{ marginBottom:8 }}>
          {title ? <Text style={{ fontSize:22, fontWeight:"700", color:colors.text }}>{title}</Text> : null}
          {right ? <View style={{ marginTop:8 }}>{right}</View> : null}
        </View>
      )}
      {children}
      {footer ? <Text style={{ marginTop:10, color:colors.textDim }}>Source: {footer}</Text> : null}
    </Wrapper>
  );
}
