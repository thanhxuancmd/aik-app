import { NextResponse } from 'next/server'
import { createManusTask } from '@/lib/manus'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prompt, mode } = body

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      )
    }

    if (!mode || (mode !== 'speed' && mode !== 'quality')) {
      return NextResponse.json(
        { error: 'Mode must be either "speed" or "quality"' },
        { status: 400 }
      )
    }

    if (!process.env.MANUS_API_KEY) {
      return NextResponse.json(
        { error: 'Manus API key is not configured' },
        { status: 500 }
      )
    }

    const taskData = await createManusTask(prompt, mode)

    return NextResponse.json(taskData, { status: 200 })
  } catch (error) {
    console.error('Error creating Manus task:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to create task'
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
