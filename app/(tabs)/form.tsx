import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function FormScreen() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const router = useRouter();

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const onCreate = async () => {
    if (!name || !email || !password) {
      Alert.alert('Campos requeridos', 'Ingresa nombre, correo y contraseña');
      return;
    }
    try {
      const res = await fetch('http://localhost:4000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, imageUri }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({} as any));
        throw new Error(err?.error || 'No se pudo crear el usuario');
      }
      const created = await res.json();
      Alert.alert('Éxito', `Usuario creado con id ${created.id}`);
      setName('');
      setPassword('');
      setEmail('');
      setImageUri(null);
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Error inesperado');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Formulario de usuarios</Text>

      <Text style={styles.label}>Nombre del usuario</Text>
      <TextInput
        placeholder="Nombre del usuario"
        placeholderTextColor="#b55ad7"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Contraseña del usuario</Text>
      <TextInput
        placeholder="Ingresar contraseña"
        placeholderTextColor="#b55ad7"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.label}>Correo electrónico</Text>
      <TextInput
        placeholder="Correo"
        placeholderTextColor="#b55ad7"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={[styles.button, styles.buttonLight]} onPress={pickImage}>
        <Text style={styles.buttonLightText}>Seleccionar imagen</Text>
      </TouchableOpacity>

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.preview} />
      )}

      <TouchableOpacity style={[styles.button, styles.buttonPrimary]} onPress={onCreate}>
        <Text style={styles.buttonPrimaryText}>Guardar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.buttonDark]} onPress={() => router.push('/charts')}>
        <Text style={styles.buttonDarkText}>Regresar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const PINK = '#ff7be6';
const PURPLE = '#7a3bbd';

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f1edf6',
    flexGrow: 1,
    alignItems: 'stretch',
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 18,
    color: '#000',
  },
  label: {
    fontWeight: '700',
    marginBottom: 6,
    color: '#000',
  },
  input: {
    borderWidth: 2,
    borderColor: PINK,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  button: {
    borderRadius: 18,
    paddingVertical: 14,
    marginTop: 6,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonLight: {
    backgroundColor: '#ffc9dc',
    borderWidth: 1,
    borderColor: '#d48fb3',
  },
  buttonLightText: {
    color: '#fff',
    fontWeight: '700',
  },
  buttonPrimary: {
    backgroundColor: PINK,
  },
  buttonPrimaryText: {
    color: '#fff',
    fontWeight: '700',
  },
  buttonDark: {
    backgroundColor: PURPLE,
  },
  buttonDarkText: {
    color: '#fff',
    fontWeight: '700',
  },
  preview: {
    height: 160,
    borderRadius: 12,
    marginVertical: 6,
  },
});
