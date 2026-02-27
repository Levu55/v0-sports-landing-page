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
      { league: "IPL", team1: { name: "Mumbai Indians", score: 186 }, team2: { name: "Chennai Super Kings", score: 172 }, time: "18.3 Overs", isLive: true },
      { league: "NHL", team1: { name: "Rangers", score: 4 }, team2: { name: "Bruins", score: 2 }, time: "3rd Period", isLive: true },
      { league: "Test Cricket", team1: { name: "India", score: 342 }, team2: { name: "Australia", score: 298 }, time: "Day 3 - Tea", isLive: true },
      { league: "FIH Hockey", team1: { name: "Netherlands", score: 3 }, team2: { name: "Germany", score: 2 }, time: "Q4 8:22", isLive: true },
      { league: "La Liga", team1: { name: "Real Madrid", score: 2 }, team2: { name: "Barcelona", score: 1 }, time: "65'", isLive: true },
      { league: "Serie A", team1: { name: "AC Milan", score: 1 }, team2: { name: "Juventus", score: 1 }, time: "HT", isLive: false },
    ]);
    console.log("Seeded scores collection");

    // --- Articles ---
    const articlesCol = db.collection("articles");
    await articlesCol.deleteMany({});
    await articlesCol.insertMany([
      { category: "Olympics", title: "Record-Breaking Performances Set the Stage for Next Season", excerpt: "Athletes from around the globe shattered expectations with historic results across multiple disciplines.", image: "/images/news-1.jpg", time: "2 hours ago", featured: true },
      { category: "Cricket", title: "India Clinches Historic Series Win Down Under", excerpt: "A stunning final-day performance seals an unforgettable Test series victory in Australia.", image: "/images/news-2.jpg", time: "3 hours ago", featured: false },
      { category: "Hockey", title: "Netherlands Dominate Hockey World Cup Opener", excerpt: "The Dutch side put on a masterclass of fast-paced hockey to cruise past Germany in the opening match.", image: "/images/news-3.jpg", time: "5 hours ago", featured: false },
      { category: "Football", title: "Last-Minute Goal Sends Fans Into Frenzy at Wembley", excerpt: "A stoppage-time winner seals the title in a season-defining match at the packed stadium.", image: "/images/news-1.jpg", time: "8 hours ago", featured: false },
    ]);
    console.log("Seeded articles collection");

    // --- Athletes ---
    const athletesCol = db.collection("athletes");
    await athletesCol.deleteMany({});
    await athletesCol.insertMany([
      { name: "Marcus Rivera", sport: "Basketball", stat: "32.4 PPG", ranking: "#1", iconType: "trophy" },
      { name: "Virat Kohli", sport: "Cricket", stat: "12,400 Runs", ranking: "#2", iconType: "trophy" },
      { name: "James Okafor", sport: "Football", stat: "28 Goals", ranking: "#3", iconType: "trending" },
      { name: "Harmanpreet Singh", sport: "Hockey", stat: "18 Intl Goals", ranking: "#4", iconType: "target" },
      { name: "Elena Voss", sport: "Tennis", stat: "89% Win Rate", ranking: "#5", iconType: "target" },
      { name: "Jasprit Bumrah", sport: "Cricket", stat: "152 Wickets", ranking: "#6", iconType: "trending" },
    ]);
    console.log("Seeded athletes collection");

    // --- Ticker Scores ---
    const tickerCol = db.collection("ticker");
    await tickerCol.deleteMany({});
    await tickerCol.insertMany([
      { sport: "NBA", team1: "Lakers", score1: 112, team2: "Celtics", score2: 108, status: "Final" },
      { sport: "IPL", team1: "MI", score1: 186, team2: "CSK", score2: 172, status: "Live" },
      { sport: "EPL", team1: "Arsenal", score1: 3, team2: "Chelsea", score2: 1, status: "78'" },
      { sport: "NHL", team1: "Rangers", score1: 4, team2: "Bruins", score2: 2, status: "3rd" },
      { sport: "Cricket", team1: "India", score1: 342, team2: "Australia", score2: 298, status: "Day 3" },
      { sport: "Hockey", team1: "Netherlands", score1: 3, team2: "Germany", score2: 2, status: "Q4" },
      { sport: "La Liga", team1: "Real Madrid", score1: 2, team2: "Barcelona", score2: 1, status: "65'" },
      { sport: "NFL", team1: "Chiefs", score1: 31, team2: "Eagles", score2: 28, status: "Q4" },
      { sport: "Serie A", team1: "AC Milan", score1: 1, team2: "Juventus", score2: 1, status: "HT" },
      { sport: "Hockey", team1: "India", score1: 2, team2: "Belgium", score2: 1, status: "Q3" },
    ]);
    console.log("Seeded ticker collection");

    // --- Schedules ---
    const schedulesCol = db.collection("schedules");
    await schedulesCol.deleteMany({});
    await schedulesCol.insertMany([
      {
        sport: "Cricket", sportColor: "#22c55e",
        matches: [
          { team1: "India", team2: "England", date: "Mar 5, 2026", time: "09:30 AM", venue: "Lord's, London", tournament: "ICC Test Championship" },
          { team1: "Australia", team2: "South Africa", date: "Mar 8, 2026", time: "10:00 AM", venue: "MCG, Melbourne", tournament: "ICC Test Championship" },
          { team1: "Mumbai Indians", team2: "Royal Challengers", date: "Mar 12, 2026", time: "07:30 PM", venue: "Wankhede Stadium", tournament: "IPL 2026" },
          { team1: "Pakistan", team2: "New Zealand", date: "Mar 15, 2026", time: "02:00 PM", venue: "Gaddafi Stadium", tournament: "ODI Series" },
        ],
      },
      {
        sport: "Hockey", sportColor: "#3b82f6",
        matches: [
          { team1: "Netherlands", team2: "Australia", date: "Mar 3, 2026", time: "06:00 PM", venue: "Wagener Stadium", tournament: "FIH Pro League" },
          { team1: "India", team2: "Argentina", date: "Mar 6, 2026", time: "07:30 PM", venue: "Kalinga Stadium", tournament: "FIH Pro League" },
          { team1: "Belgium", team2: "Germany", date: "Mar 10, 2026", time: "05:00 PM", venue: "Wilrijkse Plein", tournament: "FIH Pro League" },
          { team1: "Great Britain", team2: "Spain", date: "Mar 14, 2026", time: "04:00 PM", venue: "Lee Valley", tournament: "FIH Pro League" },
        ],
      },
      {
        sport: "Football", sportColor: "#ef4444",
        matches: [
          { team1: "Man City", team2: "Liverpool", date: "Mar 2, 2026", time: "04:30 PM", venue: "Etihad Stadium", tournament: "Premier League" },
          { team1: "Real Madrid", team2: "Atletico Madrid", date: "Mar 4, 2026", time: "09:00 PM", venue: "Santiago Bernabeu", tournament: "La Liga" },
          { team1: "Bayern Munich", team2: "Dortmund", date: "Mar 9, 2026", time: "06:30 PM", venue: "Allianz Arena", tournament: "Bundesliga" },
          { team1: "Inter Milan", team2: "Napoli", date: "Mar 13, 2026", time: "08:45 PM", venue: "San Siro", tournament: "Serie A" },
        ],
      },
    ]);
    console.log("Seeded schedules collection");

    console.log("All collections seeded successfully!");
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    await client.close();
  }
}

seed();
