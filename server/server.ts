import express from "express";
import morgan from "morgan";

// ℹ️ Load environment variables from the .env file (if available)
try {
  process.loadEnvFile()
} catch(error) {
  console.warn(".env file not found, using default environment variables")
}

// STATIC DATA
// Import the provided files with JSON data of students and cohorts here:
// ...


// INITIALIZE EXPRESS APP - https://expressjs.com/en/4x/api.html#express
const app = express();


// MIDDLEWARE
// Set up CORS middleware here:
// ...

app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ROUTES - https://expressjs.com/en/starter/basic-routing.html

//  This is just a test route. Can be left and used for checking if the server is running.
app.get("/", (req, res) => {
  res.json({message: "Server is running!"});
});

// Start working on the routes here:
// ...

// START SERVER
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
