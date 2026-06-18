import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const formData = await request.formData()
  const conteudo = formData.get('conteudo') as string
  const anonimo = formData.get('anonimo') === 'on'

  if (!conteudo) {
    return NextResponse.redirect(new URL(`/comunidade/${params.id}?erro=conteudo-obrigatorio`, request.url))
  }

  await prisma.resposta.create({
    data: {
      postId: params.id,
      conteudo,
      anonimo,
    },
  })

  return NextResponse.redirect(new URL(`/comunidade/${params.id}`, request.url))
}
