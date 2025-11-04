import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function AddPost({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = () => {
    if (!title || !content) return Alert.alert("Error", "Please fill all fields");
    onAdd({ id: Date.now().toString(), title, content, comments: [] });
    setTitle("");
    setContent("");
    Alert.alert("Success", "Post added!");
  };

  return (
    <View>
      <TextInput
        placeholder="Post Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Post Content"
        value={content}
        onChangeText={setContent}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <Button title="Add Post" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
