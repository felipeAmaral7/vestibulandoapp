import Link from 'next/link'

const shortcuts = [
  {
    href: '/questoes',
    title: 'Questões',
    desc: 'Banco com provas anteriores da UEA, UFAM, ENEM e mais',
    icon: '📝',
  },
  {
    href: '/simulados',
    title: 'Simulados',
    desc: 'Simule o dia da prova com cronômetro oficial',
    icon: '⏱️',
  },
  {
    href: '/calendario',
    title: 'Calendário',
    desc: 'Datas de inscrição, provas e resultados',
    icon: '📅',
  },
  {
    href: '/materiais',
    title: 'Materiais',
    desc: 'Resumos e videoaulas por disciplina',
    icon: '📚',
  },
  {
    href: '/noticias',
    title: 'Notícias',
    desc: 'Editais e novidades dos processos seletivos',
    icon: '📰',
  },
  {
    href: '/comunidade',
    title: 'Comunidade',
    desc: 'Tire dúvidas e troque experiências',
    icon: '💬',
  },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Vestibulando do <span className="text-primary-600">Amazonas</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Plataforma gratuita para quem está se preparando para os vestibulares da UEA, UFAM, ENEM, IFAM e processos seletivos militares no Amazonas.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/questoes" className="btn-primary">
            Começar a Estudar
          </Link>
          <Link href="/sobre" className="btn-secondary">
            Saiba Mais
          </Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-xl font-semibold text-gray-900">Acesse Rápido</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map((item) => (
            <Link key={item.href} href={item.href} className="card group">
              <div className="mb-2 text-2xl">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-gradient-to-br from-primary-50 to-amazon-50 p-8">
        <h2 className="text-xl font-semibold text-gray-900">Por que VestibulandoAM?</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-medium text-primary-700">🌿 Foco Regional</h3>
            <p className="mt-1 text-sm text-gray-600">
              Conteúdos e questões com enfoque na Amazônia, biodiversidade e cultura local — temas frequentes nas provas.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-primary-700">📱 Baixo Consumo</h3>
            <p className="mt-1 text-sm text-gray-600">
              Plataforma leve e otimizada para funcionar bem mesmo em conexões limitadas, pensada para estudantes do interior.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-primary-700">🎯 Grátis</h3>
            <p className="mt-1 text-sm text-gray-600">
              Todo o conteúdo é gratuito e acessível sem cadastro. Crie conta apenas para salvar seu progresso.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
