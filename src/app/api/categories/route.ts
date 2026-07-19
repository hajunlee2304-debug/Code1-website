import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      select: {
        category: true,
      },
    });

    const categories = [
      "전체",
      ...new Set(
        products
          .map((p: any) => p.category)
          .filter((c: any) => c && c.trim() !== "")
      ),
    ];

    return NextResponse.json(categories);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "카테고리 조회 실패",
      },
      {
        status: 500,
      }
    );
  }
}