import { FlatList, View, StyleSheet } from 'react-native';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';

const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();

  if (loading) {
    return null;
  }

  if (error) {
    console.log('GraphQL error:', error.message);
    return null;
  }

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

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

export default RepositoryList;