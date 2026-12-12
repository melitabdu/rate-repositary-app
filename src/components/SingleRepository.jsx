
import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router-native';
import { FlatList, View, StyleSheet } from 'react-native';

import { GET_REPOSITORY } from '../graphql/queries';
import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';

const ItemSeparator = () => (
  <View style={styles.separator} />
);

const ListHeader = ({ repository }) => (
  <>
    <RepositoryItem
      item={repository}
      showGitHubButton={true}
    />
    <ItemSeparator />
  </>
);

const SingleRepository = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: {
      repositoryId: id,
    },
      fetchPolicy: 'cache-and-network',
  });

  if (loading && !data) {
    return null;
  }

  if (error) {
    console.log('GraphQL error:', error.message);
    return null;
  }

  const repository = data?.repository;

  if (!repository) {
    return null;
  }

  const reviews = repository.reviews.edges.map(
    edge => edge.node
  );

  return (
    <FlatList
      style={styles.container}
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem review={item} />
      )}
      keyExtractor={({ id }) => id}
      ListHeaderComponent={
        <ListHeader repository={repository} />
      }
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e1e4e8',
  },
  separator: {
    height: 10,
    backgroundColor: '#e1e4e8',
  },
});

export default SingleRepository;
