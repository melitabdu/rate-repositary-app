
import {
  FlatList,
  View,
  StyleSheet,
  Pressable,
} from 'react-native';

import { useNavigate } from 'react-router-native';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';

// Component responsible for displaying repositories
export const RepositoryListContainer = ({
  repositories,
  onRepositoryPress = () => {},
}) => {
  const repositoryNodes = repositories?.edges?.map(
    edge => edge.node
  ) ?? [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <Pressable onPress={() => onRepositoryPress(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={item => item.id}
    />
  );
};

// Component responsible for fetching repositories
const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();
  const navigate = useNavigate();

  if (loading) {
    return null;
  }

  if (error) {
    console.log('GraphQL error:', error.message);
    return null;
  }

  return (
    <RepositoryListContainer
      repositories={repositories}
      onRepositoryPress={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

export default RepositoryList;
