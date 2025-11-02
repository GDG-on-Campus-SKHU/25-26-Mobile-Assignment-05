import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { MaterialIcons } from '@expo/vector-icons';

export const KeyboardTypes = {
  DEFAULT: 'default',
  EMAIL: 'email-address',
};

export default function Input({
  title,
  placeholder,
  keyboardType = KeyboardTypes.DEFAULT,
  iconName,
  onChangeText,
}) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.inputContainer}>
        {iconName && (
          <MaterialIcons name={iconName} size={20} color="#5b8df9" style={styles.icon} />
        )}
        <TextInput
          style={styles.input}
          placeholder={placeholder ?? title}
          placeholderTextColor="#a3a3a3"
          keyboardType={keyboardType}
          secureTextEntry={title === '비밀번호'}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
}

Input.propTypes = {
  title: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  keyboardType: PropTypes.string,
  iconName: PropTypes.string,
  onChangeText: PropTypes.func,
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: 15,
  },
  title: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    flex: 1,
    height: 42,
    fontSize: 14,
    paddingLeft: 8,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  icon: {
    marginRight: 6,
  },
});
