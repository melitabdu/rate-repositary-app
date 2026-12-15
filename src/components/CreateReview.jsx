
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { CREATE_REVIEW } from '../graphql/queries';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

import { Formik } from 'formik';
import * as yup from 'yup';

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .min(0, 'Rating must be at least 0')
    .max(100, 'Rating cannot exceed 100')
    .required('Rating is required'),
  text: yup.string().max(2000).optional(),
});

const CreateReview = () => {
  const [createReview] = useMutation(CREATE_REVIEW);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const result = await createReview({
        variables: {
          review: {
            repositoryName: values.repositoryName.trim(),
            ownerName: values.ownerName.trim(),
            rating: Number(values.rating),
            text: values.text.trim(),
          },
        },
      });

      console.log('Created review:', result.data?.createReview);

      const repositoryId = result.data?.createReview?.repositoryId;

      console.log('Repository ID:', repositoryId);

      if (!repositoryId) {
        console.log('No repository ID returned!');
        return;
      }

      navigate(`/repositories/${repositoryId}`);
    } catch (error) {
      console.log('Error creating review:', error.message);
    }
  };

  return (
    <Formik
      initialValues={{
        ownerName: '',
        repositoryName: '',
        rating: '',
        text: '',
      }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
        isSubmitting,
      }) => (
        <View style={styles.container}>
          <TextInput
            placeholder="Repository owner username"
            value={values.ownerName}
            onChangeText={handleChange('ownerName')}
            onBlur={handleBlur('ownerName')}
            style={styles.input}
          />

          {touched.ownerName && errors.ownerName && (
            <Text style={styles.error}>{errors.ownerName}</Text>
          )}

          <TextInput
            placeholder="Repository name"
            value={values.repositoryName}
            onChangeText={handleChange('repositoryName')}
            onBlur={handleBlur('repositoryName')}
            style={styles.input}
          />

          {touched.repositoryName && errors.repositoryName && (
            <Text style={styles.error}>{errors.repositoryName}</Text>
          )}

          <TextInput
            placeholder="Rating (0-100)"
            value={values.rating}
            onChangeText={handleChange('rating')}
            onBlur={handleBlur('rating')}
            keyboardType="numeric"
            style={styles.input}
          />

          {touched.rating && errors.rating && (
            <Text style={styles.error}>{errors.rating}</Text>
          )}

          <TextInput
            placeholder="Review"
            value={values.text}
            onChangeText={handleChange('text')}
            onBlur={handleBlur('text')}
            multiline
            style={[styles.input, styles.reviewInput]}
          />

          {touched.text && errors.text && (
            <Text style={styles.error}>{errors.text}</Text>
          )}

          <Button
            title="Create a review"
            onPress={handleSubmit}
            disabled={isSubmitting}
          />
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  input: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
    fontSize: 16,
  },
  reviewInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  error: {
    color: '#d73a4a',
    marginBottom: 10,
  },
});

export default CreateReview;
