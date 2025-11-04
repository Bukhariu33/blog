import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{post.title}</Text>
      {post.commentsCount !== undefined && (
        <Text style={styles.meta}>{post.commentsCount} comments</Text>
      )}
      <Text numberOfLines={2}>{post.content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: { fontWeight: "bold", fontSize: 16 },
  meta: { fontSize: 12, color: "#555", marginVertical: 5 },
});
