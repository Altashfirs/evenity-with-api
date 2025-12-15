import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const config = {
  dbUrl: process.env.DATABASE_URL || "postgresql://username:password@localhost:5432/evenity_db",
};

// Configure PostgreSQL pool
const pool = new Pool({
  connectionString: config.dbUrl,
});

const adapter = new PrismaPg(pool);

export { adapter, config };