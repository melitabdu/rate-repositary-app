
import { useMutation, useApolloClient } from '@apollo/client/react';
import { gql } from '@apollo/client';
import useAuthStorage from './useAuthStorage';

const AUTHENTICATE = gql`
  mutation authenticate($credentials: AuthenticateInput!) {
    authenticate(credentials: $credentials) {
      accessToken
    }
  }
`;

const useSignIn = () => {
  const [mutate, result] = useMutation(AUTHENTICATE);
  const apolloClient = useApolloClient();
  const authStorage = useAuthStorage();

  const signIn = async ({ username, password }) => {
    const response = await mutate({
      variables: {
        credentials: {
          username,
          password,
        },
      },
    });

    const accessToken = response.data.authenticate.accessToken;

    await authStorage.setAccessToken(accessToken);

    await apolloClient.resetStore();

    return response;
  };

  return [signIn, result];
};

export default useSignIn;
