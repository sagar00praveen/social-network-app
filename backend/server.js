console.log("STEP 1 -> Starting server");

const express = require("express");
const cors = require("cors");
require("dotenv").config();

console.log("STEP 2 -> Packages loaded");

const driver = require("./db");

console.log("STEP 3 -> Neo4j driver loaded");

const app = express();

console.log("STEP 4 -> App created");

app.use(cors());
app.use(express.json());

console.log("STEP 5 -> Middleware loaded");


// HOME
app.get("/", (req, res) => {
  console.log("HOME ROUTE HIT");

  res.send("Neo4j Social Network API ");
});


// ADD USER
app.post("/api/add-user", async (req, res) => {

  console.log("ADD USER ROUTE HIT");

  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  console.log("SESSION CREATED");

  try {

    const { name } = req.body;

    console.log("REQUEST BODY:", req.body);

    const result = await session.run(
      `
      CREATE (p:Person {name: $name})
      RETURN p
      `,
      { name }
    );

    console.log("USER CREATED");

    res.json({
      success: true,
      message: "User added successfully",
      data: result.records[0]
        .get("p")
        .properties,
    });

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });

  } finally {

    console.log("CLOSING SESSION");

    await session.close();
  }
});


// GET USERS
app.get("/api/users", async (req, res) => {

  console.log("GET USERS ROUTE HIT");

  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {

    const result = await session.run(
      `
      MATCH (p:Person)
      RETURN p
      `
    );

    console.log("QUERY EXECUTED");

    const users = result.records.map((record) => {
      return record.get("p").properties;
    });

    console.log("USERS:", users);

    res.json(users);

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });

  } finally {

    console.log("SESSION CLOSED");

    await session.close();
  }
});


// ADD FRIEND
app.post("/api/add-friend", async (req, res) => {

  console.log("ADD FRIEND ROUTE HIT");

  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {

    const { from, to } = req.body;

    console.log("FROM:", from);
    console.log("TO:", to);

    await session.run(
      `
      MATCH (a:Person {name: $from})
      MATCH (b:Person {name: $to})
      CREATE (a)-[:FRIEND]->(b)
      `,
      { from, to }
    );

    console.log("FRIEND CONNECTION CREATED");

    res.json({
      success: true,
      message: "Friend added successfully",
    });

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });

  } finally {

    console.log("SESSION CLOSED");

    await session.close();
  }
});


// GET FRIENDS
app.get("/api/friends/:name", async (req, res) => {

  console.log("GET FRIENDS ROUTE HIT");

  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {

    const { name } = req.params;

    console.log("NAME:", name);

    const result = await session.run(
      `
      MATCH (p:Person {name: $name})-[:FRIEND]->(friend)
      RETURN friend
      `,
      { name }
    );

    console.log("QUERY EXECUTED");

    const friends = result.records.map((record) => {
      return record.get("friend").properties;
    });

    console.log("FRIENDS:", friends);

    res.json(friends);

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });

  } finally {

    console.log("SESSION CLOSED");

    await session.close();
  }
});


const PORT = process.env.PORT || 8000;

console.log("STEP 6 -> Starting server");

app.listen(PORT, () => {
  console.log(
    `STEP 7 -> Server running on port ${PORT}`
  );
});