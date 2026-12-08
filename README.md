# Assistente de Carreira

O **Assistente de Carreira** é uma aplicação web desenvolvida em **React** com o objetivo de ajudar utilizadores a analisar e melhorar os seus currículos com o apoio de Inteligência Artificial. A plataforma permite criar conta, submeter currículos para diferentes tipos de avaliação, obter feedback estruturado através da API da **DeepSeek** e manter um histórico completo das análises realizadas guardado na nuvem com **Firebase**.

---

## Índice

1. [Visão Geral e Arquitetura](#visão-geral-e-arquitetura)
2. [Funcionalidades Principais](#funcionalidades-principais)
3. [Tecnologias e Integrações](#tecnologias-e-integrações)
4. [Estrutura Detalhada do Projeto](#estrutura-detalhada-do-projeto)
5. [Fluxo de Utilização](#fluxo-de-utilização)
6. [Pré-requisitos](#pré-requisitos)
7. [Instalação e Configuração Passo a Passo](#instalação-e-configuração-passo-a-passo)
8. [Scripts Disponíveis](#scripts-disponíveis)
9. [Boas Práticas e Segurança](#boas-práticas-e-segurança)

---

## Visão Geral e Arquitetura

A aplicação segue uma arquitetura modular em React, separando claramente:
- **Camada de Apresentação (`pages/` e `components/`):** Responsável pela interface do utilizador, formulários, navegação e exibição dos resultados.
- **Camada de Estado Global (`context/`):** Gere a sessão do utilizador autenticado em toda a aplicação através da Context API do React.
- **Camada de Serviços (`services/`):** Isola toda a comunicação externa (autenticação, base de dados, perfis e chamadas à API de IA), facilitando a manutenção e evolução do código.

---

## Funcionalidades Principais

- **Sistema de Autenticação Completo:**
  - Registo de novos utilizadores e início de sessão seguro.
  - Gestão persistente do estado de autenticação.
  - Proteção de rotas privadas para impedir o acesso não autorizado às páginas de análise e histórico.
- **Análise Inteligente de Currículos:**
  - Formulário dedicado para introdução dos dados ou conteúdo do currículo.
  - Possibilidade de escolher o tipo/foco de análise pretendido (ex.: revisão geral, adequação a vaga, melhorias de impacto, etc.).
  - Processamento via API da DeepSeek com apresentação organizada do feedback gerado.
- **Histórico e Detalhes de Análises:**
  - Armazenamento automático das análises realizadas associadas à conta do utilizador.
  - Listagem cronológica/organizada das análises anteriores em cartões resumidos.
  - Página de detalhes para consultar integralmente qualquer análise passada.
- **Gestão de Perfil:**
  - Estrutura preparada para guardar e atualizar informações do perfil profissional do utilizador.
- **Experiência de Utilizador (UX):**
  - Indicadores visuais de carregamento durante pedidos assíncronos à IA ou à base de dados.
  - Tratamento e exibição clara de mensagens de erro.
  - Página dedicada para rotas inexistentes (404).

---

## Tecnologias e Integrações

- **Frontend:** React (JSX), CSS (`index.css`)
- **Tooling / Qualidade de Código:** Vite (estrutura `main.jsx` + `.env.local`) e ESLint (`eslint.config.js`)
- **Backend as a Service (BaaS):** Firebase (Autenticação e Base de Dados / Firestore)
- **Inteligência Artificial:** API DeepSeek (análise e geração de recomendações de carreira)

---

## Estrutura Detalhada do Projeto

```text
assistente-carreira/
├── public/                        # Ficheiros estáticos servidos diretamente na raiz
├── src/
│   ├── components/                # Componentes de UI reutilizáveis
│   │   ├── AnalysisResultBox.jsx  # Exibe o resultado formatado devolvido pela IA
│   │   ├── AnalysisTypeSelect.jsx # Seletor do tipo de análise a realizar no currículo
│   │   ├── ErrorMessage.jsx       # Componente padronizado para alertas e erros
│   │   ├── HistoryItemCard.jsx    # Cartão individual de resumo de uma análise no histórico
│   │   ├── HistoryList.jsx        # Lista que renderiza os vários cartões do histórico
│   │   ├── Loader.jsx             # Indicador visual de carregamento (spinner/loading)
│   │   ├── Navbar.jsx             # Barra de navegação principal (links e estado da sessão)
│   │   ├── ProtectedRoute.jsx     # Wrapper que bloqueia rotas a utilizadores não autenticados
│   │   └── ResumeForm.jsx         # Formulário de submissão dos dados do currículo
│   │
│   ├── context/                   # Gestão de estado global de autenticação
│   │   ├── AuthContext.js         # Criação do contexto de autenticação
│   │   ├── AuthProvider.jsx       # Provedor que envolve a app e disponibiliza dados do utilizador
│   │   └── useAuth.js             # Hook personalizado para consumir o contexto facilmente
│   │
│   ├── pages/                     # Vistas correspondentes às rotas da aplicação
│   │   ├── HomePage.jsx           # Página inicial / apresentação da plataforma
│   │   ├── LoginPage.jsx          # Página de início de sessão
│   │   ├── RegisterPage.jsx       # Página de criação de conta
│   │   ├── AnalyzeResumePage.jsx  # Página principal onde o utilizador submete e analisa o CV
│   │   ├── HistoryPage.jsx        # Página com a listagem de todas as análises guardadas
│   │   ├── HistoryDetailsPage.jsx # Página com a visualização completa de uma análise específica
│   │   └── NotFoundPage.jsx       # Página de erro 404 para URLs inválidos
│   │
│   ├── services/                  # Lógica de integração com APIs e serviços externos
│   │   ├── firebase.js            # Inicialização e configuração da instância do Firebase
│   │   ├── authService.js         # Funções de login, registo, logout e observação de sessão
│   │   ├── deepseekService.js     # Comunicação com a API da DeepSeek e tratamento das respostas
│   │   ├── historyService.js      # Operações CRUD (guardar, listar, obter) do histórico no Firebase
│   │   └── profileService.js      # Operações de leitura e atualização do perfil do utilizador
│   │
│   ├── App.jsx                    # Definição das rotas, layout base e integração com AuthProvider
│   ├── index.css                  # Estilos globais da aplicação
│   └── main.jsx                   # Ponto de entrada que monta o React no DOM
│
├── .env.local                     # Variáveis de ambiente sensíveis (chaves de API)
├── .gitignore                     # Ficheiros e pastas ignorados pelo Git (ex: node_modules, .env.local)
└── eslint.config.js               # Regras de linting para manter a consistência do código
```

---

## Fluxo de Utilização

1. **Acesso e Autenticação:** O utilizador acede à `HomePage` e cria uma conta em `RegisterPage` (ou entra em `LoginPage`). O `AuthProvider` atualiza o estado global da sessão.
2. **Submissão do Currículo:** Ao navegar para `AnalyzeResumePage` (protegida por `ProtectedRoute`), o utilizador preenche o `ResumeForm` e escolhe o tipo de análise em `AnalysisTypeSelect`.
3. **Processamento com IA:** O pedido é enviado através do `deepseekService`. Enquanto aguarda resposta, o `Loader` é exibido; em caso de falha, o `ErrorMessage` informa o utilizador.
4. **Visualização e Gravação:** O resultado surge em `AnalysisResultBox` e é automaticamente registado pelo `historyService` no Firebase.
5. **Consulta Posterior:** A qualquer momento, o utilizador pode aceder a `HistoryPage` para rever análises anteriores e abrir `HistoryDetailsPage` para ler o relatório completo.

---

## Pré-requisitos

Antes de começar, garante que tens instalado no teu ambiente:
- **Node.js** (versão 18 ou superior recomendada)
- **npm** (incluído com o Node.js) ou **yarn**
- Uma conta no [Firebase Console](https://console.firebase.google.com/) com um projeto criado (Authentication e Firestore/Database ativados)
- Uma chave de API válida na [Plataforma DeepSeek](https://platform.deepseek.com/)

---

## Instalação e Configuração Passo a Passo

### 1. Clonar o repositório
```bash
git clone <url-do-teu-repositorio>
cd assistente-carreira
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Configurar as variáveis de ambiente
Na raiz do projeto, cria (ou edita) o ficheiro `.env.local` e adiciona as tuas credenciais. *(Nota: Se estiveres a usar Vite, mantém o prefixo `VITE_`; caso uses Create React App, substitui por `REACT_APP_`).*

```env
# Configurações do Firebase
VITE_FIREBASE_API_KEY=coloca_aqui_a_tua_api_key
VITE_FIREBASE_AUTH_DOMAIN=coloca_aqui_o_teu_auth_domain
VITE_FIREBASE_PROJECT_ID=coloca_aqui_o_teu_project_id
VITE_FIREBASE_STORAGE_BUCKET=coloca_aqui_o_teu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=coloca_aqui_o_teu_sender_id
VITE_FIREBASE_APP_ID=coloca_aqui_o_teu_app_id

# Configuração da API DeepSeek
VITE_DEEPSEEK_API_KEY=coloca_aqui_a_tua_chave_deepseek
```

### 4. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
A aplicação ficará disponível no endereço local indicado no terminal (habitualmente `http://localhost:5173`).

---

## Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local em modo de desenvolvimento com hot-reload. |
| `npm run build` | Compila e otimiza a aplicação para produção na pasta `dist/`. |
| `npm run preview` | Pré-visualiza localmente a versão gerada pelo build de produção. |
| `npm run lint` | Analisa o código à procura de erros de sintaxe ou estilo com o ESLint. |

---

## Boas Práticas e Segurança

- **Nunca faças commit do ficheiro `.env.local`:** Certifica-te de que o `.env.local` está listado no `.gitignore` para não expor as tuas chaves da API da DeepSeek ou do Firebase em repositórios públicos.
- **Regras de Segurança no Firebase:** Configura as regras do Firestore/Database para garantir que cada utilizador autenticado apenas consiga ler e escrever os seus próprios registos de histórico e perfil.

---

## Licença

Este projeto está sob a licença **MIT**. Consulta o ficheiro `LICENSE` para mais detalhes (ou adapta conforme necessário).
