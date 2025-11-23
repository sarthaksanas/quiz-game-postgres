import express from "express";
import pg from "pg";
import bodyParser from "body-parser";
import 'dotenv/config';

const app = express();
const port = 3000;

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});
db.connect();

let quizData = [];
db.query("SELECT * FROM flag", (err, res) => {
  if (err) {
    console.error("Error executing query", err.stack);
  } else {
    quizData = res.rows;
  }
});


// app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentQuiz = {};
let totalCorrect = 0;

// async function fetchRandomQuestion() {
//     try {
//         const result = await db.query("SELECT * FROM capitals ORDER BY RANDOM() LIMIT 1");
//         return result.rows[0];
//     } catch (err) {
//         console.error("Error fetching random question:", err);
//         return null;
//     }
// }

app.get("/", async (req, res) => {
  totalCorrect = 0;
  await nextQuestion();
  console.log(currentQuiz);
  res.render("index.ejs", { question: currentQuiz });
});

app.post("/submit", (req, res) => {
  let answer = req.body.answer.trim();
  let isCorrect = false;
  if (currentQuiz.name.toLowerCase() === answer.toLowerCase()) {
    totalCorrect++;
    console.log(totalCorrect);
    isCorrect = true;
  }

  nextQuestion();
  res.render("index.ejs", {
    question: currentQuiz,
    wasCorrect: isCorrect,
    totalScore: totalCorrect,
  });
});

async function nextQuestion() {
  const randomCountry = quizData[Math.floor(Math.random() * quizData.length)];

  currentQuiz = randomCountry;
}

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});