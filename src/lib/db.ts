import { PrismaClient } from "@prisma/client";
import { createMockPrisma } from "./mock-db";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function initPrisma(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    console.warn("[AI Studio] DATABASE_URL not configured — using in-memory mock database");
    return createMockPrisma() as unknown as PrismaClient;
  }
  try {
    return new PrismaClient({
      log: ["query"],
    });
  } catch (err) {
    console.warn("[AI Studio] Database not connected — using mock:", err);
    return createMockPrisma() as unknown as PrismaClient;
  }
}

export const db: PrismaClient = globalForPrisma.prisma ?? initPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;