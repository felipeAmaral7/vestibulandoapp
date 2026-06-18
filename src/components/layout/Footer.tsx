export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">VestibulandoAM</h3>
            <p className="mt-2 text-sm text-gray-600">
              Plataforma gratuita para vestibulandos do Amazonas. Questões, simulados e materiais com foco regional.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Vestibulares</h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>UEA — Universidade do Estado do Amazonas</li>
              <li>UFAM — Universidade Federal do Amazonas</li>
              <li>ENEM — Exame Nacional do Ensino Médio</li>
              <li>IFAM — Instituto Federal do Amazonas</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Equipe</h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>Projeto acadêmico — TEES</li>
              <li>Felipe Amaral de Medeiros</li>
              <li>João Victor Teixeira Tavares</li>
              <li>Mággila Rayanne da Silva Holanda</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          Vestibulando do Amazonas &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  )
}
