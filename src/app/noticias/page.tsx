import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'

export default async function NoticiasPage() {
  const noticias = await prisma.noticia.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Notícias e Editais</h1>
      <p className="mt-2 text-gray-600">Fique por dentro das novidades dos processos seletivos do Amazonas.</p>

      <div className="mt-8 space-y-4">
        {noticias.length === 0 && (
          <p className="text-sm text-gray-400">Nenhuma notícia cadastrada ainda.</p>
        )}
        {noticias.map((n) => (
          <article key={n.id} className="card">
            <h2 className="font-semibold text-gray-900">{n.titulo}</h2>
            <p className="mt-1 text-sm text-gray-600 line-clamp-2">{n.conteudo}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
              <span>{formatDate(n.createdAt)}</span>
              {n.fonte && <span>Fonte: {n.fonte}</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
