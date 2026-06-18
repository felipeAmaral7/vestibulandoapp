export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Sobre o VestibulandoAM</h1>

      <section className="mt-6 space-y-4 text-gray-600">
        <p>
          O <strong>Vestibulando do Amazonas</strong> é um portal web educacional criado por <strong>Felipe Amaral de Medeiros</strong>,
          <strong>João Victor Teixeira Tavares</strong> e <strong>Mággila Rayanne da Silva Holanda</strong> para apoiar estudantes amazonenses
          que estão se preparando para processos seletivos estaduais, federais e nacionais.
        </p>

        <p>
          O foco principal é na realidade do vestibulando da região Norte, especialmente do Amazonas,
          que muitas vezes não tem acesso a cursinhos presenciais de qualidade ou a materiais específicos
          para as provas locais.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">O que oferecemos</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Banco de questões com provas anteriores (ENEM, UEA, UFAM, IFAM)</li>
          <li>Resoluções comentadas para cada questão</li>
          <li>Simulados com cronômetro e estatísticas de desempenho</li>
          <li>Calendário com datas de vestibulares</li>
          <li>Resumos e materiais organizados por disciplina</li>
          <li>Notícias e editais atualizados</li>
          <li>Comunidade para troca de dúvidas</li>
        </ul>

        <h2 className="text-lg font-semibold text-gray-900">Diferenciais</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Recorte regional:</strong> conteúdos com enfoque na Amazônia</li>
          <li><strong>Baixo consumo:</strong> funciona mesmo em conexões limitadas</li>
          <li><strong>Gratuito:</strong> todo conteúdo é livre e sem cadastro obrigatório</li>
        </ul>
      </section>

      <section className="mt-8 rounded-xl bg-gray-50 p-6">
        <h2 className="text-lg font-semibold text-gray-900">Equipe do Projeto</h2>
        <ul className="mt-3 space-y-2 text-gray-600">
          <li className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">F</span>
            Felipe Amaral de Medeiros
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-700">J</span>
            João Victor Teixeira Tavares
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-sm font-medium text-amber-700">M</span>
            Mággila Rayanne da Silva Holanda
          </li>
        </ul>
      </section>
    </div>
  )
}
