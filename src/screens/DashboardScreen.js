import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { BarChart, PieChart } from 'react-native-gifted-charts';
import LinearGradient from 'react-native-linear-gradient';
import { getAllPosts } from '../api/postService';
import { getCommentsByPost } from '../api/commentService';
import moment from 'moment';

const DashboardScreen = () => {
  const [analytics, setAnalytics] = useState({
    topAuthors: [],
    mostCommented: [],
    postsPerDay: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const posts = await getAllPosts();

      // ===== Posts per Day =====
      const postsPerDayMap = {};
      posts.forEach(post => {
        const day = moment(post.createdAt).format('ddd');
        postsPerDayMap[day] = (postsPerDayMap[day] || 0) + 1;
      });
      const postsPerDay = Object.keys(postsPerDayMap).map(day => ({
        day,
        value: postsPerDayMap[day],
      }));

      // ===== Top Authors =====
      const authorMap = {};
      posts.forEach(post => {
        const author = post.author || 'Unknown';
        authorMap[author] = (authorMap[author] || 0) + 1;
      });
      const topAuthors = Object.keys(authorMap)
        .map(name => ({ name, posts: authorMap[name] }))
        .sort((a, b) => b.posts - a.posts)
        .slice(0, 5);

      // ===== Most Commented Posts =====
      const mostCommented = await Promise.all(
        posts.map(async post => {
          const comments = await getCommentsByPost(post.id);
          return {
            title: post.title,
            comments: comments.length,
          };
        })
      );

      mostCommented.sort((a, b) => b.comments - a.comments);
      const topMostCommented = mostCommented.slice(0, 5);

      setAnalytics({ topAuthors, mostCommented: topMostCommented, postsPerDay });
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRandomColor = () => {
    const colors = ['#4B9EFF', '#FF9B42', '#FF5C8D', '#59C9A5', '#A75CFD'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  if (loading) {
    return (
      <LinearGradient
        colors={['#4B9EFF', '#FF9B42']}
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      >
        <Text style={{ color: '#fff', fontSize: 16 }}>Loading analytics...</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#4B9EFF', '#FF9B42']} style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.header}>📊 Analytics Dashboard</Text>

        {/* Posts per Day - Bar Chart */}
        <Text style={styles.subHeader}>Posts per Day</Text>
        <View style={styles.chartContainer}>
          {analytics.postsPerDay.length > 0 ? (
            <BarChart
              data={analytics.postsPerDay.map(item => ({
                label: item.day,
                value: item.value,
                frontColor: '#4B9EFF',
              }))}
              width={300}
              barWidth={30}
              spacing={20}
              yAxisTextStyle={{ color: '#333' }}
              xAxisLabelTextStyle={{ color: '#333' }}
              barBorderRadius={6}
              showGradient
              hideRules
              isAnimated
            />
          ) : (
            <Text style={styles.loadingText}>No posts this week</Text>
          )}
        </View>

        {/* Top Authors - Pie Chart */}
        <Text style={styles.subHeader}>Top Authors</Text>
        <View style={styles.chartContainer}>
          {analytics.topAuthors.length > 0 ? (
            <PieChart
              data={analytics.topAuthors.map(item => ({
                value: item.posts,
                text: item.name,
                color: getRandomColor(),
              }))}
              donut
              radius={100}
              innerRadius={60}
              showText
              textColor="black"
              textSize={12}
              focusOnPress
            />
          ) : (
            <Text style={styles.loadingText}>No authors found</Text>
          )}
        </View>

        {/* Most Commented Posts */}
        <Text style={styles.subHeader}>Most Commented Posts</Text>
        <View style={styles.listContainer}>
          {analytics.mostCommented.length > 0 ? (
            analytics.mostCommented.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.postTitle}>{item.title}</Text>
                <Text style={styles.commentCount}>{item.comments} comments</Text>
              </View>
            ))
          ) : (
            <Text style={styles.loadingText}>No comments yet</Text>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
  },
  chartContainer: {
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    paddingVertical: 20,
    marginBottom: 20,
  },
  listContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  commentCount: {
    fontSize: 14,
    color: '#666',
  },
  loadingText: {
    fontSize: 14,
    color: '#333',
  },
});

export default DashboardScreen;
