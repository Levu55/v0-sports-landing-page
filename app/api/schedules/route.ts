import { NextResponse } from "next/server"
import { staticSchedules } from "@/lib/static-data"

export async function GET() {
  try {
    if (!process.env.MONGODB_URI) {
      return NextResponse.json(staticSchedules)
    }

    const { getDb } = await import("@/lib/mongodb")
    const db = await getDb()
    const schedules = await db.collection("schedules").find({}).toArray()

    if (!schedules.length) {
      return NextResponse.json(staticSchedules)
    }

    return NextResponse.json(schedules)
  } catch {
    return NextResponse.json(staticSchedules)
  }
}
