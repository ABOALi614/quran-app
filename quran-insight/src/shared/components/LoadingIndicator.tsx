import React from "react";
import { ActivityIndicator, View } from "react-native";

export const LoadingIndicator = () => (
  <View style={{ padding: 24 }}>
    <ActivityIndicator color="#4a654f" />
  </View>
);
