import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";

const admins = [
  { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
  { email: process.env.ADMIN_EMAIL_2, password: process.env.ADMIN_PASSWORD_2 },
].filter(
  (a): a is { email: string; password: string } => !!a.email && !!a.password
);

async function main() {
  if (admins.length === 0) {
    throw new Error("Set at least ADMIN_EMAIL and ADMIN_PASSWORD in .env");
  }

  for (const { email, password } of admins) {
    const passwordHash = await bcrypt.hash(password, 12);
    const admin = await prisma.user.upsert({
      where: { email },
      update: { passwordHash, role: "ADMIN" },
      create: {
        email,
        passwordHash,
        role: "ADMIN",
        name: "Admin",
      },
    });
    console.log(`Admin user ready: ${admin.email}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
