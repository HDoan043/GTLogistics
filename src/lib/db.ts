import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  handlersInstalled?: boolean;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error"],
  });

globalForPrisma.prisma = prisma;

if (!globalForPrisma.handlersInstalled && typeof process !== "undefined") {
  globalForPrisma.handlersInstalled = true;
  process.on("unhandledRejection", (reason: any) => {
    const msg = String(reason?.message || reason || "");
    if (msg.includes("Closed") || msg.includes("PostgreSQL connection") || msg.includes("kind: Closed")) {
      return;
    }
    console.error("Unhandled rejection:", reason);
  });
  process.on("uncaughtException", (error: any) => {
    const msg = String(error?.message || error || "");
    if (msg.includes("Closed") || msg.includes("PostgreSQL connection") || msg.includes("kind: Closed")) {
      return;
    }
    console.error("Uncaught exception:", error);
  });
}
