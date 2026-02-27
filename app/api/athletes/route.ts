import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { staticAthletes } from "@/lib/static-data"

export async function GET() {
  try {
    const connection = await connectToDatabase()
    if (!connection) {
      return NextResponse.json(staticAthletes)
    }

    const { db } = connection
    const athletes = await db.collection("athletes").find({}).toArray()

    if (athletes.length === 0) {
      return NextResponse.json(staticAthletes)
    }

    const cleaned = athletes.map(({ _id, ...rest }) => rest)
    return NextResponse.json(cleaned)
  } catch {
    return NextResponse.json(staticAthletes)
  }
}
