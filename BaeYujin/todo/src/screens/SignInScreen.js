import React, {useState} from 'react';
import { View, StyleSheet, Alert, Image } from 'react-native';
import Input, { KeyboardTypes } from '../components/Input';
import Button from '../components/Button';
import { login } from '../api/auth';

export default function SignInScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmit = async () => {
        try {
            const response = await login(email, password);
            Alert.alert('로그인 성공', `${response.user.name} 로그인`);
            console.log(response);
        } catch (error) {
            Alert.alert('로그인 실패', error.message || '오류 발생');
        }
    };

    const isDisabled = !(email && password);

    return (
        <View style={styles.container}>
            <Image source={require('../../assets/icon.png')}
            style={styles.image}
        resizeMode="contain" /> 
            <Input title="아이디"
            placeholder="your@email.com"
            keyboardType={KeyboardTypes.EMAIL}
            onChangeText={setEmail}
            iconName="mail"/>
            <Input title="비밀번호"
            placeholder="비밀번호"
            onChangeText={setPassword}
            iconName="lock" />
            <Button
            title="로그인"
            onPress={onSubmit}
            disabled={isDisabled} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1, 
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    loginText: {
        marginTop: 10,
        color: '#aac9ff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    loginButton: {
        marginTop: 10,
        backgroundColor: '#aac9ff',
        borderRadius: 8,
        paddingVertical: 12,
        width: '80%',
        alignItems: 'center',
    },
    image: {
        width: 120,
        height: 120,
        marginBottom: 20,
    }, 
}); 