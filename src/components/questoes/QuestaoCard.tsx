'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Questao {
  id: string
  enunciado: string
  alternativas: Record<string, string>
  gabarito: string
  resolucao: string
  ano: number
  regional: boolean
  vestibular: { sigla: string; nome: string }
  disciplina: { nome: string }
  assunto: { nome: string } | null
}

export function QuestaoCard({ questao }: { questao: Questao }) {
  const [resposta, setResposta] = useState<string | null>(null)
  const [mostrarResolucao, setMostrarResolucao] = useState(false)
  const alternativas = questao.alternativas as Record<string, string>

  function handleResponder(letra: string) {
    if (resposta) return
    setResposta(letra)
  }

  return (
    <div className={cn('card', resposta && (resposta === questao.gabarito ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'))}>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-primary-100 px-2 py-0.5 font-medium text-primary-700">
          {questao.vestibular.sigla} {questao.ano}
        </span>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">
          {questao.disciplina.nome}
        </span>
        {questao.assunto && (
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">
            {questao.assunto.nome}
          </span>
        )}
        {questao.regional && (
          <span className="rounded-full bg-amazon-100 px-2 py-0.5 text-amazon-700">
            Amazônia
          </span>
        )}
      </div>

      <p className="text-gray-900">{questao.enunciado}</p>

      <div className="mt-4 space-y-2">
        {Object.entries(alternativas).map(([letra, texto]) => {
          const isCorrect = resposta && letra === questao.gabarito
          const isWrong = resposta && letra === resposta && letra !== questao.gabarito

          return (
            <button
              key={letra}
              onClick={() => handleResponder(letra)}
              disabled={!!resposta}
              className={cn(
                'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
                isCorrect && 'border-green-500 bg-green-50 text-green-800',
                isWrong && 'border-red-500 bg-red-50 text-red-800',
                !resposta && 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
                resposta && !isCorrect && !isWrong && 'border-gray-200 opacity-60'
              )}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-600">
                {letra.toUpperCase()}
              </span>
              <span className="pt-0.5">{texto}</span>
            </button>
          )
        })}
      </div>

      {resposta && (
        <div className="mt-4">
          <button
            onClick={() => setMostrarResolucao(!mostrarResolucao)}
            className="text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            {mostrarResolucao ? 'Esconder Resolução' : 'Ver Resolução Comentada'}
          </button>
          {mostrarResolucao && (
            <div className="mt-3 rounded-lg border border-primary-100 bg-primary-50 p-4 text-sm text-gray-700">
              <p className="font-medium text-primary-800 mb-1">
                Resposta: {questao.gabarito.toUpperCase()}
              </p>
              <p>{questao.resolucao}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
