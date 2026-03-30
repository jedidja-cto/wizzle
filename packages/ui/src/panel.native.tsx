import React from "react";
import { Text, View } from "react-native";

type PanelProps = {
  title: string;
  children: React.ReactNode;
};

export function Panel({ title, children }: PanelProps) {
  return (
    <View
      style={{
        padding: 20,
        borderRadius: 20,
        backgroundColor: "#fffdf8",
        borderWidth: 1,
        borderColor: "#d9d3c3",
        gap: 12
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "700", color: "#15231d" }}>{title}</Text>
      <View style={{ gap: 8 }}>{children}</View>
    </View>
  );
}

