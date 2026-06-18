import Link from 'next/link'
import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'

export default async function ComunidadePage() {
  const posts = await prisma.post.findMany({
    include: { _count: { select: { respostas: true } } },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Comunidade</h1>
          <p className="mt-2 text-gray-600">Tire dúvidas e troque experiências com outros vestibulandos.</p>
        </div>
        <Link href="/comunidade/novo" className="btn-primary">
          Nova Pergunta
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {posts.length === 0 && (
          <p className="text-sm text-gray-400">Nenhuma pergunta ainda. Seja o primeiro!</p>
        )}
        {posts.map((post) => (
          <Link key={post.id} href={`/comunidade/${post.id}`} className="card block">
            <h2 className="font-medium text-gray-900">
              {post.titulo || 'Sem título'}
            </h2>
            <p className="mt-1 text-sm text-gray-600 line-clamp-2">{post.conteudo}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
              <span>{formatDate(post.createdAt)}</span>
              <span>{post._count.respostas} respostas</span>
              {post.anonimo && <span>Anônimo</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
