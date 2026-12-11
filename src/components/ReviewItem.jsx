
import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';

import Text from './Text';
import theme from '../theme';

const ReviewItem = ({ review }) => {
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
});

export default ReviewItem;
