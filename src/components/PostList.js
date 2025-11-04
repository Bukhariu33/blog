import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Comments from "./Comments";

export default function PostList({ posts }) {
  const [selectedPost, setSelectedPost] = useState(null);

  if (posts.length === 0)
    return <Text style={{ textAlign: "center" }}>No posts yet. Add one!</Text>;

  return (
    <View>
      {selectedPost ? (
        <Comments post={selectedPost} goBack={() => setSelectedPost(null)} />
      ) : (
        posts.map((post) => (
          <TouchableOpacity
            key={post.id}
            style={styles.card}
            onPress={() => setSelectedPost(post)}
          >
            <Text style={styles.title}>{post.title}</Text>
            <Text numberOfLines={2}>{post.content}</Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    backgroundColor: "#f1f1f1",
    borderRadius: 10,
    marginBottom: 10,
  },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
});
