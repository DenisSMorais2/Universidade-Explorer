import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="course/[id]" 
        options={{ 
          title: 'Detalhes do Curso',
          headerBackTitle: 'Voltar'
        }} 
      />
      <Stack.Screen 
        name="students/[courseId]" 
        options={{ 
          title: 'Estudantes',
          headerBackTitle: 'Voltar'
        }} 
      />
      <Stack.Screen 
        name="modal" 
        options={{ 
          presentation: 'modal',
          title: 'Informações'
        }} 
      />
    </Stack>
  );
}