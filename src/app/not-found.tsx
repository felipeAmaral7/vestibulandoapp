import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-gray-600">Página não encontrada.</p>
      <Link href="/" className="btn-primary mt-6 inline-block">
        Voltar ao Início
      </Link>
    </div>
  )
}
