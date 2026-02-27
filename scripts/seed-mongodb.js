import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = "arena_sports";

if (!MONGODB_URI) {
  console.log("MONGODB_URI not set — skipping seed. Set the env var and re-run to seed data.");
  process.exit(0);
}

const client = new MongoClient(MONGODB_URI);

async function seed() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db(DB_NAME);

    // --- Scores ---
    const scoresCol = db.collection("scores");
    await scoresCol.deleteMany({});
    await scoresCol.insertMany([
      { league: "NBA", team1: { name: "Lakers", score: 112 }, team2: { name: "Celtics", score: 108 }, time: "Final", isLive: false },
      { league: "NFL", team1: { name: "Chiefs", score: 31 }, team2: { name: "Eagles", score: 28 }, time: "Q4 2:05", isLive: true },
      { league: "EPL", team1: { name: "Arsenal", score: 3 }, team2: { name: "Chelsea", score: 1 }, time: "78'", isLive: true },
      { league: "MLB", team1: { name: "Yankees", score: 5 }, team2: { name: "Red Sox", score: 4 }, time: "7th Inning", isLive: true },
      { league: "NHL", team1: { name: "Rangers", score: 4 }, team2: { name: "Bruins", score: 2 }, time: "3rd Period", isLive: true },
      { league: "ATP", team1: { name: "Djokovic", score: 2 }, team2: { name: "Nadal", score: 1 }, time: "3rd Set", isLive: true },
    ]);
    console.log("Seeded scores collection");

    // --- Articles ---
    const articlesCol = db.collection("articles");
    await articlesCol.deleteMany({});
    await articlesCol.insertMany([
      { category: "Olympics", title: "Record-Breaking Performances Set the Stage for Next Season", excerpt: "Athletes from around the globe shattered expectations with historic results across multiple disciplines.", image: "/images/news-1.jpg", time: "2 hours ago", featured: true },
      { category: "Basketball", title: "Championship Finals Deliver Unforgettable Showdown", excerpt: "A nail-biting finish sees the underdog rise in a legendary series clincher.", image: "/images/news-2.jpg", time: "5 hours ago", featured: false },
      { category: "Football", title: "Last-Minute Goal Sends Fans Into Frenzy", excerpt: "A stoppage-time winner seals the title in a season-defining match at the packed stadium.", image: "/images/news-3.jpg", time: "8 hours ago", featured: false },
    ]);
    console.log("Seeded articles collection");

    // --- Athletes ---
    const athletesCol = db.collection("athletes");
    await athletesCol.deleteMany({});
    await athletesCol.insertMany([
      { name: "Marcus Rivera", sport: "Basketball", stat: "32.4 PPG", ranking: "#1", iconType: "trophy" },
      { name: "Elena Voss", sport: "Tennis", stat: "89% Win Rate", ranking: "#2", iconType: "target" },
      { name: "James Okafor", sport: "Football", stat: "28 Goals", ranking: "#3", iconType: "trending" },
      { name: "Kai Tanaka", sport: "Swimming", stat: "3 World Records", ranking: "#4", iconType: "trophy" },
      { name: "Sofia Chen", sport: "Track & Field", stat: "10.49s 100m", ranking: "#5", iconType: "trending" },
    ]);
    console.log("Seeded athletes collection");

    // --- Ticker Scores ---
    const tickerCol = db.collection("ticker");
    await tickerCol.deleteMany({});
    await tickerCol.insertMany([
      { sport: "NBA", team1: "Lakers", score1: 112, team2: "Celtics", score2: 108, status: "Final" },
      { sport: "NFL", team1: "Chiefs", score1: 31, team2: "Eagles", score2: 28, status: "Q4 2:05" },
      { sport: "EPL", team1: "Arsenal", score1: 3, team2: "Chelsea", score2: 1, status: "FT" },
      { sport: "MLB", team1: "Yankees", score1: 5, team2: "Red Sox", score2: 4, status: "7th" },
      { sport: "NHL", team1: "Rangers", score1: 4, team2: "Bruins", score2: 2, status: "3rd" },
      { sport: "ATP", team1: "Djokovic", score1: 2, team2: "Nadal", score2: 1, status: "Live" },
      { sport: "NBA", team1: "Warriors", score1: 98, team2: "Bucks", score2: 101, status: "Q3 8:30" },
      { sport: "EPL", team1: "Man City", score1: 2, team2: "Liverpool", score2: 2, status: "HT" },
    ]);
    console.log("Seeded ticker collection");

    console.log("All collections seeded successfully!");
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    await client.close();
  }
}

seed();
