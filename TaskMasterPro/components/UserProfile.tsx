import { Image, StyleSheet, Text, View } from 'react-native';

type UserProfileProps = {
  name: string;
  userId: number | string;
  role?: string;
  avatarUri?: string;
};

export function UserProfile({ name, userId, role, avatarUri }: UserProfileProps) {
  return (
    <View style={styles.container}>
      <Image
        source={avatarUri ? { uri: avatarUri } : require('@/assets/images/icon.png')}
        style={styles.avatar}
      />
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>ID utilisateur : {userId}</Text>
        {role ? <Text style={styles.meta}>Rôle : {role}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e5e7eb',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  meta: {
    fontSize: 14,
    color: '#4b5563',
  },
});

