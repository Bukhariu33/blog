import api from './api'


export const createComment = async (postId, content) => {
  try {
    const response = await api.post("/api/comments", { postId, content });
    return response.data;
  } catch (error) {
    console.error("Error creating comment:", error.response?.data || error.message);
    throw error;
  }
};

export const getCommentsByPost = async (postId) => {
  try {
    const response = await api.get(`/api/comments/${postId}`)
    return response.data; 
  } catch (error) {
    console.error("Error fetching comments:", error.response?.data || error.message);
    return [];
  }
};