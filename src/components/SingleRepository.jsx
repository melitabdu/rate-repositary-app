
import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router-native';

import { GET_REPOSITORY } from '../graphql/queries';
import RepositoryItem from './RepositoryItem';

const SingleRepository = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: {
      repositoryId: id,
    },
  });

  if (loading) {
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

  return (
  <RepositoryItem
    item={repository}
    showGitHubButton={true}
  />
);
};

export default SingleRepository;
