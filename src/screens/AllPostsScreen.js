import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  ScrollView,
} from "react-native";
import PostCard from "../components/PostCard";
import { getAllPosts} from "../api/postService";
import { getCommentsByPost, createComment } from '../api/commentService'

export default function AllPostsScreen({ navigation }) {
  // ===== State Hooks =====
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedPost, setSelectedPost] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState({}); // { postId: [comments] }
  const [loadingComments, setLoadingComments] = useState(false);

  // ===== Fetch Posts =====
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getAllPosts();
        if (Array.isArray(data)) setPosts(data);
        else if (data && Array.isArray(data.posts)) setPosts(data.posts);
        else setPosts([]);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load posts.");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // ===== Filter Posts =====
  const filteredPosts = posts.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase())
  );

  // ===== Handle Post Tap & Fetch Comments =====
  const handlePostPress = async (post) => {
    setSelectedPost(post);
    setModalVisible(true);
    setLoadingComments(true);

    try {
      const comments = await getCommentsByPost(post.id);
      setCommentsList((prev) => ({ ...prev, [post.id]: comments }));
    } catch (err) {
      console.error("Error fetching comments:", err);
      setCommentsList((prev) => ({ ...prev, [post.id]: [] }));
    } finally {
      setLoadingComments(false);
    }
  };

  // ===== Add Comment =====
  const handleAddComment = async () => {
    if (!comment.trim()) return;
    try {
      const newComment = await createComment(selectedPost.id, comment.trim());
      setCommentsList((prev) => {
        const prevComments = prev[selectedPost.id] || [];
        return {
          ...prev,
          [selectedPost.id]: [...prevComments, newComment],
        };
      });
      setComment("");
    } catch (error) {
      alert("Failed to add comment. Try again.");
    }
  };

  // ===== Loading / Error States =====
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading posts...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>{error}</Text>
        <Text>No posts found.</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("AddPost")}
          style={[styles.addButton, { marginTop: 20 }]}
        >
          <Text style={styles.addText}>➕ Add Post</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <TextInput
        placeholder="Search posts..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* Posts List */}
      <FlatList
        data={filteredPosts}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePostPress(item)}>
            <PostCard
              post={{
                ...item,
                commentsCount: (commentsList[item.id] || []).length,
              }}
            />
          </TouchableOpacity>
        )}
      />

      {/* Add Post & Dashboard Buttons */}
      <TouchableOpacity
        onPress={() => navigation.navigate("AddPost")}
        style={styles.addButton}
      >
        <Text style={styles.addText}>➕ Add Post</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Dashboard")}
        style={styles.dashboardButton}
      >
        <Text style={styles.addText}>📊 Dashboard</Text>
      </TouchableOpacity>

      {/* Modal for Post Details & Comments */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Text style={styles.modalTitle}>{selectedPost?.title}</Text>
              <Text style={styles.modalBody}>{selectedPost?.content}</Text>

              <Text style={styles.commentTitle}>Comments</Text>
              {loadingComments ? (
                <ActivityIndicator size="small" color="#007bff" />
              ) : (
                (commentsList[selectedPost?.id] || []).map((c, i) => (
                  <Text key={i} style={styles.commentItem}>
                    - {c.content}
                  </Text>
                ))
              )}

              <TextInput
                placeholder="Write your comment..."
                value={comment}
                onChangeText={setComment}
                style={styles.commentInput}
              />
              <TouchableOpacity
                onPress={handleAddComment}
                style={styles.submitCommentButton}
              >
                <Text style={styles.addText}>Submit Comment</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={[styles.submitCommentButton, { backgroundColor: "#dc3545" }]}
              >
                <Text style={styles.addText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ===== Styles =====
const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#007bff",
    padding: 10,
    marginTop: 15,
    borderRadius: 8,
  },
  dashboardButton: {
    backgroundColor: "#28a745",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
  },
  addText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    maxHeight: "80%",
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  modalBody: { fontSize: 16, marginBottom: 20 },
  commentTitle: { fontWeight: "bold", marginBottom: 10 },
  commentItem: { fontSize: 14, marginBottom: 5 },
  commentInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  submitCommentButton: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
