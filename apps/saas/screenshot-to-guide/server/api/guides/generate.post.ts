import OpenAI from 'openai'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { images, title } = body

  if (!images || images.length === 0) {
    throw createError({ statusCode: 400, message: '画像が必要です' })
  }

  const config = useRuntimeConfig()
  const openai = new OpenAI({ apiKey: config.openaiApiKey })

  const content: any[] = [
    {
      type: 'text',
      text: `You are a tutorial generator. Analyze these screenshots in order and generate a step-by-step guide titled "${title || 'Untitled'}". For each screenshot, provide a clear description of what action is being performed. Respond in Japanese. Format: Return a JSON array with objects containing "step" (number) and "description" (string).`,
    },
  ]

  for (const image of images) {
    content.push({
      type: 'image_url',
      image_url: { url: image },
    })
  }

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content,
      },
    ],
    response_format: { type: 'json_object' },
    max_tokens: 2000,
  })

  const result = completion.choices[0].message.content
  return JSON.parse(result || '{}')
})
