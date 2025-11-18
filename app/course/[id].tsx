import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const coursesData: Record<string, any> = {
  '1': {
    name: 'Engenharia Renovavel',
    description: 'O curso de Engenharia Renovavel forma profissionais capacitados para projetar, construir e gerenciar sistemas inteiros de sistemas renovavies',
    duration: '4 anos',
    icon: 'construct' as const,
    color: '#f59e0b',
    subjects: ['Cálculo', 'Física', 'Resistência dos Materiais', 'Estruturas'],
    career: ['Engenheiro de Energias Renováveis', 'Gestor de Sustentabilidade', 'Consultor em Eficiência Energética', 'Projetista de Sistemas Solares ou Eólicos'],
  },
  '2': {
    name: 'Informática',
    description: 'O curso de Informática prepara profissionais para desenvolver sistemas, aplicativos e soluções tecnológicas inovadoras para diversos setores da economia.',
    duration: '4 anos',
    icon: 'laptop' as const,
    color: '#3b82f6',
    subjects: ['Programação', 'Algoritmos', 'Banco de Dados', 'Redes'],
    career: ['Desenvolvimento', 'Análise de Sistemas', 'Segurança', 'DevOps'],
  },
  '3': {
    name: 'Medicina',
    description: 'O curso de Medicina forma médicos capacitados para diagnosticar, tratar e prevenir doenças, promovendo a saúde e o bem-estar da população.',
    duration: '4 anos',
    icon: 'medical' as const,
    color: '#ef4444',
    subjects: ['Anatomia', 'Fisiologia', 'Patologia', 'Clínica Médica'],
    career: ['Hospitais', 'Clínicas', 'Pesquisa', 'Saúde Pública'],
  },
  '4': {
    name: 'Direito',
    description: 'O curso de Direito forma profissionais para atuar na defesa dos direitos, na aplicação das leis e na promoção da justiça em diversos âmbitos da sociedade.',
    duration: '4 anos',
    icon: 'briefcase' as const,
    color: '#8b5cf6',
    subjects: ['Direito Civil', 'Direito Penal', 'Constitucional', 'Processual'],
    career: ['Advocacia', 'Magistratura', 'Ministério Público', 'Empresarial'],
  },
  '5': {
    name: 'Gestão de Empresas',
    description: 'O curso de Gestão forma profissionais capazes de planear, organizar e coordenar recursos humanos, financeiros e materiais, visando o alcance eficiente dos objetivos de uma organização.',
    duration: '4 anos',
    icon: 'business' as const,
    color: '#06b6d4',
    subjects: ['Administração', 'Finanças Empresariais', 'Comunicação Empresarial', 'Gestão de Recursos Humanos'],
    career: ['Gestor de Empresas', 'Analista Financeiro', 'Gestor de Recursos Humanos', 'Consultor de Negócios'],
  },
  '6': {
    name: 'Psicologia',
    description: 'O curso de Psicologia forma profissionais para compreender o comportamento humano e promover a saúde mental e o bem-estar emocional.',
    duration: '4 anos',
    icon: 'heart' as const,
    color: '#ec4899',
    subjects: ['Psicologia Clínica', 'Desenvolvimento', 'Social', 'Organizacional'],
    career: ['Clínica', 'Hospitais', 'Recursos Humanos', 'Educação'],
  },
};

export default function CourseScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const course = coursesData[id as string];

  if (!course) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Curso não encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.header, { backgroundColor: course.color }]}>
        <View style={styles.iconCircle}>
          <Ionicons name={course.icon} size={48} color="#fff" />
        </View>
        <Text style={styles.courseName}>{course.name}</Text>
        <Text style={styles.duration}>{course.duration}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre o Curso</Text>
          <Text style={styles.description}>{course.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Principais Disciplinas</Text>
          <View style={styles.tagContainer}>
            {course.subjects.map((subject: string, index: number) => (
              <View key={index} style={[styles.tag, { borderColor: course.color }]}>
                <Text style={[styles.tagText, { color: course.color }]}>{subject}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Áreas de Atuação</Text>
          <View style={styles.careerList}>
            {course.career.map((area: string, index: number) => (
              <View key={index} style={styles.careerItem}>
                <Ionicons name="checkmark-circle" size={20} color={course.color} />
                <Text style={styles.careerText}>{area}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: course.color }]}
          onPress={() => router.push(`/students/${id}`)}
        >
          <Ionicons name="people" size={20} color="#fff" />
          <Text style={styles.buttonText}>Ver Estudantes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    padding: 32,
    alignItems: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  courseName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  duration: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '600',
  },
  careerList: {
    gap: 12,
  },
  careerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  careerText: {
    fontSize: 16,
    color: '#475569',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 40,
  },
});