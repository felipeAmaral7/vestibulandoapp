import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const vestibular = searchParams.get('vestibular')
  const disciplina = searchParams.get('disciplina')
  const assunto = searchParams.get('assunto')
  const busca = searchParams.get('busca')
  const regional = searchParams.get('regional')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')

  const where: Record<string, unknown> = {}

  if (vestibular) {
    where.vestibular = { sigla: vestibular.toUpperCase() }
  }
  if (disciplina) {
    where.disciplina = { nome: disciplina }
  }
  if (assunto) {
    where.assunto = { nome: assunto }
  }
  if (regional === 'true') {
    where.regional = true
  }
  if (busca) {
    where.OR = [
      { enunciado: { contains: busca } },
      { resolucao: { contains: busca } },
    ]
  }

  const [questoes, total] = await Promise.all([
    prisma.questao.findMany({
      where: where as any,
      include: {
        vestibular: { select: { sigla: true, nome: true } },
        disciplina: { select: { nome: true } },
        assunto: { select: { nome: true } },
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { ano: 'desc' },
    }),
    prisma.questao.count({ where: where as any }),
  ])

  return NextResponse.json({
    questoes,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const questao = await prisma.questao.create({
    data: {
      enunciado: body.enunciado,
      alternativas: body.alternativas,
      gabarito: body.gabarito,
      resolucao: body.resolucao,
      ano: body.ano,
      vestibularId: body.vestibularId,
      disciplinaId: body.disciplinaId,
      assuntoId: body.assuntoId || null,
      regional: body.regional || false,
    },
  })
  return NextResponse.json(questao, { status: 201 })
}
