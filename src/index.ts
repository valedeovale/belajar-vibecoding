import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia();

app.get("/", async () => {
  try {
    const allUsers = await db.select().from(users);
    return {
      success: true,
      message: "Database connection and query successful!",
      data: allUsers,
    };
  } catch (error) {
    console.error("Database query failed:", error);
    return {
      success: false,
      message: "Failed to connect or query database",
      error: error instanceof Error ? error.message : String(error),
    };
  }
});

app.listen(Number(process.env.PORT) || 3000, () => {
  console.log(`🦊 Server is running at http://${app.server?.hostname}:${app.server?.port}`);
});
