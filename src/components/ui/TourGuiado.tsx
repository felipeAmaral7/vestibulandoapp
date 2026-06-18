'use client'

import { useState, useEffect } from 'react'

const passos = [
  {
    titulo: 'Bem-vindo ao VestibulandoAM!',
    descricao: 'Plataforma gratuita para vestibulandos do Amazonas. Vamos conhecer as principais funcionalidades.',
    icone: '🌳',
  },
  {
    titulo: 'Banco de Questões',
    descricao: 'Resolva questões de provas anteriores da UEA, UFAM, ENEM e IFAM, todas com resolução comentada.',
    icone: '📝',
  },
  {
    titulo: 'Simulados Cronometrados',
    descricao: 'Simule o dia da prova com tempo oficial, correção automática e estatísticas de desempenho.',
    icone: '⏱️',
  },
  {
    titulo: 'Calendário de Vestibulares',
    descricao: 'Fique por dentro das datas de inscrição, provas e resultados de todos os vestibulares.',
    icone: '📅',
  },
  {
    titulo: 'Materiais e Resumos',
    descricao: 'Estude com resumos organizados por disciplina e videoaulas com foco na região amazônica.',
    icone: '📚',
  },
  {
    titulo: 'Sem Cadastro Obrigatório',
    descricao: 'Todo o conteúdo é gratuito e acessível sem cadastro. Crie conta apenas para salvar seu progresso.',
    icone: '🎯',
  },
]

export function TourGuiado() {
  const [aberto, setAberto] = useState(false)
  const [passoAtual, setPassoAtual] = useState(0)

  useEffect(() => {
    const visto = localStorage.getItem('tour-visto')
    if (!visto) {
      setTimeout(() => setAberto(true), 500)
    }
  }, [])

  function proximo() {
    if (passoAtual < passos.length - 1) {
      setPassoAtual(passoAtual + 1)
    } else {
      fechar()
    }
  }

  function fechar() {
    setAberto(false)
    localStorage.setItem('tour-visto', 'true')
  }

  if (!aberto) return null

  const passo = passos[passoAtual]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto mb-4 text-5xl">{passo.icone}</div>
          <h2 className="text-lg font-bold text-gray-900">{passo.titulo}</h2>
          <p className="mt-2 text-sm text-gray-600">{passo.descricao}</p>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-1.5">
            {passos.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-6 rounded-full transition-colors ${i === passoAtual ? 'bg-primary-600' : 'bg-gray-200'}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={fechar} className="text-sm text-gray-400 hover:text-gray-600">
              Pular
            </button>
            <button onClick={proximo} className="btn-primary text-sm">
              {passoAtual < passos.length - 1 ? 'Próximo' : 'Começar!'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
