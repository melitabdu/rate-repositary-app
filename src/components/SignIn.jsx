
import { Formik } from 'formik';
import * as yup from 'yup';
import useSignIn from '../hooks/useSignIn';
import { useNavigate } from 'react-router-native';

import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
} from 'react-native';

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  error: {
    color: '#d73a4a',
  },
  invalidInput: {
    borderColor: '#d73a4a',
  },
});

const initialValues = {
  username: '',
  password: '',
};

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .required('Username is required'),

  password: yup
    .string()
    .required('Password is required'),
});

const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await signIn(values);

      navigate('/');
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
        <View style={styles.container}>
          <TextInput
            style={[
              styles.input,
              touched.username &&
                errors.username &&
                styles.invalidInput,
            ]}
            placeholder="Username"
            value={values.username}
            onChangeText={handleChange('username')}
            onBlur={handleBlur('username')}
          />

          {touched.username && errors.username && (
            <Text style={styles.error}>
              {errors.username}
            </Text>
          )}

          <TextInput
            style={[
              styles.input,
              touched.password &&
                errors.password &&
                styles.invalidInput,
            ]}
            placeholder="Password"
            secureTextEntry
            value={values.password}
            onChangeText={handleChange('password')}
            onBlur={handleBlur('password')}
          />

          {touched.password && errors.password && (
            <Text style={styles.error}>
              {errors.password}
            </Text>
          )}

          <Button
            title="Sign in"
            onPress={handleSubmit}
          />
        </View>
      )}
    </Formik>
  );
};

export default SignIn;
