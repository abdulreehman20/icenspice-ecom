import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

/**
 * Default categories (isDefault: true).
 * Run: bunx prisma db seed
 *
 * Admin bootstrap: prefer actions/auth.ts bootstrapAdminAction
 * with ADMIN_BOOTSTRAP_* after migrate.
 */

export const DEFAULT_CATEGORIES = [
  { name: "Combos", slug: "combos", sortOrder: 1 },
  { name: "Platters", slug: "platters", sortOrder: 2 },
  { name: "Starters", slug: "starters", sortOrder: 3 },
  { name: "Arabic Wraps", slug: "arabic-wraps", sortOrder: 4 },
  { name: "Burgers & Broast", slug: "burgers-and-broast", sortOrder: 5 },
  { name: "Zinger & Gourmet", slug: "zinger-and-gourmet", sortOrder: 6 },
  { name: "Hot N Roll", slug: "hot-n-roll", sortOrder: 7 },
  { name: "BBQ", slug: "bbq", sortOrder: 8 },
  { name: "Sandwiches", slug: "sandwiches", sortOrder: 9 },
  { name: "Chinese", slug: "chinese", sortOrder: 10 },
  { name: "Sidelines", slug: "sidelines", sortOrder: 11 },
] as const;

const NORTH_NAZIMABAD_BLOCKS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
] as const;

export const DEFAULT_DELIVERY_AREAS = [
  ...NORTH_NAZIMABAD_BLOCKS.map((block) => ({
    name: `North Nazimabad Block ${block}`,
    slug: `north-nazimabad-block-${block.toLowerCase()}`,
    fee: 250,
  })),
  { name: "Nazimabad No. 1", slug: "nazimabad-no-1", fee: 250 },
  { name: "Nazimabad No. 2", slug: "nazimabad-no-2", fee: 250 },
  { name: "Nazimabad No. 3", slug: "nazimabad-no-3", fee: 250 },
  { name: "Nazimabad No. 4", slug: "nazimabad-no-4", fee: 250 },
  { name: "Nazimabad No. 5", slug: "nazimabad-no-5", fee: 250 },
  { name: "Nazimabad No. 6", slug: "nazimabad-no-6", fee: 250 },
  { name: "Nazimabad No. 7", slug: "nazimabad-no-7", fee: 250 },
  { name: "Paposh Nagar", slug: "paposh-nagar", fee: 250 },
] as const;


async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set");
  }

  const adapter = new PrismaPg({ connectionString: databaseUrl });
  const db = new PrismaClient({ adapter });

  try {
    for (const category of DEFAULT_CATEGORIES) {
      await db.category.upsert({
        where: { slug: category.slug },
        create: {
          name: category.name,
          slug: category.slug,
          sortOrder: category.sortOrder,
          isDefault: true,
        },
        update: {
          name: category.name,
          sortOrder: category.sortOrder,
          isDefault: true,
        },
      });
    }
    console.log(`Seeded ${DEFAULT_CATEGORIES.length} default categories.`);

    await db.storeSettings.upsert({
      where: { id: "default" },
      create: { id: "default", taxPercent: 15 },
      update: {},
    });

    for (const area of DEFAULT_DELIVERY_AREAS) {
      await db.deliveryArea.upsert({
        where: { slug: area.slug },
        create: {
          name: area.name,
          slug: area.slug,
          fee: area.fee,
        },
        update: {
          name: area.name,
          fee: area.fee,
        },
      });
    }
    console.log(`Seeded ${DEFAULT_DELIVERY_AREAS.length} delivery areas.`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
