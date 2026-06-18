import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { titulo, conteudo, anonimo } = body

  if (!conteudo) {
    return NextResponse.json({ error: 'Conteúdo é obrigatório' }, { status: 400 })
  }

  const post = await prisma.post.create({
    data: {
      titulo: titulo || null,
      conteudo,
      anonimo: anonimo !== false,
    },
  })

  return NextResponse.json(post, { status: 201 })
}
