import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// 배너 가져오기
export async function GET() {
  try {
    const banners = await prisma.banner.findMany({
      where: {
        active: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(banners);

  } catch (error) {
    return NextResponse.json(
      { error: "배너 불러오기 실패" },
      { status: 500 }
    );
  }
}


// 배너 추가
export async function POST(req: Request) {

  try {

    const body = await req.json();

    const banner = await prisma.banner.create({
      data:{
        title: body.title,
        description: body.description,
        image: body.image,
      }
    });


    return NextResponse.json(banner);


  } catch(error){

    return NextResponse.json(
      {error:"배너 생성 실패"},
      {status:500}
    );

  }
}