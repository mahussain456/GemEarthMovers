import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'

let client
let db

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME || 'gem_rentals')
  }
  return db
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

async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    const db = await connectToMongo()

    if ((route === '/' || route === '/root') && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'GEM Earthmovers & Rentals API' }))
    }

    // Submit quote / contact request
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
        createdAt: new Date()
      }
      await db.collection('quote_requests').insertOne(doc)
      const { _id, ...clean } = doc
      return handleCORS(NextResponse.json({ success: true, quote: clean }))
    }

    // List quotes (admin/internal)
    if (route === '/quote' && method === 'GET') {
      const quotes = await db.collection('quote_requests')
        .find({})
        .sort({ createdAt: -1 })
        .limit(200)
        .toArray()
      const clean = quotes.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json(clean))
    }

    // Sell equipment submission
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
        createdAt: new Date()
      }
      await db.collection('sell_requests').insertOne(doc)
      const { _id, ...clean } = doc
      return handleCORS(NextResponse.json({ success: true, request: clean }))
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
