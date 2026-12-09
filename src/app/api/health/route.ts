import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const HEALTH_CACHE_TTL_MS = 5000;

let cachedHealth: { ok: boolean; expiresAt: number } | null = null;
let inFlightHealthCheck: Promise<boolean> | null = null;

async function checkDatabaseHealthy(): Promise<boolean> {
  const now = Date.now();
  if (cachedHealth && cachedHealth.ok && cachedHealth.expiresAt > now) {
    return true;
  }

  if (!inFlightHealthCheck) {
    inFlightHealthCheck = prisma
      .$queryRaw`SELECT 1`
      .then(() => {
        cachedHealth = { ok: true, expiresAt: Date.now() + HEALTH_CACHE_TTL_MS };
        return true;
      })
      .catch((error) => {
        cachedHealth = null;
        console.error("Health check database error:", error);
        return false;
      })
      .finally(() => {
        inFlightHealthCheck = null;
      });
  }

  return inFlightHealthCheck;
}

export async function GET() {
  const ok = await checkDatabaseHealthy();
  if (ok) {
    return NextResponse.json(
      {
        status: "healthy",
        service: "htc-logistics-web",
        timestamp: new Date().toISOString(),
        database: "connected",
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      status: "unhealthy",
      error: "Database unreachable",
    },
    { status: 500 }
  );
}
