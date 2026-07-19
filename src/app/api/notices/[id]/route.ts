import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// 조회
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params;

  const notice = await prisma.notice.findUnique({
    where:{
      id:Number(id)
    }
  });


  if(!notice){

    return NextResponse.json(
      {
        message:"공지사항을 찾을 수 없습니다."
      },
      {
        status:404
      }
    );

  }


  return NextResponse.json(notice);

}





// 삭제
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
){

  const { id } = await params;


  await prisma.notice.delete({

    where:{
      id:Number(id)
    }

  });


  return NextResponse.json({
    message:"삭제 완료"
  });

}






// 수정
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
){

  const { id } = await params;


  const body = await req.json();



  const notice = await prisma.notice.update({

    where:{
      id:Number(id)
    },


    data:{
      title:body.title,
      content:body.content
    }

  });



  return NextResponse.json(notice);

}