import { resolve } from "node:path";
import neug from "@neug-ai/neug";

const [, , directory, cypher] = process.argv;
if (!directory || !cypher) {
  console.error("Usage: node query.mjs <database-directory> '<read-only Cypher>'");
  process.exit(2);
}
const database = new neug.Database({ databasePath: resolve(directory), mode: "r" });
const connection = database.connect();
try {
  const result = connection.execute(cypher, "read");
  try {
    console.log(JSON.stringify({ columns: result.columnNames(), rows: [...result] },
      (_, value) => typeof value === "bigint" ? value.toString() : value, 2));
  } finally {
    result.close();
  }
} finally {
  connection.close();
  database.close();
}
