import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const courses = [
  {
    id: '1',
    name: 'Engenharia Renovavel',
    icon: 'construct' as const,
    color: '#f59e0b',
    duration: '4 anos',
  },
  {
    id: '2',
    name: 'Informática',
    icon: 'laptop' as const,
    color: '#3b82f6',
    duration: '4 anos',
  },
  {
    id: '3',
    name: 'Medicina',
    icon: 'medical' as const,
    color: '#ef4444',
    duration: '4 anos',
  },
  {
    id: '4',
    name: 'Direito',
    icon: 'briefcase' as const,
    color: '#8b5cf6',
    duration: '4 anos',
  },
  {
    id: '5',
    name: 'Gestão de Empresas',
    icon: 'business' as const,
    color: '#06b6d4',
    duration: '4 anos',
  },
  {
    id: '6',
    name: 'Psicologia',
    icon: 'heart' as const,
    color: '#ec4899',
    duration: '4 anos',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const renderCourse = ({ item }: { item: typeof courses[0] }) => (
    <TouchableOpacity
      style={[styles.courseCard, { borderLeftColor: item.color }]}
      onPress={() => router.push(`/course/${item.id}`)}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
        <Ionicons name={item.icon} size={32} color={item.color} />
      </View>
      <View style={styles.courseInfo}>
        <Text style={styles.courseName}>{item.name}</Text>
        <Text style={styles.courseDuration}>{item.duration}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Universidade Mindelo</Text>
        <Text style={styles.subtitle}>Escolha um curso para ver detalhes</Text>
      </View>
      <FlatList
        data={courses}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  listContent: {
    padding: 16,
  },
  courseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  courseDuration: {
    fontSize: 14,
    color: '#64748b',
  },
});