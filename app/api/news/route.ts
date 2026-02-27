import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { staticArticles } from "@/lib/static-data"

export async function GET() {
  try {
    const connection = await connectToDatabase()
    if (!connection) {
      return NextResponse.json(staticArticles)
    }

    const { db } = connection
    const articles = await db.collection("articles").find({}).toArray()

    if (articles.length === 0) {
      return NextResponse.json(staticArticles)
    }

    const cleaned = articles.map(({ _id, ...rest }) => rest)
    return NextResponse.json(cleaned)
  } catch {
    return NextResponse.json(staticArticles)
  }
}
