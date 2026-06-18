import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const questoes = await prisma.questao.findMany({
    include: { disciplina: { select: { nome: true } } },
  })

  const total = questoes.length
  const porDisciplina: Record<string, { total: number }> = {}

  for (const q of questoes) {
    const nome = q.disciplina.nome
    if (!porDisciplina[nome]) porDisciplina[nome] = { total: 0 }
    porDisciplina[nome].total++
  }

  return NextResponse.json({
    total,
    porDisciplina: Object.entries(porDisciplina).map(([nome, dados]) => ({
      nome,
      total: dados.total,
    })),
    porVestibular: await getPorVestibular(),
  })
}

async function getPorVestibular() {
  const vestibulares = await prisma.vestibular.findMany({
    include: { _count: { select: { questoes: true } } },
  })
  return vestibulares.map((v) => ({
    nome: v.sigla,
    total: v._count.questoes,
  }))
}
