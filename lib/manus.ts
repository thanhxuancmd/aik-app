export interface ManusTaskResponse {
  task_id: string
  task_title: string
  task_url: string
  shareURL: string
}

export interface CreateManusTaskParams {
  prompt: string
  mode: 'speed' | 'quality'
}

export async function createManusTask(
  prompt: string, 
  mode: 'speed' | 'quality'
): Promise<ManusTaskResponse> {
  const apiKey = process.env.MANUS_API_KEY

  if (!apiKey) {
    throw new Error('MANUS_API_KEY is not configured in environment variables')
  }

  try {
    const response = await fetch('https://api.manus.ai/v1/tasks', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        mode,
        hide_in_task_list: false,
        create_shareable_link: true,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      const errorMessage = 
        errorData.error || 
        errorData.message || 
        (errorData.errors && JSON.stringify(errorData.errors)) ||
        `Manus API error: ${response.status} ${response.statusText}`
      throw new Error(errorMessage)
    }

    const data = await response.json()
    
    if (!data.task_id || !data.task_title || !data.task_url) {
      throw new Error('Manus API returned incomplete response: missing required fields')
    }
    
    return {
      task_id: data.task_id,
      task_title: data.task_title,
      task_url: data.task_url,
      shareURL: data.share_url || data.shareURL || '',
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to create Manus task: Unknown error')
  }
}
