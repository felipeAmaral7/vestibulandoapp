import { prisma } from '@/lib/db'
import { GraficoBarras } from '@/components/graficos/GraficoBarras'

export default async function PerfilPage() {
  const [questoes, vestibulares, disciplinas, simuladosRealizados] = await Promise.all([
    prisma.questao.findMany({
      include: { disciplina: { select: { nome: true } } },
    }),
    prisma.vestibular.findMany({
      include: { _count: { select: { questoes: true } } },
    }),
    prisma.disciplina.findMany({
      include: { _count: { select: { questoes: true } } },
    }),
    prisma.simulado.findMany({
      include: { _count: { select: { questoes: true } } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
  ])

  const dadosQuestoes = disciplinas.map((d) => ({
    nome: d.nome,
    valor: d._count.questoes,
  }))

  const dadosVestibulares = vestibulares.map((v) => ({
    nome: v.sigla,
    valor: v._count.questoes,
  }))

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Meu Desempenho</h1>
      <p className="mt-2 text-gray-600">Acompanhe sua evolução nos estudos.</p>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-700">{questoes.length}</p>
          <p className="text-sm text-gray-500">Questões disponíveis</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-blue-600">{vestibulares.length}</p>
          <p className="text-sm text-gray-500">Vestibulares</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-amber-600">{disciplinas.length}</p>
          <p className="text-sm text-gray-500">Disciplinas</p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-semibold text-gray-900">Questões por Disciplina</h2>
          <GraficoBarras dados={dadosQuestoes} />
        </div>
        <div className="card">
          <h2 className="mb-4 font-semibold text-gray-900">Questões por Vestibular</h2>
          <GraficoBarras dados={dadosVestibulares} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Simulados Recentes</h2>
        <div className="space-y-3">
          {simuladosRealizados.length === 0 && (
            <p className="text-sm text-gray-400">Nenhum simulado realizado ainda.</p>
          )}
          {simuladosRealizados.map((s) => (
            <div key={s.id} className="card flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{s.titulo}</h3>
                <p className="text-xs text-gray-500">{s._count.questoes} questões</p>
              </div>
              <span className="text-xs text-gray-400">
                {new Date(s.createdAt).toLocaleDateString('pt-BR')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
