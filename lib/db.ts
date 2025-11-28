// ...existing code...
import { Pool } from "pg";

declare global {
  // avoid creating multiple pools in dev HMR
  // eslint-disable-next-line @typescript-eslint/naming-convention
  var __pgPool: Pool | undefined;
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("Missing DATABASE_URL in environment");
}

const pool = global.__pgPool ?? new Pool({ connectionString });

if (process.env.NODE_ENV === "development") {
  global.__pgPool = pool;
}

export default pool;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const query = (text: string, params?: any[]) => pool.query(text, params);