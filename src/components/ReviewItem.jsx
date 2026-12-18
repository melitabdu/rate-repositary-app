
import { View, StyleSheet, Alert, Pressable } from 'react-native';
import { format } from 'date-fns';
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';

import Text from './Text';
import theme from '../theme';
import { DELETE_REVIEW } from '../graphql/queries';

const ReviewItem = ({ review, refetch }) => {
  const [deleteReview, { loading }] = useMutation(DELETE_REVIEW);
  const navigate = useNavigate();

  const handleDelete = () => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'CANCEL',
          style: 'cancel',
        },
        {
          text: 'DELETE',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await deleteReview({
                variables: {
                  id: review.id,
                },
              });

              if (result.data?.deleteReview) {
                await refetch();

                Alert.alert(
                  'Success',
                  'Review deleted successfully.'
                );
              }
            } catch (error) {
              console.error(
                'Failed to delete review:',
                error.graphQLErrors || error
              );

              Alert.alert(
                'Delete failed',
                error.message || 'Could not delete review. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.rating}>
        <Text style={styles.ratingText}>
          {review.rating}
        </Text>
      </View>

      <View style={styles.content}>
        <Text fontWeight="bold">
          {review.user.username}
        </Text>

        <Text color="textSecondary">
          {format(new Date(review.createdAt), 'dd MMM yyyy')}
        </Text>

        <Text>
          {review.text}
        </Text>

        <View style={styles.buttons}>
          <Pressable
            style={styles.viewButton}
            onPress={() =>
              navigate(`/repositories/${review.repository.id}`)
            }
          >
            <Text style={styles.buttonText}>
              View repository
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.deleteButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleDelete}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Deleting...' : 'Delete review'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
  },
  rating: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  ratingText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    gap: 5,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#d73a4a',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default ReviewItem;
