import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import Groq from 'groq-sdk'
import Stripe from 'stripe'

// MongoDB connection
let client
let db

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME || 'ai_reply_pro')
  }
  return db
}

// Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

// Stripe client
const stripe = new Stripe(process.env.STRIPE_API_KEY)

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// Session storage (in-memory for simplicity, in production use Redis or DB)
const sessions = new Map()

function createSession(user) {
  const sessionId = uuidv4()
  sessions.set(sessionId, { 
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      subscriptionStatus: user.subscriptionStatus
    },
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  })
  return sessionId
}

function getSession(sessionId) {
  const session = sessions.get(sessionId)
  if (session && session.expires > Date.now()) {
    return session
  }
  sessions.delete(sessionId)
  return null
}

function getSessionFromCookie(request) {
  const cookie = request.headers.get('cookie') || ''
  const match = cookie.match(/session=([^;]+)/)
  return match ? getSession(match[1]) : null
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await connectToMongo()

    // ==================== AUTH ROUTES ====================
    
    // Register - POST /api/auth/register
    if (route === '/auth/register' && method === 'POST') {
      const { email, password, name } = await request.json()

      if (!email || !password || !name) {
        return handleCORS(NextResponse.json(
          { error: 'Email, password y nombre son requeridos' },
          { status: 400 }
        ))
      }

      if (password.length < 6) {
        return handleCORS(NextResponse.json(
          { error: 'La contraseña debe tener al menos 6 caracteres' },
          { status: 400 }
        ))
      }

      const existingUser = await db.collection('users').findOne({ email: email.toLowerCase() })
      if (existingUser) {
        return handleCORS(NextResponse.json(
          { error: 'Ya existe una cuenta con este email' },
          { status: 400 }
        ))
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      const user = {
        id: uuidv4(),
        email: email.toLowerCase(),
        name,
        password: hashedPassword,
        subscriptionStatus: 'inactive',
        createdAt: new Date()
      }

      await db.collection('users').insertOne(user)

      const sessionId = createSession(user)
      const response = NextResponse.json({ 
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          subscriptionStatus: user.subscriptionStatus
        }
      })
      response.headers.set('Set-Cookie', `session=${sessionId}; Path=/; HttpOnly; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax`)
      return handleCORS(response)
    }

    // Login - POST /api/auth/login
    if (route === '/auth/login' && method === 'POST') {
      const { email, password } = await request.json()

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email y contraseña son requeridos' },
          { status: 400 }
        ))
      }

      const user = await db.collection('users').findOne({ email: email.toLowerCase() })
      if (!user) {
        return handleCORS(NextResponse.json(
          { error: 'Credenciales inválidas' },
          { status: 401 }
        ))
      }

      const passwordMatch = await bcrypt.compare(password, user.password)
      if (!passwordMatch) {
        return handleCORS(NextResponse.json(
          { error: 'Credenciales inválidas' },
          { status: 401 }
        ))
      }

      const sessionId = createSession(user)
      const response = NextResponse.json({ 
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          subscriptionStatus: user.subscriptionStatus
        }
      })
      response.headers.set('Set-Cookie', `session=${sessionId}; Path=/; HttpOnly; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax`)
      return handleCORS(response)
    }

    // Session - GET /api/auth/session
    if (route === '/auth/session' && method === 'GET') {
      const session = getSessionFromCookie(request)
      if (!session) {
        return handleCORS(NextResponse.json({ user: null }))
      }

      // Refresh user data from DB
      const user = await db.collection('users').findOne({ id: session.user.id })
      if (!user) {
        return handleCORS(NextResponse.json({ user: null }))
      }

      return handleCORS(NextResponse.json({ 
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          subscriptionStatus: user.subscriptionStatus
        }
      }))
    }

    // Logout - POST /api/auth/logout
    if (route === '/auth/logout' && method === 'POST') {
      const response = NextResponse.json({ success: true })
      response.headers.set('Set-Cookie', 'session=; Path=/; HttpOnly; Max-Age=0')
      return handleCORS(response)
    }

    // ==================== BUSINESS ROUTES ====================

    // Get business - GET /api/business
    if (route === '/business' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      const business = await db.collection('businesses').findOne({ userId })
      return handleCORS(NextResponse.json({ business }))
    }

    // Create/Update business - POST /api/business
    if (route === '/business' && method === 'POST') {
      const { userId, name, type, description, tone, language } = await request.json()

      if (!userId || !name || !type || !description) {
        return handleCORS(NextResponse.json(
          { error: 'Datos incompletos' },
          { status: 400 }
        ))
      }

      const businessData = {
        userId,
        name,
        type,
        description,
        tone: tone || 'friendly',
        language: language || 'es',
        updatedAt: new Date()
      }

      const existing = await db.collection('businesses').findOne({ userId })
      if (existing) {
        await db.collection('businesses').updateOne(
          { userId },
          { $set: businessData }
        )
        businessData.id = existing.id
      } else {
        businessData.id = uuidv4()
        businessData.createdAt = new Date()
        await db.collection('businesses').insertOne(businessData)
      }

      return handleCORS(NextResponse.json({ business: businessData }))
    }

    // ==================== FAQ ROUTES ====================

    // Get FAQs - GET /api/faqs
    if (route === '/faqs' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      const faqs = await db.collection('faqs').find({ userId }).sort({ order: 1 }).toArray()
      const cleanedFaqs = faqs.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ faqs: cleanedFaqs }))
    }

    // Create FAQ - POST /api/faqs
    if (route === '/faqs' && method === 'POST') {
      const { userId, question, answer } = await request.json()

      if (!userId || !question || !answer) {
        return handleCORS(NextResponse.json(
          { error: 'Datos incompletos' },
          { status: 400 }
        ))
      }

      const faqCount = await db.collection('faqs').countDocuments({ userId })
      const faq = {
        id: uuidv4(),
        userId,
        question,
        answer,
        order: faqCount,
        createdAt: new Date()
      }

      await db.collection('faqs').insertOne(faq)
      return handleCORS(NextResponse.json({ faq }))
    }

    // Delete FAQ - DELETE /api/faqs/:id
    if (route.startsWith('/faqs/') && method === 'DELETE') {
      const faqId = path[1]
      await db.collection('faqs').deleteOne({ id: faqId })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // ==================== HISTORY ROUTES ====================

    // Get history - GET /api/history
    if (route === '/history' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      const history = await db.collection('history')
        .find({ userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .toArray()
      
      const cleanedHistory = history.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ history: cleanedHistory }))
    }

    // ==================== AI GENERATE ROUTE ====================

    // Generate response - POST /api/generate
    if (route === '/generate' && method === 'POST') {
      const { customerMessage, userId } = await request.json()

      if (!customerMessage || !userId) {
        return handleCORS(NextResponse.json(
          { error: 'Mensaje y userId requeridos' },
          { status: 400 }
        ))
      }

      // Get business and FAQs
      const business = await db.collection('businesses').findOne({ userId })
      const faqs = await db.collection('faqs').find({ userId }).toArray()

      if (!business) {
        return handleCORS(NextResponse.json(
          { error: 'Configura tu negocio primero' },
          { status: 400 }
        ))
      }

      // Build FAQ context
      const faqContext = faqs.map(faq => `Pregunta: ${faq.question}\nRespuesta: ${faq.answer}`).join('\n\n')

      // Tone instructions
      const toneInstructions = {
        professional: 'Usa un tono formal y profesional. Sé educado y directo.',
        friendly: 'Usa un tono amigable y cercano. Como si hablaras con un amigo.',
        fun: 'Usa un tono divertido y alegre. Puedes usar emojis ocasionalmente.',
        enthusiastic: 'Usa un tono entusiasta y energético. Muestra emoción positiva.'
      }

      const systemPrompt = `Eres un asistente virtual para "${business.name}", un negocio de tipo ${business.type}.

Descripción del negocio: ${business.description}

Tono de comunicación: ${toneInstructions[business.tone] || toneInstructions.friendly}

Preguntas frecuentes del negocio:
${faqContext || 'No hay preguntas frecuentes configuradas aún.'}

Instrucciones importantes:
1. Responde siempre en ${business.language === 'es' ? 'español' : 'inglés'}
2. Mantén las respuestas concisas (máximo 150 palabras)
3. Sé útil y proporciona información precisa
4. Si no sabes algo, sugiere al cliente contactar directamente al negocio
5. Mantén el tono consistente con la personalidad del negocio`

      const userPrompt = `Cliente: "${customerMessage}"

Genera una respuesta útil y profesional para este cliente.`

      try {
        const completion = await groq.chat.completions.create({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          model: 'llama-3.3-70b-versatile',
          temperature: 0.7,
          max_tokens: 300
        })

        const aiResponse = completion.choices[0]?.message?.content || 'Lo siento, no pude generar una respuesta.'

        // Save to history
        const historyEntry = {
          id: uuidv4(),
          userId,
          customerMessage,
          aiResponse,
          createdAt: new Date()
        }
        await db.collection('history').insertOne(historyEntry)

        return handleCORS(NextResponse.json({ response: aiResponse }))
      } catch (groqError) {
        console.error('Groq API Error:', groqError)
        return handleCORS(NextResponse.json(
          { error: 'Error al generar respuesta con IA' },
          { status: 500 }
        ))
      }
    }

    // ==================== STRIPE ROUTES ====================

    // Create checkout session - POST /api/stripe/create-checkout
    if (route === '/stripe/create-checkout' && method === 'POST') {
      const { userId, originUrl } = await request.json()

      if (!userId || !originUrl) {
        return handleCORS(NextResponse.json(
          { error: 'userId y originUrl requeridos' },
          { status: 400 }
        ))
      }

      try {
        // Get or create Stripe customer
        const user = await db.collection('users').findOne({ id: userId })
        if (!user) {
          return handleCORS(NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 }))
        }

        let stripeCustomerId = user.stripeCustomerId

        if (!stripeCustomerId) {
          const customer = await stripe.customers.create({
            email: user.email,
            name: user.name,
            metadata: { userId }
          })
          stripeCustomerId = customer.id
          await db.collection('users').updateOne(
            { id: userId },
            { $set: { stripeCustomerId } }
          )
        }

        // Create or get price for $3/month subscription
        let priceId
        const prices = await stripe.prices.list({
          lookup_keys: ['ai_reply_pro_monthly'],
          limit: 1
        })

        if (prices.data.length > 0) {
          priceId = prices.data[0].id
        } else {
          // Create product and price
          const product = await stripe.products.create({
            name: 'AI Reply Pro - Plan Mensual',
            description: 'Respuestas ilimitadas con IA para tu negocio'
          })

          const price = await stripe.prices.create({
            product: product.id,
            unit_amount: 300, // $3.00 in cents
            currency: 'usd',
            recurring: { interval: 'month' },
            lookup_key: 'ai_reply_pro_monthly'
          })
          priceId = price.id
        }

        // Create checkout session
        const session = await stripe.checkout.sessions.create({
          customer: stripeCustomerId,
          line_items: [
            {
              price: priceId,
              quantity: 1
            }
          ],
          mode: 'subscription',
          success_url: `${originUrl}/?payment=success&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${originUrl}/?payment=cancelled`,
          metadata: {
            userId
          }
        })

        // Save payment transaction
        await db.collection('payment_transactions').insertOne({
          id: uuidv4(),
          sessionId: session.id,
          userId,
          amount: 3.00,
          currency: 'usd',
          status: 'pending',
          payment_status: 'initiated',
          createdAt: new Date()
        })

        return handleCORS(NextResponse.json({ url: session.url, sessionId: session.id }))
      } catch (stripeError) {
        console.error('Stripe Error:', stripeError)
        return handleCORS(NextResponse.json(
          { error: 'Error al crear sesión de pago: ' + stripeError.message },
          { status: 500 }
        ))
      }
    }

    // Check payment status - GET /api/stripe/status/:sessionId
    if (route.startsWith('/stripe/status/') && method === 'GET') {
      const sessionId = path[2]

      try {
        const session = await stripe.checkout.sessions.retrieve(sessionId)
        
        const status = {
          status: session.status,
          payment_status: session.payment_status,
          amount_total: session.amount_total,
          currency: session.currency
        }

        // Update payment transaction and user if paid
        const transaction = await db.collection('payment_transactions').findOne({ sessionId })
        
        if (transaction && transaction.payment_status !== 'paid' && session.payment_status === 'paid') {
          // Update transaction
          await db.collection('payment_transactions').updateOne(
            { sessionId },
            { $set: { status: session.status, payment_status: session.payment_status, updatedAt: new Date() } }
          )

          // Update user subscription
          if (transaction.userId) {
            await db.collection('users').updateOne(
              { id: transaction.userId },
              { $set: { subscriptionStatus: 'active', updatedAt: new Date() } }
            )
          }
        }

        return handleCORS(NextResponse.json(status))
      } catch (error) {
        console.error('Payment status error:', error)
        return handleCORS(NextResponse.json(
          { error: 'Error al verificar pago' },
          { status: 500 }
        ))
      }
    }

    // Stripe webhook - POST /api/webhook/stripe
    if (route === '/webhook/stripe' && method === 'POST') {
      try {
        const body = await request.text()
        const signature = request.headers.get('stripe-signature')
        
        let event
        try {
          // For now, we'll process without signature verification
          // In production, you should verify with webhook secret
          event = JSON.parse(body)
        } catch (err) {
          return handleCORS(NextResponse.json({ error: 'Invalid payload' }, { status: 400 }))
        }

        // Handle the event
        if (event.type === 'checkout.session.completed') {
          const session = event.data.object
          const userId = session.metadata?.userId

          if (userId && session.payment_status === 'paid') {
            await db.collection('users').updateOne(
              { id: userId },
              { $set: { subscriptionStatus: 'active', updatedAt: new Date() } }
            )

            await db.collection('payment_transactions').updateOne(
              { sessionId: session.id },
              { $set: { status: 'complete', payment_status: 'paid', updatedAt: new Date() } }
            )
          }
        }

        if (event.type === 'customer.subscription.deleted') {
          const subscription = event.data.object
          const customerId = subscription.customer

          const user = await db.collection('users').findOne({ stripeCustomerId: customerId })
          if (user) {
            await db.collection('users').updateOne(
              { id: user.id },
              { $set: { subscriptionStatus: 'cancelled', updatedAt: new Date() } }
            )
          }
        }

        return handleCORS(NextResponse.json({ received: true }))
      } catch (error) {
        console.error('Webhook error:', error)
        return handleCORS(NextResponse.json({ error: 'Webhook error' }, { status: 400 }))
      }
    }

    // ==================== TEMPLATES ROUTES ====================

    // Get templates - GET /api/templates
    if (route === '/templates' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      const templates = await db.collection('templates')
        .find({ userId })
        .sort({ createdAt: -1 })
        .toArray()
      
      const cleanedTemplates = templates.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ templates: cleanedTemplates }))
    }

    // Create template - POST /api/templates
    if (route === '/templates' && method === 'POST') {
      const { userId, name, content, category } = await request.json()

      if (!userId || !name || !content) {
        return handleCORS(NextResponse.json(
          { error: 'Datos incompletos' },
          { status: 400 }
        ))
      }

      const template = {
        id: uuidv4(),
        userId,
        name,
        content,
        category: category || 'general',
        useCount: 0,
        createdAt: new Date()
      }

      await db.collection('templates').insertOne(template)
      return handleCORS(NextResponse.json({ template }))
    }

    // Delete template - DELETE /api/templates/:id
    if (route.startsWith('/templates/') && method === 'DELETE') {
      const templateId = path[1]
      await db.collection('templates').deleteOne({ id: templateId })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // Use template (increment count) - POST /api/templates/:id/use
    if (route.match(/^\/templates\/[^/]+\/use$/) && method === 'POST') {
      const templateId = path[1]
      await db.collection('templates').updateOne(
        { id: templateId },
        { $inc: { useCount: 1 } }
      )
      return handleCORS(NextResponse.json({ success: true }))
    }

    // ==================== STATISTICS ROUTES ====================

    // Get user statistics - GET /api/stats
    if (route === '/stats' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      // Get counts
      const totalResponses = await db.collection('history').countDocuments({ userId })
      const totalFaqs = await db.collection('faqs').countDocuments({ userId })
      const totalTemplates = await db.collection('templates').countDocuments({ userId })

      // Get responses by day (last 7 days)
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      
      const recentHistory = await db.collection('history')
        .find({ userId, createdAt: { $gte: sevenDaysAgo } })
        .toArray()

      // Group by day
      const responsesByDay = {}
      recentHistory.forEach(item => {
        const day = new Date(item.createdAt).toISOString().split('T')[0]
        responsesByDay[day] = (responsesByDay[day] || 0) + 1
      })

      // Get today's count
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const todayResponses = await db.collection('history').countDocuments({
        userId,
        createdAt: { $gte: today }
      })

      // Average response length
      const avgLength = recentHistory.length > 0
        ? Math.round(recentHistory.reduce((acc, item) => acc + (item.aiResponse?.length || 0), 0) / recentHistory.length)
        : 0

      return handleCORS(NextResponse.json({
        stats: {
          totalResponses,
          totalFaqs,
          totalTemplates,
          todayResponses,
          avgResponseLength: avgLength,
          responsesByDay,
          weeklyResponses: recentHistory.length
        }
      }))
    }

    // ==================== REGENERATE WITH STYLE ====================

    // Regenerate response with different style - POST /api/regenerate
    if (route === '/regenerate' && method === 'POST') {
      const { customerMessage, userId, style } = await request.json()

      if (!customerMessage || !userId) {
        return handleCORS(NextResponse.json(
          { error: 'Mensaje y userId requeridos' },
          { status: 400 }
        ))
      }

      // Get business and FAQs
      const business = await db.collection('businesses').findOne({ userId })
      const faqs = await db.collection('faqs').find({ userId }).toArray()

      if (!business) {
        return handleCORS(NextResponse.json(
          { error: 'Configura tu negocio primero' },
          { status: 400 }
        ))
      }

      // Style variations
      const styleInstructions = {
        shorter: 'Responde de manera MUY BREVE y concisa. Máximo 2-3 oraciones.',
        longer: 'Proporciona una respuesta DETALLADA y completa con más información útil.',
        formal: 'Usa un tono MUY FORMAL y profesional. Evita coloquialismos.',
        casual: 'Usa un tono MUY CASUAL y relajado. Como un mensaje de WhatsApp entre amigos.',
        emoji: 'Incluye emojis relevantes para hacer la respuesta más expresiva y amigable 😊',
        bullet: 'Organiza la respuesta en PUNTOS o lista para mayor claridad.'
      }

      const faqContext = faqs.map(faq => `Pregunta: ${faq.question}\nRespuesta: ${faq.answer}`).join('\n\n')

      const basePrompt = `Eres un asistente virtual para "${business.name}", un negocio de tipo ${business.type}.
Descripción: ${business.description}

FAQs del negocio:
${faqContext || 'No hay FAQs configuradas.'}

Instrucciones especiales: ${styleInstructions[style] || styleInstructions.casual}

Responde en ${business.language === 'es' ? 'español' : 'inglés'}.`

      try {
        const completion = await groq.chat.completions.create({
          messages: [
            { role: 'system', content: basePrompt },
            { role: 'user', content: `Cliente dice: "${customerMessage}"\n\nGenera una respuesta con el estilo solicitado.` }
          ],
          model: 'llama-3.3-70b-versatile',
          temperature: 0.8,
          max_tokens: style === 'shorter' ? 100 : style === 'longer' ? 500 : 300
        })

        const aiResponse = completion.choices[0]?.message?.content || 'Lo siento, no pude generar una respuesta.'

        return handleCORS(NextResponse.json({ response: aiResponse, style }))
      } catch (groqError) {
        console.error('Groq API Error:', groqError)
        return handleCORS(NextResponse.json(
          { error: 'Error al generar respuesta con IA' },
          { status: 500 }
        ))
      }
    }

    // ==================== QUICK RESPONSES ====================

    // Get quick response suggestions - POST /api/quick-responses
    if (route === '/quick-responses' && method === 'POST') {
      const { customerMessage, userId } = await request.json()

      if (!customerMessage || !userId) {
        return handleCORS(NextResponse.json(
          { error: 'Mensaje y userId requeridos' },
          { status: 400 }
        ))
      }

      const business = await db.collection('businesses').findOne({ userId })

      if (!business) {
        return handleCORS(NextResponse.json(
          { error: 'Configura tu negocio primero' },
          { status: 400 }
        ))
      }

      try {
        const completion = await groq.chat.completions.create({
          messages: [
            { 
              role: 'system', 
              content: `Eres un asistente para "${business.name}". Genera 3 respuestas CORTAS y diferentes para el mensaje del cliente. Responde en JSON con formato: {"responses": ["respuesta1", "respuesta2", "respuesta3"]}. Cada respuesta debe ser de máximo 50 palabras. Responde en ${business.language === 'es' ? 'español' : 'inglés'}.`
            },
            { role: 'user', content: customerMessage }
          ],
          model: 'llama-3.3-70b-versatile',
          temperature: 0.9,
          max_tokens: 300
        })

        let responses = []
        try {
          const parsed = JSON.parse(completion.choices[0]?.message?.content || '{}')
          responses = parsed.responses || []
        } catch {
          // If JSON parsing fails, try to extract responses
          const content = completion.choices[0]?.message?.content || ''
          responses = [content]
        }

        return handleCORS(NextResponse.json({ responses }))
      } catch (groqError) {
        console.error('Groq API Error:', groqError)
        return handleCORS(NextResponse.json(
          { error: 'Error al generar respuestas' },
          { status: 500 }
        ))
      }
    }

    // ==================== EXPORT HISTORY ====================

    // Export history as CSV - GET /api/export/history
    if (route === '/export/history' && method === 'GET') {
      const url = new URL(request.url)
      const userId = url.searchParams.get('userId')

      if (!userId) {
        return handleCORS(NextResponse.json({ error: 'userId requerido' }, { status: 400 }))
      }

      const history = await db.collection('history')
        .find({ userId })
        .sort({ createdAt: -1 })
        .toArray()

      // Create CSV content
      const csvHeader = 'Fecha,Mensaje del Cliente,Respuesta IA\n'
      const csvRows = history.map(item => {
        const date = new Date(item.createdAt).toLocaleString('es-ES')
        const customerMsg = `"${(item.customerMessage || '').replace(/"/g, '""')}"`
        const aiMsg = `"${(item.aiResponse || '').replace(/"/g, '""')}"`
        return `${date},${customerMsg},${aiMsg}`
      }).join('\n')

      const csvContent = csvHeader + csvRows

      const response = new NextResponse(csvContent, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="historial-ai-reply-pro.csv"'
        }
      })
      
      return handleCORS(response)
    }

    // Root endpoint
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'AI Reply Pro API' }))
    }

    // Route not found
    return handleCORS(NextResponse.json(
      { error: `Route ${route} not found` },
      { status: 404 }
    ))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    ))
  }
}

// Export all HTTP methods
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
