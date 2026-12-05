import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { processCheckout } from '@/services/payment.service'

const bodySchema = z.object({
  items: z.array(z.object({ id: z.string(), qty: z.number().int().min(1), price: z.number().min(0) })).min(1),
})

export async function POST(req: NextRequest) {
  try {
    const parsed = bodySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }
    const result = await processCheckout(parsed.data.items)
    return NextResponse.json({ data: result })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: 'Checkout failed' }, { status: 500 })
  }
}
