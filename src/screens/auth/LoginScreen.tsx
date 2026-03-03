import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
export default function LoginScreen() {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    // Logic đăng nhập (API call, validate...)
    console.log('Mã nhân viên:', employeeId);
    console.log('Mật khẩu:', password);
    console.log('Ghi nhớ đăng nhập:', rememberMe);
  };

  return (
    <View style={styles.container}>
      {/* Logo hoặc icon */}
      <Text style={styles.appTitle}>115 Ứng dụng Tài xế</Text>

      {/* Input mã nhân viên */}
      <TextInput
        style={styles.input}
        placeholder="Mã nhân viên"
        placeholderTextColor="#aaa"
        value={employeeId}
        onChangeText={setEmployeeId}
      />

      {/* Input mật khẩu */}
      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        placeholderTextColor="#aaa"
        secureTextEntry={!showPassword}
        value={password}
        onChangeText={setPassword}
      />

      {/* Hiển thị/ẩn mật khẩu */}
      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
        style={styles.togglePassword}
      >
        <Text style={{ color: '#3498db' }}>
          {showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
        </Text>
      </TouchableOpacity>

      {/* Checkbox ghi nhớ đăng nhập */}
      <View style={styles.checkboxContainer}>
        <CheckBox
          value={rememberMe}
          onValueChange={setRememberMe}
        />
        <Text style={styles.checkboxLabel}>Ghi nhớ đăng nhập</Text>
      </View>

      {/* Nút đăng nhập */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
      </TouchableOpacity>

      {/* Liên hệ hỗ trợ */}
      <TouchableOpacity>
        <Text style={styles.link}>Liên hệ hỗ trợ</Text>
      </TouchableOpacity>

      {/* Phiên bản */}
      <Text style={styles.version}>Phiên bản v1.2.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#f5f5f5',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  togglePassword: {
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  checkboxLabel: {
    marginLeft: 8,
    color: '#333',
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#3498db',
    textAlign: 'center',
    marginTop: 10,
  },
  version: {
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
  },
});
