'use client'

import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'

interface Evento {
  id: string
  data: string
  descricao: string
  tipo: string
  vestibular: { sigla: string; nome: string }
}

interface CalendarioGridProps {
  eventos: Evento[]
}

export function CalendarioGrid({ eventos }: CalendarioGridProps) {
  const hoje = new Date()
  const [mes, setMes] = useState(hoje.getMonth())
  const [ano, setAno] = useState(hoje.getFullYear())

  const diasNoMes = new Date(ano, mes + 1, 0).getDate()
  const primeiroDia = new Date(ano, mes, 1).getDay()

  const eventosPorDia = useMemo(() => {
    const mapa: Record<string, Evento[]> = {}
    for (const e of eventos) {
      const dia = new Date(e.data).getDate().toString()
      if (!mapa[dia]) mapa[dia] = []
      mapa[dia].push(e)
    }
    return mapa
  }, [eventos])

  const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

  function mesAnterior() {
    if (mes === 0) { setMes(11); setAno(ano - 1) }
    else setMes(mes - 1)
  }

  function proximoMes() {
    if (mes === 11) { setMes(0); setAno(ano + 1) }
    else setMes(mes + 1)
  }

  const tipoCor: Record<string, string> = {
    inscricao: 'border-blue-400 bg-blue-50 text-blue-700',
    prova: 'border-red-400 bg-red-50 text-red-700',
    resultado: 'border-green-400 bg-green-50 text-green-700',
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <button onClick={mesAnterior} className="btn-secondary text-sm px-3 py-1">&lt; Anterior</button>
        <h2 className="text-lg font-semibold text-gray-900">{meses[mes]} {ano}</h2>
        <button onClick={proximoMes} className="btn-secondary text-sm px-3 py-1">Próximo &gt;</button>
      </div>

      <div className="grid grid-cols-7 gap-px rounded-lg border bg-gray-200 overflow-hidden">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
          <div key={d} className="bg-gray-50 p-2 text-center text-xs font-medium text-gray-500">
            {d}
          </div>
        ))}

        {Array.from({ length: primeiroDia }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-white p-2 min-h-[80px]" />
        ))}

        {Array.from({ length: diasNoMes }, (_, i) => i + 1).map((dia) => {
          const eventosDoDia = eventosPorDia[dia.toString()] || []
          const isHoje = dia === hoje.getDate() && mes === hoje.getMonth() && ano === hoje.getFullYear()
          return (
            <div key={dia} className={cn('bg-white p-1.5 min-h-[80px]', isHoje && 'ring-2 ring-primary-500 ring-inset')}>
              <span className={cn('text-xs font-medium', isHoje ? 'text-primary-700' : 'text-gray-700')}>
                {dia}
              </span>
              <div className="mt-1 space-y-0.5">
                {eventosDoDia.slice(0, 2).map((e) => (
                  <div key={e.id} className={cn('rounded border-l-2 px-1 py-0.5 text-[10px] leading-tight', tipoCor[e.tipo] || 'border-gray-300')}>
                    <span className="font-medium">{e.vestibular.sigla}</span>
                    <span className="block truncate">{e.descricao}</span>
                  </div>
                ))}
                {eventosDoDia.length > 2 && (
                  <span className="text-[10px] text-gray-400">+{eventosDoDia.length - 2} mais</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-600">
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-400" /> Inscrição
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-red-400" /> Prova
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400" /> Resultado
        </span>
      </div>
    </div>
  )
}
