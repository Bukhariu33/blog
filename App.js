import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddPostScreen from "./src/screens/AddPostScreen";
import AllPostsScreen from "./src/screens/AllPostsScreen";
import DashboardScreen from "./src/screens/DashboardScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [posts, setPosts] = useState([]);

  const addPost = (post) => setPosts((prev) => [...prev, post]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AllPosts">
          {(props) => <AllPostsScreen {...props} posts={posts} />}
        </Stack.Screen>
        <Stack.Screen name="AddPost">
          {(props) => <AddPostScreen {...props} addPost={addPost} />}
        </Stack.Screen>
        <Stack.Screen name="Dashboard">
          {(props) => <DashboardScreen {...props} posts={posts} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
