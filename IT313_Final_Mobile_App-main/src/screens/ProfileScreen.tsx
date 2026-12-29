import React from 'react';
import { Alert, Image, Linking, ScrollView, Text, View, StyleSheet } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { pickPhoto } from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';
import { colors } from '@/theme/color';

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

  async function choose(camera: boolean) {
    const uri = await pickPhoto(camera);
    if (uri) setPhotoUri(uri);
    else Alert.alert('Photo unavailable', 'Permission was denied or selection was canceled.', [
      { text: 'Cancel' },
      { text: 'Open Settings', onPress: () => Linking.openSettings() },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>
      {photoUri ? <Image source={{ uri: photoUri }} style={styles.photo} /> : <View style={styles.photo}><Text style={styles.initial}>T</Text></View>}
      <Text style={styles.email}>{session?.user.email ?? ''}</Text>
      <PrimaryButton label="Choose photo" onPress={() => choose(false)} />
      <View style={styles.spacer} />
      <PrimaryButton label="Take photo" onPress={() => choose(true)} />
      <View style={styles.spacer} />
      <PrimaryButton label="Log out" onPress={() => signOut().catch(() => Alert.alert('Sign out failed', 'Please try again.'))} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 54 },
  title: { color: colors.text, fontSize: 28, fontWeight: '800', marginBottom: 20 },
  photo: { width: 120, height: 120, borderRadius: 60, alignSelf: 'center', backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  initial: { color: colors.white, fontSize: 52, fontWeight: '800' },
  email: { color: colors.textSecondary, textAlign: 'center', marginBottom: 24 },
  spacer: { height: 10 },
});
