import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const studentsData: Record<string, any[]> = {
  '1': [
    { id: '1', name: 'João Silva', semester: '1º Semestre', email: 'joao.silva@uni.edu' },
    { id: '2', name: 'Maria Santos', semester: '1º Semestre', email: 'maria.santos@uni.edu' },
    { id: '3', name: 'Pedro Costa', semester: '1º Semestre', email: 'pedro.costa@uni.edu' },
    { id: '4', name: 'Ana Oliveira', semester: '1º Semestre', email: 'ana.oliveira@uni.edu' },
  ],
  '2': [
    { id: '5', name: 'Dénis Morais', semester: '1º Semestre', email: 'moraisdenis123@gmail.com' },
    { id: '6', name: 'Pedro', semester: '1º Semestre', email: 'pedro@uni.edu' },
    { id: '7', name: 'Rafael', semester: '1º Semestre', email: 'rafael@uni.edu' },
    { id: '8', name: 'Joana', semester: '1º Semestre', email: 'joana@uni.edu' },
    { id: '81', name: 'Yuri', semester: '1º Semestre', email: 'yuri@uni.edu' },
    { id: '82', name: 'Jorge', semester: '1º Semestre', email: 'jorge@uni.edu' },
    { id: '83', name: 'elson', semester: '1º Semestre', email: 'elson@uni.edu' },
    { id: '84', name: 'Reider', semester: '1º Semestre', email: 'reider@uni.edu' },
    { id: '85', name: 'clayton', semester: '1º Semestre', email: 'clayton@uni.edu' },
  ],
  '3': [
    { id: '9', name: 'Lucas Rodrigues', semester: '1º Semestre', email: 'lucas.rodrigues@uni.edu' },
    { id: '10', name: 'Camila Souza', semester: '1º Semestre', email: 'camila.souza@uni.edu' },
    { id: '11', name: 'Bruno Martins', semester: '1º Semestre', email: 'bruno.martins@uni.edu' },
    { id: '12', name: 'Larissa Pereira', semester: '1º Semestre', email: 'larissa.pereira@uni.edu' },
  ],
  '4': [
    { id: '13', name: 'Gabriel Castro', semester: '1º Semestre', email: 'gabriel.castro@uni.edu' },
    { id: '14', name: 'Fernanda Dias', semester: '1º Semestre', email: 'fernanda.dias@uni.edu' },
    { id: '15', name: 'Thiago Barbosa', semester: '1º Semestre', email: 'thiago.barbosa@uni.edu' },
    { id: '16', name: 'Patricia Gomes', semester: '1º Semestre', email: 'patricia.gomes@uni.edu' },
  ],
  '5': [
    { id: '17', name: 'Eliana Rizette', semester: '1º Semestre', email: 'eliana.rizete123@uni.edu' },
    { id: '18', name: 'Amanda Ribeiro', semester: '1º Semestre', email: 'amanda.ribeiro@uni.edu' },
    { id: '19', name: 'Felipe Cardoso', semester: '1º Semestre', email: 'felipe.cardoso@uni.edu' },
    { id: '20', name: 'Isabela Monteiro', semester: '1º Semestre', email: 'isabela.monteiro@uni.edu' },
  ],
  '6': [
    { id: '21', name: 'Marcelo Azevedo', semester: '1º Semestre', email: 'marcelo.azevedo@uni.edu' },
    { id: '22', name: 'Juliana Rocha', semester: '1º Semestre', email: 'juliana.rocha@uni.edu' },
    { id: '23', name: 'Diego Teixeira', semester: '1º Semestre', email: 'diego.teixeira@uni.edu' },
    { id: '24', name: 'Carla Moreira', semester: '1º Semestre', email: 'carla.moreira@uni.edu' },
  ],
};

const courseColors: Record<string, string> = {
  '1': '#f59e0b',
  '2': '#3b82f6',
  '3': '#ef4444',
  '4': '#8b5cf6',
  '5': '#06b6d4',
  '6': '#ec4899',
};

export default function StudentsScreen() {
  const { courseId } = useLocalSearchParams();
  const students = studentsData[courseId as string] || [];
  const color = courseColors[courseId as string] || '#3b82f6';

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderStudent = ({ item }: { item: typeof students[0] }) => (
    <View style={styles.studentCard}>
      <View style={[styles.avatar, { backgroundColor: color + '20' }]}>
        <Text style={[styles.avatarText, { color }]}>{getInitials(item.name)}</Text>
      </View>
      <View style={styles.studentInfo}>
        <Text style={styles.studentName}>{item.name}</Text>
        <View style={styles.detailsRow}>
          <Ionicons name="school-outline" size={14} color="#64748b" />
          <Text style={styles.semester}>{item.semester}</Text>
        </View>
        <View style={styles.detailsRow}>
          <Ionicons name="mail-outline" size={14} color="#64748b" />
          <Text style={styles.email}>{item.email}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: color }]}>
        <Ionicons name="people" size={32} color="#fff" />
        <Text style={styles.headerTitle}>Estudantes Matriculados</Text>
        <Text style={styles.headerSubtitle}>{students.length} estudantes</Text>
      </View>
      
      {students.length > 0 ? (
        <FlatList
          data={students}
          renderItem={renderStudent}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="person-outline" size={64} color="#cbd5e1" />
          <Text style={styles.emptyText}>Nenhum estudante matriculado</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  listContent: {
    padding: 16,
  },
  studentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  studentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 6,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 6,
  },
  semester: {
    fontSize: 14,
    color: '#64748b',
  },
  email: {
    fontSize: 13,
    color: '#64748b',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 16,
  },
});