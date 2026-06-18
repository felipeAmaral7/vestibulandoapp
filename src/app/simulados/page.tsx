import Link from 'next/link'
import { prisma } from '@/lib/db'

export default async function SimuladosPage() {
  const simulados = await prisma.simulado.findMany({
    include: {
      _count: { select: { questoes: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Simulados</h1>
          <p className="mt-2 text-gray-600">Simule o dia da prova com tempo cronometrado e correção automática.</p>
        </div>
        <Link href="/simulados/novo" className="btn-primary">
          Novo Simulado
        </Link>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {simulados.map((s) => (
          <Link key={s.id} href={`/simulados/${s.id}`} className="card group">
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
              {s.titulo}
            </h3>
            <p className="mt-1 text-sm text-gray-500">{s._count.questoes} questões</p>
            <p className="mt-1 text-xs text-gray-400">
              {s.personalizado ? 'Personalizado' : 'Padrão'} • {new Date(s.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </Link>
        ))}
        {simulados.length === 0 && (
          <div className="col-span-full rounded-xl border-2 border-dashed border-gray-200 p-12 text-center">
            <p className="text-gray-500">Nenhum simulado disponível.</p>
            <Link href="/simulados/novo" className="btn-primary mt-4 inline-block">
              Criar primeiro simulado
            </Link>
          </div>
        )}
      </section>

      <section className="mt-12 rounded-xl bg-gradient-to-br from-primary-50 to-blue-50 p-6">
        <h2 className="text-lg font-semibold text-gray-900">Simulado Personalizado</h2>
        <p className="mt-1 text-sm text-gray-600">
          Crie um simulado focado nas disciplinas que você mais precisa praticar.
        </p>
        <Link href="/simulados/novo" className="btn-primary mt-4 inline-block">
          Criar Agora
        </Link>
      </section>
    </div>
  )
}
