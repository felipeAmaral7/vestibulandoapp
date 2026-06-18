'use client'

import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'

export default function ResultadoSimuladoPage() {
  const searchParams = useSearchParams()
  const params = useParams()
  const acertos = parseInt(searchParams.get('acertos') || '0')
  const total = parseInt(searchParams.get('total') || '0')
  const tempo = parseInt(searchParams.get('tempo') || '0')
  const porcentagem = total > 0 ? Math.round((acertos / total) * 100) : 0

  const horas = Math.floor(tempo / 3600)
  const minutos = Math.floor((tempo % 3600) / 60)

  const getMensagem = () => {
    if (porcentagem >= 80) return { texto: 'Excelente!', cor: 'text-green-600' }
    if (porcentagem >= 60) return { texto: 'Bom! Continue assim.', cor: 'text-blue-600' }
    if (porcentagem >= 40) return { texto: 'Está no caminho. Revise os erros.', cor: 'text-amber-600' }
    return { texto: 'Precisa estudar mais. Foque nas dificuldades.', cor: 'text-red-600' }
  }

  const mensagem = getMensagem()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Resultado do Simulado</h1>

        <div className="mt-8">
          <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${porcentagem} ${100 - porcentagem}`}
                className={mensagem.cor.replace('text-', 'text-')}
                style={{ stroke: porcentagem >= 80 ? '#16a34a' : porcentagem >= 60 ? '#2563eb' : porcentagem >= 40 ? '#d97706' : '#dc2626' }}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-3xl font-bold text-gray-900">{porcentagem}%</span>
          </div>
          <p className={`mt-4 text-lg font-medium ${mensagem.cor}`}>{mensagem.texto}</p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-2xl font-bold text-green-700">{acertos}</p>
            <p className="text-xs text-green-600">Acertos</p>
          </div>
          <div className="rounded-xl bg-red-50 p-4">
            <p className="text-2xl font-bold text-red-700">{total - acertos}</p>
            <p className="text-xs text-red-600">Erros</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-2xl font-bold text-gray-700">{horas}h{minutos}m</p>
            <p className="text-xs text-gray-600">Tempo</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={`/simulados/${params.id}/revisao`} className="btn-primary">
            Revisar Questões
          </Link>
          <Link href="/simulados" className="btn-secondary">
            Voltar para Simulados
          </Link>
        </div>
      </div>
    </div>
  )
}
