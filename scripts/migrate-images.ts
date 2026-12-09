import { PrismaClient } from "@prisma/client";
import { uploadRemote } from "../src/lib/cloudinary";

const prisma = new PrismaClient();
const cache = new Map<string, string>();

async function cloud(url: string) {
  if (!url || url.includes("res.cloudinary.com")) return url;
  const cached = cache.get(url);
  if (cached) return cached;
  const uploaded = await uploadRemote(url);
  cache.set(url, uploaded);
  return uploaded;
}

async function main() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  if (settings) {
    await prisma.siteSetting.update({
      where: { id: 1 },
      data: {
        heroImage: await cloud(settings.heroImage),
        aboutImage: await cloud(settings.aboutImage),
      },
    });
  }

  for (const row of await prisma.program.findMany()) {
    await prisma.program.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  for (const row of await prisma.story.findMany()) {
    await prisma.story.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  for (const row of await prisma.event.findMany()) {
    await prisma.event.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  for (const row of await prisma.campaign.findMany()) {
    await prisma.campaign.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  for (const row of await prisma.galleryImage.findMany()) {
    await prisma.galleryImage.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  for (const row of await prisma.teamMember.findMany()) {
    if (!row.image) continue;
    await prisma.teamMember.update({ where: { id: row.id }, data: { image: await cloud(row.image) } });
  }
  console.log(`Uploaded ${cache.size} images to Cloudinary.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
