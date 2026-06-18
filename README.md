# Vestibulando do Amazonas

Plataforma web gratuita e acessível para estudantes de baixa renda do Amazonas se prepararem para vestibulares (UEA, UFAM, ENEM, IFAM).

**Status:** ✅ 11 sprints concluídas — versão 0.1.0  
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Prisma · NextAuth · Zustand  
**Licença:** Privado — trabalho acadêmico da UFAM (Instituto de Computação)

---

## Contexto do Projeto

O **Vestibulando do Amazonas** nasceu para resolver um problema real de milhares de estudantes amazonenses: a dificuldade de acesso a materiais de qualidade para vestibulares regionais. Cursinhos presenciais são caros, plataformas nacionais ignoram conteúdos específicos da Amazônia, e o consumo de dados móveis é uma barreira crítica na região.

O projeto foi desenvolvido como trabalho da disciplina de **TEES (Tópicos Especiais em Engenharia de Software)** do **Instituto de Computação da UFAM**, seguindo uma metodologia ágil com foco em requisitos funcionais e não funcionais extraídos de uma persona realista.

### Equipe

| Membro | Papel |
|---|---|
| Felipe Amaral de Medeiros | Desenvolvimento |
| João Victor Teixeira Tavares | Desenvolvimento |
| Mággila Rayanne da Silva Holanda | Desenvolvimento |

### Objetivos

- Oferecer banco de questões comentadas organizadas por vestibular
- Simuladores cronometrados com correção automática
- Conteúdo funcional **sem necessidade de cadastro** (FR21)
- Experiência mobile-first com consumo reduzido de dados
- Funcionalidade offline para matérias baixadas

---

## Personas, Épicos e Histórias

### Persona: Carlos Santos

**Idade:** 27 anos  
**Profissão:** Balconista em Manaus  
**Objetivo:** Cursar Administração na UEA  
**Escolaridade:** Ensino médio completo, estuda por plataformas gratuitas  
**Dispositivos:** Smartphone Android (principal), notebook básico, computadores de biblioteca pública

**Dores:**
- Não consegue competir com alunos de cursinhos pagos
- Inseguro sobre o que estudar para UEA/UFAM/ENEM
- Plataformas existentes consomem muitos dados móveis e têm anúncios excessivos
- Conteúdo desorganizado e sem recorte regional

**Preferências:**
- Navegação simples e carregamento rápido
- Organização clara por disciplina e vestibular
- Resoluções comentadas — aprender com os erros
- Simulados com tempo real e estatísticas de desempenho
- Conteúdo visual + textual, videoaulas curtas

### Épicos

| ID | Épico | Descrição |
|---|---|---|
| E1 | Banco de Questões | Questões organizadas por vestibular, disciplina e assunto, com resolução comentada e tag de conteúdo amazônico |
| E2 | Simulados | Simulados cronometrados com tempo oficial, correção automática, gráfico de desempenho e criação personalizada |
| E3 | Dashboard de Desempenho | Acompanhamento visual do progresso por disciplina e vestibular |
| E4 | Calendário de Vestibulares | Calendário interativo com datas de inscrição, prova e resultado por vestibular |
| E5 | Materiais de Estudo | Resumos textuais e videoaulas organizados por disciplina |
| E6 | Comunidade | Fórum de dúvidas com postagem anônima opcional |
| E7 | Notícias e Editais | Feed com novidades sobre processos seletivos do Amazonas |
| E8 | Acessibilidade e Performance | PWA com cache-first, modo offline, layout responsivo e baixo consumo de dados |

### Histórias de Usuário (seleção)

| ID | História | Épico |
|---|---|---|
| US01 | Como estudante, quero filtrar questões por vestibular e disciplina para focar no que cai na minha prova | E1 |
| US02 | Como estudante, quero ver a resolução comentada de cada questão para entender meu erro | E1 |
| US03 | Como estudante, quero identificar questões sobre a Amazônia para me preparar para o conteúdo regional | E1 |
| US04 | Como estudante, quero fazer um simulado com cronômetro oficial para treinar gestão de tempo | E2 |
| US05 | Como estudante, quero ver meu desempenho em gráficos após o simulado para saber onde errar mais | E2 |
| US06 | Como estudante, quero criar simulados personalizados com minhas disciplinas fracas | E2 |
| US07 | Como estudante, quero ver meu histórico de acertos por disciplina para acompanhar evolução | E3 |
| US08 | Como estudante, quero consultar um calendário com datas de vestibular para não perder prazos | E4 |
| US09 | Como estudante, quero ler resumos e assistir videoaulas curtas para revisar conteúdos | E5 |
| US10 | Como estudante, quero baixar materiais para estudar offline no ônibus | E5 |
| US11 | Como estudante, quero tirar dúvidas no fórum anonimamente para não me expor | E6 |
| US12 | Como estudante, quero acessar todo o conteúdo sem precisar me cadastrar | E8 |
| US13 | Como estudante, quero que o site funcione bem no meu celular com internet lenta | E8 |
| US14 | Como estudante, quero um tour guiado na primeira visita para aprender a usar a plataforma | E8 |

