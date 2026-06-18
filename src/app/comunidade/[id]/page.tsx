import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

interface PostPageProps {
  params: { id: string }
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: {
      respostas: { orderBy: { createdAt: 'asc' } },
    },
  })

  if (!post) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/comunidade" className="text-sm text-primary-600 hover:text-primary-700 mb-4 inline-block">
        &larr; Voltar para Comunidade
      </Link>

      <div className="card">
        <h1 className="text-xl font-bold text-gray-900">{post.titulo || 'Pergunta'}</h1>
        <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
          <span>{post.anonimo ? 'Anônimo' : 'Usuário'}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <p className="mt-4 text-gray-700">{post.conteudo}</p>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">
          Respostas ({post.respostas.length})
        </h2>

        <div className="mt-4 space-y-3">
          {post.respostas.length === 0 && (
            <p className="text-sm text-gray-400">Nenhuma resposta ainda. Seja o primeiro a responder!</p>
          )}
          {post.respostas.map((resposta) => (
            <div key={resposta.id} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <p className="text-sm text-gray-700">{resposta.conteudo}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                <span>{resposta.anonimo ? 'Anônimo' : 'Usuário'}</span>
                <span>{formatDate(resposta.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>

        <form
          action={`/api/comunidade/${post.id}/responder`}
          method="POST"
          className="mt-6 space-y-3"
        >
          <textarea
            name="conteudo"
            className="input-field min-h-[100px]"
            placeholder="Escreva sua resposta..."
            required
          />
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" name="anonimo" defaultChecked className="rounded border-gray-300" />
            Responder anonimamente
          </label>
          <button type="submit" className="btn-primary">Responder</button>
        </form>
      </section>
    </div>
  )
}
