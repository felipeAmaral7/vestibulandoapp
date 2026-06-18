import Link from 'next/link'
import { prisma } from '@/lib/db'

export default async function MateriaisPage() {
  const disciplinas = await prisma.disciplina.findMany({
    include: { _count: { select: { resumos: true } } },
  })
  const resumos = await prisma.resumo.findMany({
    include: { disciplina: true },
    orderBy: { createdAt: 'desc' },
    take: 10,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Materiais de Estudo</h1>
      <p className="mt-2 text-gray-600">Resumos e videoaulas organizados por disciplina.</p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Disciplinas</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplinas.map((d) => (
            <Link key={d.id} href={`/materiais/${d.nome.toLowerCase().replace(/\s+/g, '-')}`} className="card">
              <h3 className="font-semibold text-gray-900">{d.nome}</h3>
              <p className="mt-1 text-xs text-gray-400">{d._count.resumos} resumos</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Últimos Resumos</h2>
        <div className="mt-3 space-y-3">
          {resumos.length === 0 && <p className="text-sm text-gray-400">Nenhum resumo cadastrado ainda.</p>}
          {resumos.map((r) => (
            <div key={r.id} className="card">
              <h3 className="font-medium text-gray-900">{r.titulo}</h3>
              <p className="mt-1 text-xs text-gray-500">{r.disciplina.nome}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
