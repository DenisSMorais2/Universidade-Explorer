# 🎓 Universidade Explorer

Aplicativo mobile desenvolvido com React Native e Expo Router para explorar cursos universitários, visualizar detalhes e consultar estudantes matriculados.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-Expo-black.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 📋 Sobre o Projeto

O Universidade Explorer é um aplicativo que facilita o acesso a informações sobre os cursos oferecidos pela universidade. Com uma interface moderna e intuitiva, estudantes e interessados podem explorar detalhes sobre cada curso e conhecer os alunos matriculados.

### ✨ Funcionalidades

- 📚 Visualizar lista completa de cursos disponíveis
- 🔍 Explorar detalhes de cada curso (descrição, duração, disciplinas, áreas de atuação)
- 👥 Consultar estudantes matriculados por curso
- 📊 Visualizar estatísticas da universidade
- 🧭 Navegação intuitiva com tabs e stack navigation
- 🎨 Interface moderna com cores distintas por curso
- 📱 Modal informativo sobre o aplicativo

## 🚀 Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **Expo Router** - Sistema de roteamento baseado em arquivo
- **TypeScript** - Superset JavaScript com tipagem
- **Ionicons** - Biblioteca de ícones

## 📱 Estrutura do Aplicativo

### Navegação

```
├── (tabs)                    # Navegação em abas
│   ├── index.tsx            # Lista de cursos
│   └── explore.tsx          # Explorar universidade
├── course/[id].tsx          # Detalhes do curso
├── students/[courseId].tsx  # Lista de estudantes
└── modal.tsx                # Informações do app
```

### Cursos Disponíveis

1. **Engenharia Renovável** 🔧
   - Duração: 4 anos
   - Cor: Laranja (#f59e0b)

2. **Informática** 💻
   - Duração: 4 anos
   - Cor: Azul (#3b82f6)

3. **Medicina** 🏥
   - Duração: 4 anos
   - Cor: Vermelho (#ef4444)

4. **Direito** 💼
   - Duração: 4 anos
   - Cor: Roxo (#8b5cf6)

5. **Gestão de Empresas** 📈
   - Duração: 4 anos
   - Cor: Ciano (#06b6d4)

6. **Psicologia** 💗
   - Duração: 4 anos
   - Cor: Rosa (#ec4899)

## 🛠️ Instalação e Configuração

### Pré-requisitos

- Node.js (v14 ou superior)
- npm ou yarn
- Expo CLI
- Expo Go (para testar no dispositivo)

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/universidade-explorer.git
cd universidade-explorer
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Inicie o projeto**
```bash
npx expo start
```

4. **Execute no dispositivo**
   - Escaneie o QR code com o aplicativo Expo Go (iOS/Android)
   - Ou pressione `a` para Android ou `i` para iOS (requer simulador)

## 📂 Estrutura de Arquivos

```
app/
├── _layout.tsx              # Layout raiz com Stack Navigator
├── (tabs)/
│   ├── _layout.tsx         # Layout das tabs
│   ├── index.tsx           # Tela inicial - Lista de cursos
│   └── explore.tsx         # Tela de exploração
├── course/
│   └── [id].tsx            # Detalhes dinâmicos do curso
├── students/
│   └── [courseId].tsx      # Lista de estudantes por curso
└── modal.tsx               # Modal de informações
```

## 🎨 Design e Estilo

### Paleta de Cores

- **Background**: #f1f5f9 (Cinza claro)
- **Cards**: #ffffff (Branco)
- **Texto Principal**: #1e293b (Cinza escuro)
- **Texto Secundário**: #64748b (Cinza médio)
- **Primária**: #2563eb (Azul)

### Componentes de Interface

- Cards com sombras e bordas arredondadas
- Ícones coloridos para cada curso
- Avatar com iniciais dos estudantes
- Headers coloridos por seção
- Botões com cores temáticas

## 📊 Dados e Conteúdo

### Estrutura de Dados

Os dados são armazenados localmente no código para fins de demonstração:

- **coursesData**: Informações completas de cada curso
- **studentsData**: Lista de estudantes por curso
- **courseColors**: Cores associadas a cada curso

### Dados de Estudantes

Cada curso possui estudantes cadastrados com:
- Nome completo
- Semestre atual
- Email institucional
- Avatar gerado a partir das iniciais

## 🔧 Funcionalidades Detalhadas

### Tela de Cursos (index.tsx)

- Lista de todos os cursos disponíveis
- Cards interativos com ícone, nome e duração
- Navegação para detalhes ao tocar no card
- Indicador visual com cor lateral

### Detalhes do Curso ([id].tsx)

- Header colorido com ícone do curso
- Descrição completa do curso
- Lista de principais disciplinas
- Áreas de atuação profissional
- Botão para visualizar estudantes

### Lista de Estudantes ([courseId].tsx)

- Header com contador de estudantes
- Cards com avatar personalizado
- Informações de contato
- Design responsivo

### Tela Explorar (explore.tsx)

- Estatísticas da universidade
- Links rápidos para recursos
- Card informativo sobre a instituição
- Grid responsivo

## 📱 Navegação

### Stack Navigator

Gerencia a navegação entre telas principais:
- Tabs (Home)
- Detalhes do Curso
- Lista de Estudantes
- Modal de Informações

### Tab Navigator

Duas abas principais:
- **Cursos**: Lista de cursos disponíveis
- **Explorar**: Informações e estatísticas

