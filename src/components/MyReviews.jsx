
import { FlatList, View, StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client/react';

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
  empty: {
    padding: 20,
    textAlign: 'center',
  },
});

const MyReviews = () => {
  const { data, loading, error, refetch } = useQuery(ME, {
    variables: {
      includeReviews: true,
    },
    fetchPolicy: 'network-only',
  });

  if (loading && !data) {
    return <Text>Loading your reviews...</Text>;
  }

  if (error) {
    console.log('My reviews error:', error);
    return <Text>Unable to load your reviews.</Text>;
  }

  const reviews =
    data?.me?.reviews?.edges?.map(edge => edge.node) ?? [];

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
          <ReviewItem
            review={item}
            refetch={refetch}
          />
        )}
      />
    </View>
  );
};

export default MyReviews;
