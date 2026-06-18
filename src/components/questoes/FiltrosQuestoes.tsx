'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface FiltrosQuestoesProps {
  vestibulares: { sigla: string; nome: string }[]
  disciplinas: { nome: string }[]
}

export function FiltrosQuestoes({ vestibulares, disciplinas }: FiltrosQuestoesProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.set('page', '1')
    router.push(`/questoes?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap gap-3">
      <select
        className="input-field w-auto"
        value={searchParams.get('vestibular') || ''}
        onChange={(e) => updateParam('vestibular', e.target.value)}
      >
        <option value="">Todos os vestibulares</option>
        {vestibulares.map((v) => (
          <option key={v.sigla} value={v.sigla}>{v.sigla} — {v.nome}</option>
        ))}
      </select>

      <select
        className="input-field w-auto"
        value={searchParams.get('disciplina') || ''}
        onChange={(e) => updateParam('disciplina', e.target.value)}
      >
        <option value="">Todas as disciplinas</option>
        {disciplinas.map((d) => (
          <option key={d.nome} value={d.nome}>{d.nome}</option>
        ))}
      </select>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={searchParams.get('regional') === 'true'}
          onChange={(e) => updateParam('regional', e.target.checked ? 'true' : '')}
          className="rounded border-gray-300"
        />
        Conteúdo Amazônico
      </label>
    </div>
  )
}
