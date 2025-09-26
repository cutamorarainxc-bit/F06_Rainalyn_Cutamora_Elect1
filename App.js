// App.js
import React from "react";
<<<<<<< HEAD
import { SafeAreaView } from "react-native";
// import CounterApp from "./CounterApp";  // (optional, keep if you want both)
=======
import { SafeAreaView, ScrollView } from "react-native";
import CounterApp from "./CounterApp";
>>>>>>> 0c040b8 (Counter App)
import ColorChangerApp from "./ColorChangerApp";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
<<<<<<< HEAD
      <ColorChangerApp />
=======
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Counter App Section */}
        <CounterApp />

        {/* Divider space */}
        <SafeAreaView style={{ height: 30 }} />

        {/* Color Changer App Section */}
        <ColorChangerApp />
      </ScrollView>
>>>>>>> 0c040b8 (Counter App)
    </SafeAreaView>
  );
}