
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';

import { CREATE_USER } from '../graphql/queries';
import useSignIn from '../hooks/useSignIn';

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username cannot exceed 30 characters')
    .required('Username is required'),

  password: yup
    .string()
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password cannot exceed 50 characters')
    .required('Password is required'),

  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Password confirmation is required'),
});

const SignUp = () => {
  const [createUser] = useMutation(CREATE_USER);
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values, { setStatus }) => {
    try {
      await createUser({
        variables: {
          user: {
            username: values.username,
            password: values.password,
          },
        },
      });

      await signIn({
        username: values.username,
        password: values.password,
      });

      navigate('/');
    } catch (error) {
      console.log('Sign up error:', error);
      setStatus(error.message);
    }
  };

  return (
    <Formik
      initialValues={{
        username: '',
        password: '',
        passwordConfirmation: '',
      }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleSubmit,
        values,
        errors,
        touched,
        isSubmitting,
        status,
      }) => (
        <View style={styles.container}>
          <TextInput
            placeholder="Username"
            value={values.username}
            onChangeText={handleChange('username')}
            style={styles.input}
            autoCapitalize="none"
          />

          {touched.username && errors.username && (
            <Text style={styles.error}>{errors.username}</Text>
          )}

          <TextInput
            placeholder="Password"
            value={values.password}
            onChangeText={handleChange('password')}
            secureTextEntry
            style={styles.input}
          />

          {touched.password && errors.password && (
            <Text style={styles.error}>{errors.password}</Text>
          )}

          <TextInput
            placeholder="Password confirmation"
            value={values.passwordConfirmation}
            onChangeText={handleChange('passwordConfirmation')}
            secureTextEntry
            style={styles.input}
          />

          {touched.passwordConfirmation &&
            errors.passwordConfirmation && (
              <Text style={styles.error}>
                {errors.passwordConfirmation}
              </Text>
            )}

          {status && (
            <Text style={styles.error}>{status}</Text>
          )}

          <Button
            title={isSubmitting ? 'Creating account...' : 'Sign up'}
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

  error: {
    color: '#d73a4a',
    marginBottom: 10,
  },
});

export default SignUp;
