import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";

export default function Comments({ post, goBack }) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const addComment = () => {
    if (!comment) return;
    const newComment = { id: Date.now().toString(), text: comment };
    setComments([...comments, newComment]);
    setComment("");
  };

  return (
    <View>
      <TouchableOpacity onPress={goBack}>
        <Text style={{ color: "#007bff", marginBottom: 10 }}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{post.title}</Text>
      <Text style={{ marginBottom: 10 }}>{post.content}</Text>

      <Text style={styles.subtitle}>Comments:</Text>
      {comments.map((c) => (
        <Text key={c.id} style={styles.comment}>• {c.text}</Text>
      ))}

      <TextInput
        placeholder="Add a comment..."
        value={comment}
        onChangeText={setComment}
        style={styles.input}
      />
      <Button title="Post Comment" onPress={addComment} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: "bold" },
  subtitle: { marginTop: 10, fontWeight: "600" },
  comment: { marginVertical: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginTop: 10,
    marginBottom: 10,
  },
});
