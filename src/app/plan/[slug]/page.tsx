import { prisma } from "@/lib/db/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ReadOnlyItinerary } from "./read-only-itinerary";

export function generateMetadata(): Metadata {
  return {
    title: "Shared Travel Plan - Vietnam Travel Planner",
    description:
      "View a shared travel plan for Vietnam created with AI-powered recommendations.",
  };
}

export default async function SharedPlanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const plan = await prisma.plan.findUnique({
    where: { slug },
  });

  if (!plan) {
    notFound();
  }

  // plan_data is stored as JSON and represents the plan object
  const planData = plan.plan_data as Record<string, unknown>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#222222",
            lineHeight: "1.43",
          }}
        >
          Shared Travel Plan
        </h1>
        <p
          className="mt-2"
          style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
        >
          Ke hoach du lich duoc chia se
        </p>
      </header>

      <ReadOnlyItinerary planData={planData} />
    </div>
  );
}
