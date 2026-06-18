import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (id) {
    const simulado = await prisma.simulado.findUnique({
      where: { id },
      include: {
        questoes: {
          include: {
            questao: {
              include: {
                vestibular: { select: { sigla: true } },
                disciplina: { select: { nome: true } },
              },
            },
          },
          orderBy: { ordem: 'asc' },
        },
      },
    })

    if (!simulado) {
      return NextResponse.json({ error: 'Simulado não encontrado' }, { status: 404 })
    }

    return NextResponse.json({
      id: simulado.id,
      titulo: simulado.titulo,
      questoes: simulado.questoes.map((sq) => ({
        id: sq.questao.id,
        enunciado: sq.questao.enunciado,
        alternativas: sq.questao.alternativas,
        gabarito: sq.questao.gabarito,
        resolucao: sq.questao.resolucao,
        vestibular: sq.questao.vestibular.sigla,
        disciplina: sq.questao.disciplina.nome,
      })),
    })
  }

  const simulados = await prisma.simulado.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { questoes: true } },
    },
  })

  return NextResponse.json(simulados)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const questoes = await prisma.questao.findMany({
    take: body.quantidade || 10,
    orderBy: { createdAt: 'desc' },
  })

  const simulado = await prisma.simulado.create({
    data: {
      titulo: body.titulo || 'Simulado Personalizado',
      personalizado: true,
      questoes: {
        create: questoes.map((q, i) => ({
          questaoId: q.id,
          ordem: i + 1,
        })),
      },
    },
  })

  return NextResponse.json(simulado, { status: 201 })
}
