'use client'

import { useState, useCallback, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Cronometro } from '@/components/simulados/Cronometro'
import { QuestaoSimulado } from '@/components/simulados/QuestaoSimulado'

interface QuestaoData {
  id: string
  enunciado: string
  alternativas: Record<string, string>
  numero: number
}

export default function RealizarSimuladoPage() {
  const params = useParams()
  const router = useRouter()
  const [questoes, setQuestoes] = useState<QuestaoData[]>([])
  const [respostas, setRespostas] = useState<Record<string, string>>({})
  const [questaoAtual, setQuestaoAtual] = useState(0)
  const [finalizado, setFinalizado] = useState(false)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregar() {
      const res = await fetch(`/api/simulados?id=${params.id}`)
      const data = await res.json()
      setQuestoes(data.questoes.map((q: any, i: number) => ({
        id: q.id,
        enunciado: q.enunciado,
        alternativas: q.alternativas,
        numero: i + 1,
      })))
      setCarregando(false)
    }
    carregar()
  }, [params.id])

  const handleResponder = useCallback((questaoId: string, resposta: string) => {
    setRespostas((prev) => ({ ...prev, [questaoId]: resposta }))
  }, [])

  const handleTempoEsgotado = useCallback(() => {
    setFinalizado(true)
  }, [])

  const handleFinalizar = useCallback(async () => {
    setFinalizado(true)
    const res = await fetch(`/api/simulados/${params.id}/responder`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ respostas }),
    })
    const data = await res.json()
    router.push(`/simulados/${params.id}/resultado?acertos=${data.acertos}&total=${data.total}&tempo=${data.tempoUsado}`)
  }, [params.id, respostas, router])

  if (carregando) {
    return <div className="flex items-center justify-center py-16"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" /></div>
  }

  if (finalizado) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Simulado Finalizado!</h1>
        <p className="mt-2 text-gray-600">Calculando seu resultado...</p>
      </div>
    )
  }

  const questao = questoes[questaoAtual]
  if (!questao) return null

  const respondidas = Object.keys(respostas).length
  const tempoTotal = questoes.length * 180

  return (
    <div>
      <Cronometro tempoTotal={tempoTotal} onTempoEsgotado={handleTempoEsgotado} />

      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Questão {questaoAtual + 1} de {questoes.length} • {respondidas} respondidas
          </span>
          <button onClick={handleFinalizar} className="btn-primary text-sm">
            Finalizar Simulado
          </button>
        </div>

        <QuestaoSimulado
          questao={questao}
          respostaSelecionada={respostas[questao.id] || null}
          onResponder={handleResponder}
          respondida={!!respostas[questao.id]}
        />

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setQuestaoAtual((p) => Math.max(0, p - 1))}
            disabled={questaoAtual === 0}
            className="btn-secondary disabled:opacity-30"
          >
            Anterior
          </button>
          <div className="flex gap-1">
            {questoes.map((_, i) => (
              <button
                key={i}
                onClick={() => setQuestaoAtual(i)}
                className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors ${
                  i === questaoAtual
                    ? 'bg-primary-600 text-white'
                    : respostas[questoes[i].id]
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            onClick={() => setQuestaoAtual((p) => Math.min(questoes.length - 1, p + 1))}
            disabled={questaoAtual === questoes.length - 1}
            className="btn-secondary disabled:opacity-30"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  )
}
