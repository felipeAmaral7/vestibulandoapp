'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Algo deu errado</h1>
      <p className="mt-2 text-gray-600">Ocorreu um erro ao carregar esta página.</p>
      <button onClick={reset} className="btn-primary mt-6">
        Tentar Novamente
      </button>
    </div>
  )
}
