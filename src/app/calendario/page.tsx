import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'
import { CalendarioGrid } from '@/components/calendario/CalendarioGrid'

export default async function CalendarioPage() {
  const eventos = await prisma.calendarioEvento.findMany({
    include: { vestibular: true },
    orderBy: { data: 'asc' },
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Calendário de Vestibulares</h1>
      <p className="mt-2 text-gray-600">Datas de inscrição, provas e divulgação de resultados.</p>

      <div className="mt-8">
        <CalendarioGrid eventos={eventos as any} />
      </div>

      <div className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">Todos os Eventos</h2>
        {eventos.length === 0 && (
          <p className="text-sm text-gray-400">Nenhum evento cadastrado ainda.</p>
        )}
        {eventos.map((evento) => (
          <div key={evento.id} className="card flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-700">
              {new Date(evento.data).getDate()}/{new Date(evento.data).getMonth() + 1}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{evento.descricao}</h3>
              <p className="text-xs text-gray-500">{evento.vestibular.sigla} — {formatDate(evento.data)}</p>
            </div>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {evento.tipo === 'inscricao' ? 'Inscrição' : evento.tipo === 'prova' ? 'Prova' : 'Resultado'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
