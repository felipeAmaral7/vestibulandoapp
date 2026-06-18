import { prisma } from '@/lib/db'
import { FiltrosQuestoes } from '@/components/questoes/FiltrosQuestoes'
import { QuestaoCard } from '@/components/questoes/QuestaoCard'
import { SearchBar } from '@/components/shared/SearchBar'

interface QuestoesPageProps {
  searchParams: { [key: string]: string | undefined }
}

export default async function QuestoesPage({ searchParams }: QuestoesPageProps) {
  const vestibular = searchParams.vestibular
  const disciplina = searchParams.disciplina
  const busca = searchParams.busca
  const regional = searchParams.regional
  const page = parseInt(searchParams.page || '1')
  const limit = 10

  const where: Record<string, unknown> = {}

  if (vestibular) {
    where.vestibular = { sigla: vestibular.toUpperCase() }
  }
  if (disciplina) {
    where.disciplina = { nome: disciplina }
  }
  if (regional === 'true') {
    where.regional = true
  }
  if (busca) {
    where.OR = [
      { enunciado: { contains: busca } },
      { resolucao: { contains: busca } },
    ]
  }

  const [questoes, total, vestibulares, disciplinas] = await Promise.all([
    prisma.questao.findMany({
      where: where as any,
      include: {
        vestibular: { select: { sigla: true, nome: true } },
        disciplina: { select: { nome: true } },
        assunto: { select: { nome: true } },
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { ano: 'desc' },
    }),
    prisma.questao.count({ where: where as any }),
    prisma.vestibular.findMany({ select: { sigla: true, nome: true } }),
    prisma.disciplina.findMany({ select: { nome: true } }),
  ])

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Banco de Questões</h1>
          <p className="mt-1 text-sm text-gray-500">{total} questões encontradas</p>
        </div>
        <SearchBar placeholder="Buscar questões..." basePath="/questoes" />
      </div>

      <div className="mt-6">
        <FiltrosQuestoes vestibulares={vestibulares} disciplinas={disciplinas} />
      </div>

      <div className="mt-6 space-y-4">
        {questoes.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-gray-200 p-12 text-center">
            <p className="text-gray-500">Nenhuma questão encontrada com esses filtros.</p>
          </div>
        )}
        {questoes.map((questao) => (
          <QuestaoCard key={questao.id} questao={questao as any} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/questoes?page=${p}${vestibular ? `&vestibular=${vestibular}` : ''}${disciplina ? `&disciplina=${disciplina}` : ''}${regional ? '&regional=true' : ''}`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                p === page
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
