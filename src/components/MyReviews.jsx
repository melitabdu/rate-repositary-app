
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';

import { ME } from '../graphql/queries';
import ReviewItem from './ReviewItem';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  separator: {
    height: 10,
    backgroundColor: '#e1e4e8',
  },
  repositoryName: {
    backgroundColor: 'white',
    padding: 15,
    fontWeight: 'bold',
  },
  empty: {
    padding: 20,
    textAlign: 'center',
  },
});

const MyReviews = () => {
  const { data, loading, error } = useQuery(ME, {
    variables: {
      includeReviews: true,
    },
    fetchPolicy: 'network-only',
  });

  const navigate = useNavigate();

  if (loading && !data) {
    return <Text>Loading your reviews...</Text>;
  }

  if (error) {
    console.log('My reviews error:', error);
    return <Text>Unable to load your reviews.</Text>;
  }

  console.log('Logged-in user:', data?.me?.username);
  console.log('User data:', data?.me);
  console.log('Reviews data:', data?.me?.reviews);

  const reviews =
    data?.me?.reviews?.edges?.map(edge => edge.node) ?? [];

  console.log('My review count:', reviews.length);
  console.log('My reviews:', reviews);

  return (
    <View style={styles.container}>
      <FlatList
        data={reviews}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            You haven't written any reviews yet.
          </Text>
        }
        renderItem={({ item }) => (
          <View>
            <Pressable
              onPress={() =>
                navigate(`/repositories/${item.repository.id}`)
              }
            >
              <Text style={styles.repositoryName}>
                {item.repository.fullName}
              </Text>
            </Pressable>

            <ReviewItem review={item} />
          </View>
        )}
      />
    </View>
  );
};

export default MyReviews;
