'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NovoSimuladoPage() {
  const router = useRouter()
  const [titulo, setTitulo] = useState('')
  const [vestibular, setVestibular] = useState('ENEM')
  const [disciplinas, setDisciplinas] = useState<string[]>([])
  const [quantidade, setQuantidade] = useState('10')
  const [criando, setCriando] = useState(false)

  const todasDisciplinas = ['Linguagens', 'Matemática', 'Ciências da Natureza', 'Ciências Humanas', 'Redação']

  function toggleDisciplina(nome: string) {
    setDisciplinas((prev) =>
      prev.includes(nome) ? prev.filter((d) => d !== nome) : [...prev, nome]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setCriando(true)
    // TODO: Chamar API para criar simulado
    await new Promise((r) => setTimeout(r, 1000))
    router.push('/simulados')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Novo Simulado Personalizado</h1>
      <p className="mt-2 text-gray-600">Monte um simulado com suas disciplinas de foco.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700">Título</label>
          <input
            type="text"
            className="input-field mt-1"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Meu simulado de exatas"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Vestibular</label>
          <select className="input-field mt-1" value={vestibular} onChange={(e) => setVestibular(e.target.value)}>
            <option value="ENEM">ENEM</option>
            <option value="UEA">UEA</option>
            <option value="UFAM">UFAM</option>
            <option value="IFAM">IFAM</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Disciplinas</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {todasDisciplinas.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => toggleDisciplina(d)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  disciplinas.includes(d)
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Quantidade de questões</label>
          <select className="input-field mt-1" value={quantidade} onChange={(e) => setQuantidade(e.target.value)}>
            <option value="5">5 questões</option>
            <option value="10">10 questões</option>
            <option value="20">20 questões</option>
            <option value="45">45 questões</option>
            <option value="90">90 questões (prova completa)</option>
          </select>
        </div>

        <button type="submit" disabled={criando} className="btn-primary w-full">
          {criando ? 'Criando...' : 'Iniciar Simulado'}
        </button>
      </form>
    </div>
  )
}