### Requisitos Funcionais (25)

| ID | Descrição | Prioridade |
|---|---|---|
| FR1 | Questões organizadas por vestibular (UEA, UFAM, ENEM, IFAM, militar) | Alta |
| FR2 | Resoluções comentadas para cada questão | Alta |
| FR3 | Simulados cronometrados com tempo oficial do exame | Alta |
| FR4 | Estatísticas de desempenho por disciplina ao final de cada simulado | Alta |
| FR5 | Acompanhamento de desempenho ao longo do tempo | Média |
| FR6 | Calendário atualizado com datas de prova, inscrições e resultados | Alta |
| FR7 | Alertas automáticos sobre datas importantes | Alta |
| FR8 | Acesso rápido a simulados, questões e calendário pela home | Alta |
| FR9 | Modo de baixo consumo de dados | Alta |
| FR10 | Download de materiais para acesso offline | Alta |
| FR11 | Conteúdo organizado por disciplina e vestibular | Alta |
| FR12 | Resumos textuais por disciplina | Média |
| FR13 | Videoaulas curtas | Média |
| FR14 | Gráficos visuais de desempenho | Média |
| FR15 | Simulados personalizáveis baseados em áreas fracas | Média |
| FR16 | Cronograma de estudos personalizado | Média |
| FR17 | Sugestões automáticas de estudo baseadas na rotina | Baixa |
| FR18 | Comunidade de estudantes para perguntas e respostas | Média |
| FR19 | Opção de postagem anônima | Média |
| FR20 | Tour guiado para novos usuários | Média |
| FR21 | Conteúdo principal acessível sem cadastro | Alta |
| FR22 | Busca por disciplina, vestibular e assunto | Média |
| FR23 | Destaque para conteúdo da região Amazônica | Alta |
| FR24 | Feed de notícias e editais sobre processos seletivos do Amazonas | Média |
| FR25 | Layout responsivo mobile-first | Alta |

### Requisitos Não Funcionais (15)

| ID | Descrição | Prioridade |
|---|---|---|
| NFR1 | Páginas carregam em ≤3s em 3G | Alta |
| NFR2 | ≤2MB de dados por sessão média | Alta |
| NFR3 | 99% de uptime mensal | Média |
| NFR4 | Totalmente responsivo (smartphones, notebooks, computadores públicos) | Alta |
| NFR5 | Funcionalidades principais em ≤3 interações pela home | Alta |
| NFR6 | ≥90% de sucesso em testes de usabilidade | Média |
| NFR7 | ≤2s de resposta para questões individuais | Alta |
| NFR8 | Interface limpa com baixa densidade de informação | Alta |
| NFR9 | Máximo 1 banner discreto por página | Média |
| NFR10 | <5% de falha em conexões instáveis para conteúdo textual | Alta |
| NFR11 | Materiais offline compatíveis com Android e notebooks básicos | Alta |
| NFR12 | ≥85% de compreensão das funcionalidades sem tutorial | Média |
| NFR13 | Contraste e legibilidade adequados para leitura em mobile | Média |
| NFR14 | Vídeos reproduzem em qualidade reduzida para conexões lentas | Alta |
| NFR15 | Navegação consistente entre mobile e desktop | Média |

---

## Arquitetura do Sistema

### Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 14.2 (App Router) |
| Linguagem | TypeScript 5.8 |
| Estilização | Tailwind CSS 3.4 |
| ORM | Prisma 6.5 |
| Banco | SQLite (dev) / PostgreSQL (produção) |
| Autenticação | NextAuth 4 + Prisma Adapter |
| Estado | Zustand 5 |
| Cache | Service Worker (cache-first) |
| Fonte | Inter (next/font, display swap) |

### Modelo de Dados (14 tabelas)

```
Vestibular (1:N) → Disciplina (1:N) → Assunto
Vestibular (1:N) → Questao
Vestibular (1:N) → CalendarioEvento
Disciplina (1:N) → Questao
Disciplina (1:N) → Resumo
Assunto (1:N) → Questao
Usuario (1:N) → Tentativa
Usuario (1:N) → SimuladoRealizado
Usuario (1:N) → Post
Usuario (1:N) → Cronograma
Simulado (N:N) → Questao (via SimuladoQuestao)
Post (1:N) → Resposta
```

### Fluxo de Navegação

```
Home (atalhos)
├── Questões → [filtros] → QuestãoIndividual
├── Simulados → [novo] → Realizar → Resultado → Revisão
├── Calendário → [eventos por tipo]
├── Materiais → Disciplina → [resumos + videoaulas]
├── Notícias
├── Comunidade → Post → [responder]
└── Perfil → Dashboard → Cronograma
```

---

## Como Executar o Projeto

### Pré-requisitos

- Node.js 18+ (recomendado 20 LTS)
- npm 9+

### 1. Clone e instale

