'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NovoPostPage() {
  const router = useRouter()
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [anonimo, setAnonimo] = useState(true)
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setEnviando(true)
    const res = await fetch('/api/comunidade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, conteudo, anonimo }),
    })
    if (res.ok) {
      router.push('/comunidade')
    } else {
      setEnviando(false)
      alert('Erro ao publicar. Tente novamente.')
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Nova Pergunta</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium text-gray-700">Título</label>
          <input
            id="titulo"
            type="text"
            className="input-field mt-1"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Dúvida sobre matemática básica"
          />
        </div>
        <div>
          <label htmlFor="conteudo" className="block text-sm font-medium text-gray-700">Pergunta</label>
          <textarea
            id="conteudo"
            className="input-field mt-1 min-h-[120px]"
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value)}
            placeholder="Descreva sua dúvida..."
            required
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={anonimo}
            onChange={(e) => setAnonimo(e.target.checked)}
            className="rounded border-gray-300"
          />
          Publicar anonimamente
        </label>
        <button type="submit" disabled={enviando || !conteudo} className="btn-primary">
          {enviando ? 'Enviando...' : 'Publicar'}
        </button>
      </form>
    </div>
  )
}
