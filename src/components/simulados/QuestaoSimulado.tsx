'use client'

import { cn } from '@/lib/utils'

interface QuestaoSimuladoProps {
  questao: {
    id: string
    enunciado: string
    alternativas: Record<string, string>
    numero: number
  }
  respostaSelecionada: string | null
  onResponder: (questaoId: string, resposta: string) => void
  respondida: boolean
}

export function QuestaoSimulado({ questao, respostaSelecionada, onResponder, respondida }: QuestaoSimuladoProps) {
  const alternativas = questao.alternativas as Record<string, string>

  return (
    <div className="card" id={`questao-${questao.numero}`}>
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
          {questao.numero}
        </span>
        {respondida && (
          <span className="text-xs text-green-600">✓ Respondida</span>
        )}
      </div>

      <p className="text-gray-900">{questao.enunciado}</p>

      <div className="mt-4 space-y-2">
        {Object.entries(alternativas).map(([letra, texto]) => (
          <button
            key={letra}
            onClick={() => onResponder(questao.id, letra)}
            className={cn(
              'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
              respostaSelecionada === letra
                ? 'border-primary-500 bg-primary-50 text-primary-800'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            )}
          >
            <span className={cn(
              'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium',
              respostaSelecionada === letra
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600'
            )}>
              {letra.toUpperCase()}
            </span>
            <span className="pt-0.5">{texto}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
