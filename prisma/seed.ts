import { readFileSync } from "node:fs";
import path from "node:path";
import { HandoverMode, PrismaClient, ReadinessLevel } from "@prisma/client";
import { getAiProvider } from "../src/server/ai";
import { toPgVectorLiteral } from "../src/server/db";

interface SeedProject {
  slug: string;
  repoFullName: string;
  repoUrl: string;
  title: string;
  summary: string;
  tags: string[];
  stack: string[];
  readiness: ReadinessLevel;
  licence: string;
  mode: HandoverMode;
  whatWorks: string[];
  whatMissing: string[];
  linkedinText: string;
}

interface SeedNeed {
  title: string;
  description: string;
  tags: string[];
  withDemoResponse?: boolean;
}

interface SeedFile {
  demoAuthor: {
    githubLogin: string;
    name: string;
    email: string;
    image: string;
  };
  projects: SeedProject[];
  needs: SeedNeed[];
}

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const seedPath = path.resolve(process.cwd(), "prisma/seed/projects.json");
  const raw = readFileSync(seedPath, "utf8");
  const data = JSON.parse(raw) as SeedFile;
  const ai = getAiProvider();

  console.info(`Seeding ShelfLife database using AI provider: ${ai.name}`);

  const author = await prisma.user.upsert({
    where: { githubLogin: data.demoAuthor.githubLogin },
    update: {
      name: data.demoAuthor.name,
      image: data.demoAuthor.image,
    },
    create: {
      githubLogin: data.demoAuthor.githubLogin,
      name: data.demoAuthor.name,
      email: data.demoAuthor.email,
      image: data.demoAuthor.image,
    },
  });

  let salonProjectId: string | null = null;

  for (const project of data.projects) {
    const saved = await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        summary: project.summary,
        tags: project.tags,
        stack: project.stack,
        readiness: project.readiness,
        licence: project.licence,
        mode: project.mode,
        whatWorks: project.whatWorks,
        whatMissing: project.whatMissing,
        linkedinText: project.linkedinText,
        repoUrl: project.repoUrl,
        repoFullName: project.repoFullName,
        published: true,
      },
      create: {
        slug: project.slug,
        ownerId: author.id,
        repoUrl: project.repoUrl,
        repoFullName: project.repoFullName,
        title: project.title,
        summary: project.summary,
        tags: project.tags,
        stack: project.stack,
        readiness: project.readiness,
        licence: project.licence,
        mode: project.mode,
        whatWorks: project.whatWorks,
        whatMissing: project.whatMissing,
        linkedinText: project.linkedinText,
        published: true,
      },
    });

    if (project.slug === "salonbook-rezerwacje-kosmetyczne") {
      salonProjectId = saved.id;
    }

    const embedText = [
      project.title,
      project.summary,
      project.tags.join(" "),
      project.whatWorks.join(" "),
      project.stack.join(" "),
    ].join("\n");

    const embedding = await ai.embed(embedText, "RETRIEVAL_DOCUMENT");
    const vectorLiteral = toPgVectorLiteral(embedding);

    await prisma.$executeRaw`
      UPDATE "Project"
      SET "embedding" = ${vectorLiteral}::vector
      WHERE "id" = ${saved.id}
    `;
  }

  for (const need of data.needs) {
    const existing = await prisma.need.findFirst({
      where: { title: need.title },
    });

    const savedNeed =
      existing ??
      (await prisma.need.create({
        data: {
          title: need.title,
          description: need.description,
          tags: need.tags,
        },
      }));

    const embedding = await ai.embed(
      `${need.title}\n${need.description}\n${need.tags.join(" ")}`,
      "RETRIEVAL_DOCUMENT",
    );
    const vectorLiteral = toPgVectorLiteral(embedding);

    await prisma.$executeRaw`
      UPDATE "Need"
      SET "embedding" = ${vectorLiteral}::vector
      WHERE "id" = ${savedNeed.id}
    `;

    if (need.withDemoResponse) {
      const responseCount = await prisma.needResponse.count({
        where: { needId: savedNeed.id },
      });
      if (responseCount === 0) {
        await prisma.needResponse.create({
          data: {
            needId: savedNeed.id,
            authorId: author.id,
            projectId: salonProjectId,
            repoUrl: "https://github.com/marek-dev/terminarz-studio",
            message:
              "Mam prosty kalendarz rezerwacji Terminarz Studio — w jeden weekend mogę go dostosować do rezerwacji trzech sal w domu kultury.",
          },
        });
      }
    }
  }

  console.info(
    `Seed complete: ${data.projects.length} projects and ${data.needs.length} needs ready.`,
  );
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
