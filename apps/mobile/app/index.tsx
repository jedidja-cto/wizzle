import { Text, View } from "react-native";
import Constants from "expo-constants";
import { appConfig } from "@wizzle/config";
import { getAiRuntimeConfig } from "@wizzle/ai";
import { Panel } from "@wizzle/ui";

export default function HomeScreen() {
  const ai = getAiRuntimeConfig();

  return (
    <View
      style={{
        flex: 1,
        paddingTop: Constants.statusBarHeight + 24,
        paddingHorizontal: 20,
        paddingBottom: 24,
        backgroundColor: "#f7f4ec",
        gap: 16
      }}
    >
      <Text style={{ fontSize: 36, fontWeight: "700", color: "#15231d" }}>
        {appConfig.name}
      </Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: "#405148" }}>
        Mobile-first scaffold for Namibian NSSCO learners, ready for the future Mastery Lab
        engine and shared platform packages.
      </Text>
      <Panel title="App foundation">
        <Text>Expo Router, TypeScript, and shared workspace packages are wired up.</Text>
      </Panel>
      <Panel title="AI config">
        <Text>
          Provider: {ai.provider}{"\n"}Model: {ai.model}
        </Text>
      </Panel>
    </View>
  );
}

