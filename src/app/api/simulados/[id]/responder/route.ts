import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json()
  const { respostas } = body

  const simulado = await prisma.simulado.findUnique({
    where: { id: params.id },
    include: {
      questoes: {
        include: { questao: true },
      },
    },
  })

  if (!simulado) {
    return NextResponse.json({ error: 'Simulado não encontrado' }, { status: 404 })
  }

  let acertos = 0
  const questoesCorrigidas = simulado.questoes.map((sq) => {
    const respostaUsuario = respostas[sq.questao.id]
    const correta = respostaUsuario === sq.questao.gabarito
    if (correta) acertos++
    return {
      questaoId: sq.questao.id,
      respostaUsuario,
      gabarito: sq.questao.gabarito,
      correta,
    }
  })

  return NextResponse.json({
    acertos,
    total: simulado.questoes.length,
    questoes: questoesCorrigidas,
    tempoUsado: body.tempoUsado || 0,
  })
}