```bash
git clone <url-do-repositorio>
cd vestibulandoProjects
npm install
```

### 2. Configure o ambiente

```bash
cp .env.example .env
```

O arquivo `.env.example` já contém valores padrão funcionais para desenvolvimento:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Prepare o banco de dados

```bash
npx prisma generate
npx prisma db push
```

### 4. Popule com dados iniciais

```bash
npx tsx prisma/seed.ts
```

O seed cria: 4 vestibulares, 5 disciplinas, 5 assuntos, 6 questões, 1 simulado, 6 eventos no calendário, 2 resumos e 2 notícias.

### 5. Inicie o servidor

```bash
npm run dev
```

Acesse em [http://localhost:3000](http://localhost:3000)

### Comandos úteis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (com hot reload) |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | Verificação de lint |
| `npx prisma studio` | Interface gráfica do banco de dados |
| `npx prisma db push` | Sincronizar schema com o banco |
| `npx tsx prisma/seed.ts` | Popular o banco com dados de exemplo |
| `rm -rf .next && npm run dev` | Resetar cache do Next.js |

---

## Instruções de Uso do Projeto

### Navegação Principal

A plataforma é totalmente navegável **sem cadastro** (FR21). Apenas funcionalidades que exigem persistência de dados por usuário (cronograma, desempenho, fórum) se beneficiam do login.

#### Home (`/`)
Atalhos rápidos para as 6 seções principais: Questões, Simulados, Calendário, Materiais, Notícias e Comunidade. Na primeira visita, um **tour guiado de 6 passos** é exibido automaticamente.

#### Banco de Questões (`/questoes`)
- Filtros por **vestibular** (UEA, UFAM, ENEM, IFAM), **disciplina**, **busca textual** e **conteúdo regional** (tag Amazônia)
- Cada questão exibe enunciado, alternativas e, ao clicar, a **resolução comentada** (FR2)
- Questões com tag `regional` são destacadas visualmente (FR23)

#### Simulados (`/simulados`)
- **Simulados oficiais**: lista de simulados pré-criados com tempo oficial do exame
- **Simulado personalizado** (FR15): selecione disciplinas específicas para focar em áreas fracas
- **Ao realizar**: cronômetro regressivo com pausa e barra de progresso
- **Resultado**: nota, gráfico de acertos por disciplina, tempo usado
- **Revisão**: todas as questões com respostas marcadas e resoluções comentadas

#### Calendário (`/calendario`)
- Visualização mensal interativa
- Eventos coloridos por tipo: inscrições 📋, provas ✏️, resultados 📊
- Dados de vestibulares UEA, UFAM, ENEM e IFAM

#### Materiais (`/materiais`)
- Lista de disciplinas com resumos recentes
- Cada disciplina contém **resumos em markdown** e links para **videoaulas** curtas
- Botão **Download** para salvar materiais offline (FR10)

#### Notícias (`/noticias`)
- Feed com novidades sobre editais, inscrições e resultados
- Focado em processos seletivos do Amazonas (FR24)

#### Comunidade (`/comunidade`)
- Fórum de dúvidas com listagem de posts
- Criar pergunta com opção de **anonimato** (FR19)
- Responder a posts existentes

#### Perfil (`/perfil`)
- **Dashboard** com gráficos de barras de desempenho por disciplina e por vestibular
- **Cronograma de estudos** semanal personalizável (FR16)

### Funcionalidades Transversais

- **PWA**: Ao acessar no celular, o navegador pergunta se deseja "Adicionar à tela inicial" — o app funciona como um aplicativo nativo
- **Modo Offline**: A página de Service Worker faz cache-first das rotas principais. Conteúdos baixados via Download ficam disponíveis sem internet
- **Responsivo**: Layout adaptável a smartphones, tablets e desktops (FR25)
- **Acessibilidade**: Bootstrap mínimo com contraste adequado e navegação consistente (NFR13, NFR15)

### Reset do Banco de Dados

Para recomeçar com dados limpos:

```bash
rm prisma/dev.db
npx prisma db push
npx tsx prisma/seed.ts
```

---

## APIs

| Rota | Métodos | Descrição |
|---|---|---|
| `/api/auth/[...nextauth]` | GET, POST | Autenticação NextAuth |
| `/api/questoes` | GET, POST | Listar/criar questões (com filtros) |
| `/api/simulados` | GET, POST | Listar/criar simulados |
| `/api/simulados/[id]/responder` | POST | Submeter respostas e obter correção |
| `/api/comunidade` | POST | Criar post no fórum |
| `/api/comunidade/[id]/responder` | POST | Responder a um post |
| `/api/desempenho` | GET | Estatísticas de desempenho do usuário |

---

## Próximos Passos

- Autenticação real (Google/email via NextAuth)
- Popular banco com questões reais de UEA, UFAM e ENEM
- Paginação nas listagens
- Testes E2E com Playwright
- Deploy na Vercel

---

> Projeto acadêmico desenvolvido para a disciplina TEES — Instituto de Computação — UFAM, 2025/2026.
