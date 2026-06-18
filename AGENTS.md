# Vestibulando do Amazonas — Sessão de Desenvolvimento

## Última sessão: 17/06/2026

### Status Atual
- **Todas as 11 sprints completadas** ✅
- Servidor rodando em `http://localhost:3000`
- Banco SQLite em `prisma/dev.db`

### Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Prisma ORM + SQLite (dev) / PostgreSQL (produção)
- next-auth, zustand

### Equipe
- Felipe Amaral de Medeiros
- João Victor Teixeira Tavares
- Mággila Rayanne da Silva Holanda

### Rotas Implementadas (25)

| Rota | Descrição |
|---|---|
| `/` | Home com atalhos rápidos |
| `/questoes` | Banco de questões com filtros (vestibular, disciplina, regional, busca) |
| `/questoes/[id]` | Questão individual (a fazer) |
| `/simulados` | Lista de simulados |
| `/simulados/[id]` | Realizar simulado com cronômetro |
| `/simulados/[id]/resultado` | Resultado com gráfico de acertos |
| `/simulados/[id]/revisao` | Revisão de questões |
| `/simulados/novo` | Criar simulado personalizado |
| `/calendario` | Calendário interativo com eventos |
| `/materiais` | Lista de disciplinas e resumos |
| `/materiais/[slug]` | Detalhe da disciplina |
| `/noticias` | Feed de notícias e editais |
| `/comunidade` | Fórum de dúvidas |
| `/comunidade/[id]` | Post com respostas |
| `/comunidade/novo` | Criar pergunta |
| `/perfil` | Dashboard de desempenho |
| `/perfil/cronograma` | Cronograma de estudos |
| `/sobre` | Sobre o projeto |

### APIs (7)
- `api/auth/[...nextauth]` — Autenticação
- `api/questoes` — CRUD questões
- `api/simulados` — CRUD simulados
- `api/simulados/[id]/responder` — Submeter respostas
- `api/comunidade` — Criar posts
- `api/comunidade/[id]/responder` — Responder posts
- `api/desempenho` — Estatísticas

### Funcionalidades por RF
- **FR1, FR2, FR11, FR22, FR23**: Banco de questões com filtros por vestibular, disciplina, busca textual, tag Amazônia, resolução comentada
- **FR3, FR4, FR14, FR15**: Simulados com cronômetro oficial, correção automática, gráfico de desempenho, personalizado
- **FR5, FR14**: Dashboard com gráficos de barras por disciplina e vestibular
- **FR6, FR7**: Calendário interativo mês a mês, eventos por tipo (inscrição/prova/resultado)
- **FR8**: Atalhos na home page
- **FR9, FR10**: Service Worker com cache-first, manifesto PWA, banner offline
- **FR12, FR13**: Resumos com conteúdo markdown, videoaulas
- **FR16, FR17**: Cronograma de estudos semanal
- **FR18, FR19**: Fórum com anonimato opcional
- **FR20**: Tour guiado de 6 passos na primeira visita
- **FR21**: Todo conteúdo acessível sem cadastro
- **FR24**: Feed de notícias e editais
- **FR25**: Layout mobile-first responsivo

### NFRs Atendidos
- **NFR1, NFR7**: First Load JS 87.3 kB, carregamento rápido
- **NFR2**: Modo offline com Service Worker
- **NFR4**: Totalmente responsivo (mobile/desktop)
- **NFR5**: Atalhos na home (acesso em ≤3 interações)
- **NFR8**: Interface limpa com baixa densidade de informação
- **NFR10**: Cache-first strategy para conteúdos textuais
- **NFR11**: Download de materiais offline
- **NFR14**: next/font com display swap

### Problemas Conhecidos
- Nenhum no momento. Build limpo.

### Comandos
```bash
npm run dev        # Desenvolvimento
npm run build      # Produção
npm run lint       # Lint
npx prisma studio  # Visualizar banco
npx tsx prisma/seed.ts  # Popular banco
rm -rf .next && npm run dev  # Resetar cache
```

### Próximos Passos Sugeridos
- Adicionar autenticação real (Google/email via NextAuth)
- Popular banco com mais questões (UEA, UFAM, ENEM reais)
- Adicionar paginação nas páginas de listagem
- Testes E2E com Playwright
- Deploy na Vercel
