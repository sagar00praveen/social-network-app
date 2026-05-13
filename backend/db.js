console.log("DB STEP 1 -> Loading neo4j driver");

const neo4j = require("neo4j-driver");

console.log("DB STEP 2 -> Loading dotenv");

require("dotenv").config();

console.log("DB STEP 3 -> Creating driver");

const driver = neo4j.driver(
  process.env.NEO4J_URI,

  neo4j.auth.basic(
    process.env.NEO4J_USERNAME,
    process.env.NEO4J_PASSWORD
  )
);

console.log("DB STEP 4 -> Driver created");

module.exports = driver;