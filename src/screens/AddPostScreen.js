import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { createPost } from "../api/postService"; 

export default function AddPostScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState(""); 
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !content || !author) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    // Include author when creating the post
    const newPost = { title, content, author };

    try {
      setLoading(true);
      const createdPost = await createPost(newPost); 
      console.log("Post created:", createdPost);

      Alert.alert("Success", "Post added!");
      navigation.navigate("AllPosts"); 
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to create post. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Content"
        value={content}
        onChangeText={setContent}
        multiline
        style={[styles.input, { height: 120 }]}
      />
      <TextInput
        placeholder="Author"
        value={author}
        onChangeText={setAuthor}
        style={styles.input}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Button title="Submit Post" onPress={handleSubmit} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
});
