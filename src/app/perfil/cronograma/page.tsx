'use client'

import { useState } from 'react'

const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
const periodos = ['Manhã', 'Tarde', 'Noite']
const disciplinas = ['Linguagens', 'Matemática', 'Ciências da Natureza', 'Ciências Humanas', 'Redação']

export default function CronogramaPage() {
  const [cronograma, setCronograma] = useState<Record<string, Record<string, string>>>({})

  function setMateria(dia: string, periodo: string, materia: string) {
    setCronograma((prev) => ({
      ...prev,
      [dia]: { ...prev[dia], [periodo]: materia },
    }))
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Cronograma de Estudos</h1>
      <p className="mt-2 text-gray-600">Organize sua rotina de estudos por dia da semana.</p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-gray-200 bg-gray-50 p-2 text-left font-medium text-gray-700">Horário</th>
              {diasSemana.map((dia) => (
                <th key={dia} className="border border-gray-200 bg-gray-50 p-2 text-center font-medium text-gray-700">
                  {dia}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periodos.map((periodo) => (
              <tr key={periodo}>
                <td className="border border-gray-200 bg-gray-50 p-2 font-medium text-gray-600">{periodo}</td>
                {diasSemana.map((dia) => (
                  <td key={dia} className="border border-gray-200 p-1">
                    <select
                      className="w-full rounded border-0 bg-transparent p-1 text-xs focus:outline-none"
                      value={cronograma[dia]?.[periodo] || ''}
                      onChange={(e) => setMateria(dia, periodo, e.target.value)}
                    >
                      <option value="">—</option>
                      {disciplinas.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => alert('Cronograma salvo!')}
          className="btn-primary"
        >
          Salvar Cronograma
        </button>
        <button
          onClick={() => setCronograma({})}
          className="btn-secondary"
        >
          Limpar
        </button>
      </div>

      <p className="mt-4 text-xs text-gray-400">
        Dica: Alterne as disciplinas para manter um estudo equilibrado ao longo da semana.
      </p>
    </div>
  )
}
