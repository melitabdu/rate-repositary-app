
import { View, ScrollView, StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import { useQuery } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';

import AppBarTab from './AppBarTab';
import Text from './Text';

import { ME } from '../graphql/queries';
import useSignOut from '../hooks/useSignOut';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#24292e',
  },

  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    paddingVertical: 15,
    paddingHorizontal: 25,
  },

  tabs: {
    flexDirection: 'row',
  },
});

const AppBar = () => {
  const { data, loading } = useQuery(ME);
  const signOut = useSignOut();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/signin');
    } catch (error) {
      console.log('SIGN OUT ERROR:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Repositories
      </Text>

      <ScrollView
        horizontal={true}
        contentContainerStyle={styles.tabs}
      >
        <AppBarTab
          title="Repositories"
          to="/"
        />

        {data?.me ? (
          <>
            <AppBarTab
              title="Create a review"
              to="/review"
            />

            <AppBarTab
              title="My reviews"
              to="/my-reviews"
            />

            <AppBarTab
              title="Sign out"
              onPress={handleSignOut}
            />
          </>
        ) : (
          !loading && (
            <>
              <AppBarTab
                title="Sign in"
                to="/signin"
              />

              <AppBarTab
                title="Sign up"
                to="/signup"
              />
            </>
          )
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
