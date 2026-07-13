import { config } from "dotenv";
import bcrypt from "bcryptjs";

// Load .env.local (Next.js's convention) before touching the DB helpers.
config({ path: ".env.local" });

import { connectToDatabase } from "../src/lib/mongodb";
import { User } from "../src/models/User";

async function seed() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env.local before seeding."
    );
  }

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters long.");
  }

  await connectToDatabase();

  const passwordHash = await bcrypt.hash(password, 12);

  const result = await User.findOneAndUpdate(
    { email },
    {
      $set: { name, password: passwordHash, role: "admin" },
      $setOnInsert: { email },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  console.log(`Admin account ready: ${result.email} (${result.role})`);
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
