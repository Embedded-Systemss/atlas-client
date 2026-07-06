import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { generateLicenseKey } from "../src/lib/utils";

const prisma = new PrismaClient();

async function main() {
  // --- Admin user -----------------------------------------------------
  const adminPasswordHash = await bcrypt.hash("ChangeMe123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@atlasclient.app" },
    update: {},
    create: {
      email: "admin@atlasclient.app",
      username: "admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
      emailVerified: new Date(),
      licenses: {
        create: { key: generateLicenseKey(), plan: "LIFETIME", maxHwids: 5 },
      },
    },
  });
  console.log(`Seeded admin user: ${admin.email} (password: ChangeMe123! — change immediately)`);

  // --- Modules ----------------------------------------------------------
  const modules = [
    { name: "Aim Assist", category: "COMBAT", description: "Refined targeting assistance tuned for competitive play." },
    { name: "Auto Block", category: "COMBAT", description: "Automatically times defensive actions during combat." },
    { name: "Fast Break", category: "MISC", description: "Reduces animation delay on breakable objects." },
    { name: "Auto Reconnect", category: "UTILITY", description: "Reconnects automatically after unexpected disconnects." },
    { name: "Clear Vision", category: "RENDER", description: "Removes visual clutter for a cleaner field of view." },
    { name: "Custom HUD", category: "CLIENT", description: "A fully repositionable, themeable heads-up display." },
    { name: "Terrain Scanner", category: "BASE_FINDING", description: "Highlights notable terrain features on your map." },
  ] as const;

  for (const m of modules) {
    await prisma.module.upsert({
      where: { slug: m.name.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: {
        name: m.name,
        slug: m.name.toLowerCase().replace(/\s+/g, "-"),
        description: m.description,
        category: m.category as any,
        version: "1.0.0",
      },
    });
  }
  console.log(`Seeded ${modules.length} modules.`);

  // --- Latest release -----------------------------------------------------
  await prisma.release.upsert({
    where: { version: "2.4.0" },
    update: {},
    create: {
      version: "2.4.0",
      patchNotes: "Improved stability, added Terrain Scanner module, fixed HUD scaling on ultrawide displays.",
      fileUrl: "https://cdn.example.com/atlas-client/AtlasClient-2.4.0-setup.exe",
      fileSizeMb: 48.2,
      isLatest: true,
    },
  });
  console.log("Seeded latest release v2.4.0.");

  // --- Announcement -----------------------------------------------------
  await prisma.announcement.create({
    data: {
      title: "Welcome to Atlas Client",
      body: "Thanks for joining! Check the Downloads tab for the latest release and patch notes.",
      isPinned: true,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
