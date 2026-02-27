import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { staticScores } from "@/lib/static-data"

export async function GET() {
  try {
    const connection = await connectToDatabase()
    if (!connection) {
      return NextResponse.json(staticScores)
    }

    const { db } = connection
    const scores = await db.collection("scores").find({}).toArray()

    if (scores.length === 0) {
      return NextResponse.json(staticScores)
    }

    const cleaned = scores.map(({ _id, ...rest }) => rest)
    return NextResponse.json(cleaned)
  } catch {
    return NextResponse.json(staticScores)
  }
}
