const openRouterUrl = 'https://openrouter.ai/api/v1/chat/completions'
const model = 'deepseek/deepseek-chat'

export const generateResponse = async (prompt) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is missing')
  }

  const res = await fetch(openRouterUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: 'system',
          content: 'You must return ONLY valid raw JSON',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.2,
      // Use a conservative default so free-tier credits are enough
      max_tokens: 8000,
    }),
  })

  if (!res.ok) {
    // Surface a clearer error when credits / max_tokens are the problem
    if (res.status === 402) {
      throw new Error(
        'OpenRouter credits exceeded or max_tokens too high. Reduce output size or upgrade your OpenRouter plan.'
      )
    }

    const err = await res.text()
    throw new Error(`OpenRouter request failed: ${err}`)
  }

  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content

  if (!content) {
    throw new Error('OpenRouter returned an empty response')
  }

  return content
}
