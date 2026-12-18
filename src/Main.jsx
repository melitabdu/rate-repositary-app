
import { View, StyleSheet } from 'react-native';
import { Routes, Route, Navigate } from 'react-router-native';

import RepositoryList from './components/RepositoryList';
import SignIn from './components/SignIn';
import SingleRepository from './components/SingleRepository';
import AppBar from './components/AppBar';
import CreateReview from './components/CreateReview';
import SignUp from './components/SignUp';
import MyReviews from './components/MyReviews';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e4e8',
  },
  content: {
    flex: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar />

      <View style={styles.content}>
        <Routes>
          <Route
            path="/"
            element={<RepositoryList />}
          />

          <Route
            path="/signin"
            element={<SignIn />}
          />

          <Route
            path="/signup"
            element={<SignUp />}
          />

          <Route
            path="/repositories/:id"
            element={<SingleRepository />}
          />

          <Route
            path="/review"
            element={<CreateReview />}
          />

          <Route
            path="/my-reviews"
            element={<MyReviews />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </View>
    </View>
  );
};

export default Main;
