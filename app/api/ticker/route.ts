import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { staticTickerScores } from "@/lib/static-data"

export async function GET() {
  try {
    const connection = await connectToDatabase()
    if (!connection) {
      return NextResponse.json(staticTickerScores)
    }

    const { db } = connection
    const ticker = await db.collection("ticker").find({}).toArray()

    if (ticker.length === 0) {
      return NextResponse.json(staticTickerScores)
    }

    const cleaned = ticker.map(({ _id, ...rest }) => rest)
    return NextResponse.json(cleaned)
  } catch {
    return NextResponse.json(staticTickerScores)
  }
}
