
import {
  FlatList,
  View,
  StyleSheet,
  Pressable,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';

import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { Picker } from '@react-native-picker/picker';
import { useNavigate } from 'react-router-native';

import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';

// Component responsible for displaying repositories
export const RepositoryListContainer = ({
  repositories,
  onRepositoryPress = () => {},
  searchKeyword,
  onSearchKeywordChange,
  selectedSort,
  onSortChange,
}) => {
  const repositoryNodes =
    repositories?.edges?.map(edge => edge.node) ?? [];

  return (
    <FlatList
      data={repositoryNodes}
      ListHeaderComponent={
        <>
          {/* Search input with clear button */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search repositories..."
              value={searchKeyword}
              onChangeText={onSearchKeywordChange}
            />

            {searchKeyword.length > 0 && (
              <TouchableOpacity
                onPress={() => onSearchKeywordChange('')}
                style={styles.clearButton}
              >
                <Text style={styles.clearText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Sorting options */}
          <Picker
            selectedValue={selectedSort}
            onValueChange={onSortChange}
          >
            <Picker.Item
              label="Latest repositories"
              value="latest"
            />
            <Picker.Item
              label="Highest rated repositories"
              value="highest"
            />
            <Picker.Item
              label="Lowest rated repositories"
              value="lowest"
            />
          </Picker>
        </>
      }
      ItemSeparatorComponent={() => (
        <View style={styles.separator} />
      )}
      renderItem={({ item }) => (
        <Pressable onPress={() => onRepositoryPress(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={item => item.id}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  separator: {
    height: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  searchInput: {
    flex: 1,
    padding: 12,
  },
  clearButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  clearText: {
    fontSize: 18,
    color: '#586069',
  },
});

// Component responsible for fetching repositories
const RepositoryList = () => {
  const [selectedSort, setSelectedSort] = useState('latest');

  // Store search input
  const [searchKeyword, setSearchKeyword] = useState('');

  // Debounce search keyword by 500 milliseconds
  const [debouncedSearchKeyword] = useDebounce(
    searchKeyword,
    500
  );

  // Sorting options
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

  // Combine sorting and filtering variables
  const variables = {
    ...sortingOptions[selectedSort],
    searchKeyword: debouncedSearchKeyword,
  };

  // Fetch repositories
  const { repositories, loading, error } =
    useRepositories(variables);

  const navigate = useNavigate();

  if (loading && !repositories) {
    return null;
  }

  if (error && !repositories) {
    console.log('GraphQL error:', error.message);
    return null;
  }

  return (
    <View style={styles.container}>
      <RepositoryListContainer
        repositories={repositories}
        searchKeyword={searchKeyword}
        onSearchKeywordChange={setSearchKeyword}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        onRepositoryPress={id =>
          navigate(`/repositories/${id}`)
        }
      />
    </View>
  );
};

export default RepositoryList;
