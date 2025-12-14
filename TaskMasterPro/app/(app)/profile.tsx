import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { UserProfile } from '@/components/UserProfile';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Profil utilisateur</ThemedText>

      {user ? (
        <View style={styles.card}>
          <UserProfile
            name={user.name ?? 'Utilisateur'}
            userId={user.userId}
            role={user.role}
          />
          <ThemedText type="default" style={styles.email}>
            Email : {user.email}
          </ThemedText>
        </View>
      ) : (
        <ThemedText type="default">Aucun utilisateur connecté.</ThemedText>
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    gap: 10,
  },
  email: {
    color: '#4b5563',
  },
  logoutButton: {
    marginTop: 'auto',
    backgroundColor: '#ef4444',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
  },
});

