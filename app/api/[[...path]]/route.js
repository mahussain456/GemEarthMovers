import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'

let mongoClient
let mongoDb
let mongoFailed = false

async function connectToMongo() {
  if (mongoFailed || !process.env.MONGO_URL) return null
  if (mongoDb) return mongoDb
  try {
    const { MongoClient } = await import('mongodb')
    mongoClient = new MongoClient(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 3000
    })
    await mongoClient.connect()
    mongoDb = mongoClient.db(process.env.DB_NAME || 'gem_rentals')
    return mongoDb
  } catch (err) {
    console.warn('[api] MongoDB unavailable. Falling back to no-op store:', err.message)
    mongoFailed = true
    return null
  }
}

function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

async function persistSubmission(collection, doc) {
  const db = await connectToMongo()
  if (db) {
    try {
      await db.collection(collection).insertOne({ ...doc })
      return { stored: 'mongodb' }
    } catch (err) {
      console.warn(`[api] mongo insert failed for ${collection}:`, err.message)
    }
  }
  // Fallback: log the submission so the team can act on it via server logs.
  console.log(`[api] submission(${collection}):`, JSON.stringify(doc))
  return { stored: 'log' }
}

async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    if ((route === '/' || route === '/root') && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'GEM Earthmovers & Rentals API' }))
    }

    if (route === '/quote' && method === 'POST') {
      const body = await request.json()
      if (!body.name || !body.phone) {
        return handleCORS(
          NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
        )
      }
      const doc = {
        id: uuidv4(),
        name: String(body.name).trim(),
        phone: String(body.phone).trim(),
        email: body.email ? String(body.email).trim() : '',
        city: body.city ? String(body.city).trim() : '',
        equipment: body.equipment || '',
        rentalType: body.rentalType || 'Daily',
        startDate: body.startDate || '',
        message: body.message || '',
        source: body.source || 'website',
        createdAt: new Date().toISOString()
      }
      await persistSubmission('quote_requests', doc)
      return handleCORS(NextResponse.json({ success: true, quote: doc }))
    }

    if (route === '/quote' && method === 'GET') {
      const db = await connectToMongo()
      if (!db) return handleCORS(NextResponse.json([]))
      const quotes = await db.collection('quote_requests')
        .find({})
        .sort({ createdAt: -1 })
        .limit(200)
        .toArray()
      const clean = quotes.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json(clean))
    }

    if (route === '/sell' && method === 'POST') {
      const body = await request.json()
      if (!body.name || !body.phone) {
        return handleCORS(
          NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
        )
      }
      const doc = {
        id: uuidv4(),
        type: 'sell',
        name: String(body.name).trim(),
        phone: String(body.phone).trim(),
        email: body.email || '',
        city: body.city || '',
        equipmentDetails: body.equipmentDetails || '',
        year: body.year || '',
        condition: body.condition || '',
        expectedPrice: body.expectedPrice || '',
        message: body.message || '',
        createdAt: new Date().toISOString()
      }
      await persistSubmission('sell_requests', doc)
      return handleCORS(NextResponse.json({ success: true, request: doc }))
    }

    return handleCORS(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json({ error: 'Internal server error' }, { status: 500 }))
  }
}

export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
