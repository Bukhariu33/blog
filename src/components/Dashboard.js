import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Dashboard({ posts }) {
  const totalPosts = posts.length;
  const totalComments = posts.reduce((sum, p) => sum + p.comments.length, 0);
  const avgComments = totalPosts ? (totalComments / totalPosts).toFixed(1) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Analytics Dashboard</Text>
      <Text style={styles.metric}>Total Posts: {totalPosts}</Text>
      <Text style={styles.metric}>Total Comments: {totalComments}</Text>
      <Text style={styles.metric}>Avg Comments per Post: {avgComments}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9f9f9",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  metric: { fontSize: 16, marginVertical: 5 },
});
