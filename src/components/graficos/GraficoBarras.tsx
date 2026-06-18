interface GraficoBarrasProps {
  dados: { nome: string; valor: number; cor?: string }[]
  maxValor?: number
}

export function GraficoBarras({ dados, maxValor }: GraficoBarrasProps) {
  const max = maxValor || Math.max(...dados.map((d) => d.valor), 1)

  return (
    <div className="space-y-3">
      {dados.map((item) => (
        <div key={item.nome}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">{item.nome}</span>
            <span className="text-gray-500">{item.valor}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(item.valor / max) * 100}%`,
                backgroundColor: item.cor || '#3a7d3a',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
