import api from './api';

// Get all posts ======================
export const getAllPosts = async () => {
  try {
    const response = await api.get('/api/posts');
    return response.data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
};

// create a new one ==================
export const createPost = async (postData) => {
  try {
    const response = await api.post('/api/posts', postData);
    return response.data; 
  } catch (error) {
    console.error('Error creating post:', error);
    throw error; 
  }
};