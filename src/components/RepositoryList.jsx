
import { FlatList, View, StyleSheet } from 'react-native';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';

// 1. Component responsible for displaying repositories
export const RepositoryListContainer = ({ repositories }) => {
  const repositoryNodes = repositories?.edges?.map(
    edge => edge.node
  ) ?? [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => <RepositoryItem item={item} />}
      keyExtractor={item => item.id}
    />
  );
};

// 2. Component responsible for fetching repositories
const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();

  if (loading) {
    return null;
  }

  if (error) {
    console.log('GraphQL error:', error.message);
    return null;
  }

  return <RepositoryListContainer repositories={repositories} />;
};

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

export default RepositoryList;
