
import {
  FlatList,
  View,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useState } from 'react';
import { Picker } from '@react-native-picker/picker';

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
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  separator: {
    height: 10,
  },
});

const RepositoryList = () => {
  const [selectedSort, setSelectedSort] = useState('latest');

  const sortingOptions = {
    latest: {
      orderBy: 'CREATED_AT',
      orderDirection: 'DESC',
    },
    highest: {
      orderBy: 'RATING_AVERAGE',
      orderDirection: 'DESC',
    },
    lowest: {
      orderBy: 'RATING_AVERAGE',
      orderDirection: 'ASC',
    },
  };

  const { repositories, loading, error } = useRepositories(
    sortingOptions[selectedSort]
  );

  const navigate = useNavigate();

  if (loading) {
    return null;
  }

  if (error) {
    console.log('GraphQL error:', error.message);
    return null;
  }

  return (
    <View style={styles.container}>
      <Picker
        selectedValue={selectedSort}
        onValueChange={value => setSelectedSort(value)}
      >
        <Picker.Item label="Latest repositories" value="latest" />
        <Picker.Item label="Highest rated repositories" value="highest" />
        <Picker.Item label="Lowest rated repositories" value="lowest" />
      </Picker>

      <RepositoryListContainer
        repositories={repositories}
        onRepositoryPress={id => navigate(`/repositories/${id}`)}
      />
    </View>
  );
};


export default RepositoryList;
