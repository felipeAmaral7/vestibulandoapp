import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Vestibulares
  const vestibulares: Record<string, string> = {}
  for (const v of [
    { nome: 'Universidade do Estado do Amazonas', sigla: 'UEA' },
    { nome: 'Universidade Federal do Amazonas', sigla: 'UFAM' },
    { nome: 'Exame Nacional do Ensino Médio', sigla: 'ENEM' },
    { nome: 'Instituto Federal do Amazonas', sigla: 'IFAM' },
  ]) {
    const created = await prisma.vestibular.upsert({
      where: { sigla: v.sigla },
      update: {},
      create: v,
    })
    vestibulares[v.sigla] = created.id
  }

  // Disciplinas
  const disciplinas: Record<string, string> = {}
  for (const nome of [
    'Linguagens',
    'Matemática',
    'Ciências da Natureza',
    'Ciências Humanas',
    'Redação',
  ]) {
    let d = await prisma.disciplina.findFirst({ where: { nome } })
    if (!d) {
      d = await prisma.disciplina.create({ data: { nome } })
    }
    disciplinas[nome] = d.id
  }

  // Assuntos
  const assuntos: Record<string, string> = {}
  const assuntosData = [
    { nome: 'Ecologia', disciplina: 'Ciências da Natureza' },
    { nome: 'Geometria', disciplina: 'Matemática' },
    { nome: 'Literatura Brasileira', disciplina: 'Linguagens' },
    { nome: 'História do Brasil', disciplina: 'Ciências Humanas' },
    { nome: 'Amazônia', disciplina: 'Ciências Humanas' },
  ]
  for (const a of assuntosData) {
    const created = await prisma.assunto.create({
      data: { nome: a.nome, disciplinaId: disciplinas[a.disciplina] },
    })
    assuntos[a.nome] = created.id
  }

  // Questões
  const questoes = [
    {
      enunciado: 'A Floresta Amazônica desempenha um papel fundamental no equilíbrio climático global. Qual dos seguintes processos é diretamente responsável pela regulação do clima exercida pela Amazônia?',
      alternativas: {
        a: 'Produção de ozônio na estratosfera',
        b: 'Evapotranspiração e formação de rios voadores',
        c: 'Fixação de nitrogênio no solo',
        d: 'Absorção de radiação ultravioleta',
        e: 'Formação de aquíferos subterrâneos',
      },
      gabarito: 'b',
      resolucao: 'A evapotranspiração da Floresta Amazônica libera grande quantidade de vapor d\'água na atmosfera, formando os chamados "rios voadores" que influenciam o regime de chuvas em grande parte da América do Sul, incluindo as regiões Sudeste e Centro-Oeste do Brasil.',
      ano: 2024,
      vestibular: 'ENEM',
      disciplina: 'Ciências da Natureza',
      assunto: 'Ecologia',
      regional: true,
    },
    {
      enunciado: 'Durante o ciclo hidrológico na Amazônia, a água evapora do solo e das plantas, formando nuvens que posteriormente precipitam. Esse processo é conhecido como:',
      alternativas: {
        a: 'Sublimação',
        b: 'Condensação',
        c: 'Evapotranspiração',
        d: 'Infiltração',
        e: 'Assoreamento',
      },
      gabarito: 'c',
      resolucao: 'A evapotranspiração é o processo combinado de evaporação da água do solo e transpiração das plantas. Na Amazônia, esse processo é responsável por grande parte da umidade atmosférica da região.',
      ano: 2023,
      vestibular: 'UEA',
      disciplina: 'Ciências da Natureza',
      assunto: 'Ecologia',
      regional: true,
    },
    {
      enunciado: 'Em uma progressão aritmética, o primeiro termo é 5 e a razão é 3. Qual é o valor do décimo termo?',
      alternativas: {
        a: '29',
        b: '30',
        c: '32',
        d: '35',
        e: '38',
      },
      gabarito: 'c',
      resolucao: 'Em uma PA, o termo geral é dado por an = a1 + (n-1)r. Substituindo a1=5, n=10 e r=3: a10 = 5 + (10-1)×3 = 5 + 27 = 32.',
      ano: 2024,
      vestibular: 'ENEM',
      disciplina: 'Matemática',
      assunto: 'Geometria',
      regional: false,
    },
    {
      enunciado: 'A obra "O Cortiço", de Aluísio Azevedo, é um marco do Naturalismo brasileiro. Qual característica abaixo é típica dessa escola literária?',
      alternativas: {
        a: 'Idealização do amor romântico',
        b: 'Subjetivismo e escapismo',
        c: 'Determinismo biológico e social',
        d: 'Valorização da cultura clássica',
        e: 'Experimentalismo formal',
      },
      gabarito: 'c',
      resolucao: 'O Naturalismo caracteriza-se pelo determinismo, ou seja, a ideia de que o comportamento humano é determinado pelo meio, pela raça e pelo momento histórico. Em "O Cortiço", isso fica evidente na descrição do ambiente degradado que molda os personagens.',
      ano: 2023,
      vestibular: 'UFAM',
      disciplina: 'Linguagens',
      assunto: 'Literatura Brasileira',
      regional: false,
    },
    {
      enunciado: 'O período da história brasileira conhecido como "Ciclo da Borracha" (1879-1912) transformou profundamente a região amazônica. Qual das alternativas abaixo apresenta uma consequência desse período?',
      alternativas: {
        a: 'A construção de Brasília e a interiorização da capital',
        b: 'O desenvolvimento urbano de Manaus e Belém com construções como o Teatro Amazonas',
        c: 'A abolição da escravatura em 1888',
        d: 'A independência do Brasil em 1822',
        e: 'A criação da Zona Franca de Manaus',
      },
      gabarito: 'b',
      resolucao: 'O Ciclo da Borracha trouxe grande riqueza para a região amazônica, permitindo o desenvolvimento urbano de cidades como Manaus e Belém. O Teatro Amazonas, inaugurado em 1896, é um dos principais símbolos desse período de opulência.',
      ano: 2024,
      vestibular: 'UEA',
      disciplina: 'Ciências Humanas',
      assunto: 'Amazônia',
      regional: true,
    },
    {
      enunciado: 'Qual é a área de um círculo cujo raio mede 7 cm? (Considere π = 22/7)',
      alternativas: {
        a: '144 cm²',
        b: '154 cm²',
        c: '164 cm²',
        d: '174 cm²',
        e: '184 cm²',
      },
      gabarito: 'b',
      resolucao: 'A área do círculo é dada por A = πr². Substituindo r = 7 e π = 22/7: A = (22/7) × 49 = 22 × 7 = 154 cm².',
      ano: 2023,
      vestibular: 'IFAM',
      disciplina: 'Matemática',
      assunto: 'Geometria',
      regional: false,
    },
  ]

  for (const q of questoes) {
    await prisma.questao.create({
      data: {
        enunciado: q.enunciado,
        alternativas: q.alternativas,
        gabarito: q.gabarito,
        resolucao: q.resolucao,
        ano: q.ano,
        vestibularId: vestibulares[q.vestibular],
        disciplinaId: disciplinas[q.disciplina],
        assuntoId: assuntos[q.assunto] || null,
        regional: q.regional,
      },
    })
  }

  // Simulado
  const simulado = await prisma.simulado.create({
    data: {
      titulo: 'ENEM 2024 - Simulado Completo',
      personalizado: false,
    },
  })

  const todasQuestoes = await prisma.questao.findMany({ take: 4 })
  for (let i = 0; i < todasQuestoes.length; i++) {
    await prisma.simuladoQuestao.create({
      data: {
        simuladoId: simulado.id,
        questaoId: todasQuestoes[i].id,
        ordem: i + 1,
      },
    })
  }

  // Eventos no calendário
  const eventos = [
    { vestibular: 'ENEM', tipo: 'prova', data: '2025-11-02', descricao: 'Prova ENEM 2025 - 1º dia' },
    { vestibular: 'ENEM', tipo: 'prova', data: '2025-11-09', descricao: 'Prova ENEM 2025 - 2º dia' },
    { vestibular: 'UEA', tipo: 'inscricao', data: '2025-08-01', descricao: 'Inscrições UEA 2025' },
    { vestibular: 'UEA', tipo: 'prova', data: '2025-10-19', descricao: 'Prova UEA 2025' },
    { vestibular: 'UFAM', tipo: 'inscricao', data: '2026-01-15', descricao: 'Inscrições SISU 2026 para UFAM' },
    { vestibular: 'UFAM', tipo: 'resultado', data: '2026-02-15', descricao: 'Resultado SISU 2026' },
  ]

  for (const ev of eventos) {
    await prisma.calendarioEvento.create({
      data: {
        vestibularId: vestibulares[ev.vestibular],
        tipo: ev.tipo,
        data: new Date(ev.data),
        descricao: ev.descricao,
      },
    })
  }

  // Resumos
  const resumos = [
    {
      titulo: 'Ecologia Amazônica — Resumo',
      disciplina: 'Ciências da Natureza',
      conteudo: `A Amazônia é o maior bioma brasileiro, ocupando cerca de 49% do território nacional. Sua vegetação é caracterizada por:

• Floresta Amazônica (Floresta Latifoliada Equatorial) — densa, com árvores de grande porte
• Clima equatorial úmido — temperaturas elevadas e chuvas abundantes
• Biodiversidade — maior concentração de espécies do planeta
• Rios voadores — umidade transportada para outras regiões do Brasil
• Solo pobre em nutrientes — a maior parte dos nutrientes está na biomassa

Principais ameaças: desmatamento, queimadas, garimpo ilegal e mudanças climáticas.`,
      videoUrl: 'https://youtube.com/watch?v=example',
    },
    {
      titulo: 'Geometria Plana para Vestibulares',
      disciplina: 'Matemática',
      conteudo: `Geometria Plana é um dos tópicos mais cobrados nos vestibulares do Amazonas.

Fórmulas essenciais:
• Área do triângulo: A = (b × h) / 2
• Área do círculo: A = πr²
• Área do quadrado: A = l²
• Teorema de Pitágoras: a² = b² + c²
• Perímetro: soma de todos os lados`,
      videoUrl: null,
    },
  ]

  for (const r of resumos) {
    const d = await prisma.disciplina.findFirst({ where: { nome: r.disciplina } })
    if (d) {
      await prisma.resumo.create({
        data: {
          titulo: r.titulo,
          conteudo: r.conteudo,
          videoUrl: r.videoUrl,
          disciplinaId: d.id,
        },
      })
    }
  }

  // Notícias
  const noticias = [
    {
      titulo: 'UEA divulga calendário do vestibular 2025',
      conteudo: 'A Universidade do Estado do Amazonas (UEA) divulgou o calendário oficial do vestibular 2025. As inscrições ocorrem entre 1º de agosto e 15 de setembro. A prova será realizada no dia 19 de outubro.',
      fonte: 'UEA Oficial',
    },
    {
      titulo: 'ENEM 2025: datas confirmadas pelo MEC',
      conteudo: 'O Ministério da Educação confirmou as datas do ENEM 2025. As provas serão nos dias 2 e 9 de novembro. As inscrições acontecem em maio.',
      fonte: 'MEC',
    },
  ]

  for (const n of noticias) {
    await prisma.noticia.create({ data: n })
  }

  console.log('✅ Seed concluído com sucesso!')
  console.log(`📝 ${questoes.length} questões criadas`)
  console.log(`📅 ${eventos.length} eventos no calendário`)
  console.log(`📰 ${noticias.length} notícias`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
