'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface QuestaoRevisao {
  id: string
  enunciado: string
  alternativas: Record<string, string>
  gabarito: string
  resolucao: string
  vestibular: string
  disciplina: string
}

export default function RevisaoPage() {
  const params = useParams()
  const [questoes, setQuestoes] = useState<QuestaoRevisao[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregar() {
      const res = await fetch(`/api/simulados?id=${params.id}`)
      const data = await res.json()
      setQuestoes(data.questoes)
      setCarregando(false)
    }
    carregar()
  }, [params.id])

  if (carregando) {
    return <div className="flex items-center justify-center py-16"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" /></div>
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Revisão do Simulado</h1>
        <Link href="/simulados" className="btn-secondary text-sm">Voltar</Link>
      </div>

      <div className="mt-6 space-y-6">
        {questoes.map((q, i) => {
          const alternativas = q.alternativas as Record<string, string>
          return (
            <div key={q.id} className="card">
              <div className="mb-3 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-primary-100 px-2 py-0.5 font-medium text-primary-700">
                  Questão {i + 1}
                </span>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">{q.vestibular}</span>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">{q.disciplina}</span>
              </div>

              <p className="text-gray-900">{q.enunciado}</p>

              <div className="mt-4 space-y-2">
                {Object.entries(alternativas).map(([letra, texto]) => {
                  const isGabarito = letra === q.gabarito
                  return (
                    <div
                      key={letra}
                      className={cn(
                        'flex items-start gap-3 rounded-lg border p-3 text-sm',
                        isGabarito && 'border-green-500 bg-green-50'
                      )}
                    >
                      <span className={cn(
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium',
                        isGabarito && 'bg-green-600 text-white',
                        !isGabarito && 'bg-gray-100 text-gray-600'
                      )}>
                        {letra.toUpperCase()}
                      </span>
                      <span className="pt-0.5">{texto}</span>
                      {isGabarito && <span className="ml-auto text-xs font-medium text-green-700">Gabarito</span>}
                    </div>
                  )
                })}
              </div>

              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-medium text-primary-600 hover:text-primary-700">
                  Ver Resolução Comentada
                </summary>
                <div className="mt-3 rounded-lg border border-primary-100 bg-primary-50 p-4 text-sm text-gray-700">
                  <p className="mb-1 font-medium text-primary-800">Resposta: {q.gabarito.toUpperCase()}</p>
                  <p>{q.resolucao}</p>
                </div>
              </details>
            </div>
          )
        })}
      </div>
    </div>
  )
}
