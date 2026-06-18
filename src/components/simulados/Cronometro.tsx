'use client'

import { useEffect, useState, useCallback } from 'react'

interface CronometroProps {
  tempoTotal: number
  onTempoEsgotado: () => void
}

export function Cronometro({ tempoTotal, onTempoEsgotado }: CronometroProps) {
  const [tempoRestante, setTempoRestante] = useState(tempoTotal)
  const [rodando, setRodando] = useState(true)

  useEffect(() => {
    if (!rodando) return
    const interval = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setRodando(false)
          onTempoEsgotado()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [rodando, onTempoEsgotado])

  const formatarTempo = useCallback((segundos: number) => {
    const h = Math.floor(segundos / 3600)
    const m = Math.floor((segundos % 3600) / 60)
    const s = segundos % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }, [])

  const porcentagem = (tempoRestante / tempoTotal) * 100
  const cor = porcentagem > 50 ? 'bg-green-500' : porcentagem > 25 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="sticky top-16 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-mono font-bold tabular-nums">
            {formatarTempo(tempoRestante)}
          </span>
          <button
            onClick={() => setRodando(!rodando)}
            className="rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
          >
            {rodando ? 'Pausar' : 'Retomar'}
          </button>
        </div>
        <div className="h-2 w-32 overflow-hidden rounded-full bg-gray-200 sm:w-48">
          <div className={`h-full transition-all duration-1000 ${cor}`} style={{ width: `${porcentagem}%` }} />
        </div>
      </div>
    </div>
  )
}
