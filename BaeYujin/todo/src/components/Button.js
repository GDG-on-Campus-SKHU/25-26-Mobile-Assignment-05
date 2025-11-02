import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

export default function Button({ title, onPress, disabled }) {
  return (
    <Pressable
    onPress={onPress}
    style={[
      styles.button,
      disabled ? styles.disabled : styles.active,
      !disabled && styles.pressed,
    ]}
    disabled={disabled}>
      <Text style={styles.text}>{title}</Text>
      </Pressable>
  );
}

Button.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

const styles = StyleSheet.create({
  button: {
    width: 250,
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: '#3c74d4ff',
  },
  disabled: {
    backgroundColor: 'lightgray',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});