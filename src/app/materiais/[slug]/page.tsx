import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface MateriaPageProps {
  params: { slug: string }
}

export default async function MateriaPage({ params }: MateriaPageProps) {
  const nomeDisciplina = params.slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

  const disciplina = await prisma.disciplina.findFirst({
    where: { nome: nomeDisciplina },
    include: {
      resumos: { orderBy: { createdAt: 'desc' } },
      assuntos: true,
      _count: { select: { questoes: true } },
    },
  })

  if (!disciplina) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/materiais" className="text-sm text-primary-600 hover:text-primary-700 mb-4 inline-block">
        &larr; Voltar para Materiais
      </Link>

      <h1 className="text-2xl font-bold text-gray-900">{disciplina.nome}</h1>
      <p className="mt-2 text-gray-600">{disciplina._count.questoes} questões disponíveis</p>

      {disciplina.assuntos.length > 0 && (
        <section className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900">Assuntos</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {disciplina.assuntos.map((a) => (
              <Link
                key={a.id}
                href={`/questoes?disciplina=${disciplina.nome}&assunto=${a.nome}`}
                className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600 hover:border-gray-300 hover:text-gray-900"
              >
                {a.nome}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Resumos</h2>
        <div className="mt-3 space-y-3">
          {disciplina.resumos.length === 0 && (
            <p className="text-sm text-gray-400">Nenhum resumo disponível ainda.</p>
          )}
          {disciplina.resumos.map((resumo) => (
            <div key={resumo.id} className="card">
              <h3 className="font-medium text-gray-900">{resumo.titulo}</h3>
              <div className="mt-2 prose prose-sm max-w-none text-gray-600">
                {resumo.conteudo}
              </div>
              {resumo.videoUrl && (
                <a
                  href={resumo.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-3 inline-flex items-center gap-2 text-sm"
                >
                  ▶ Assistir Videoaula
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
