import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";



// 수정
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  try {


    const { id } = await params;


    const body = await req.json();



    const banner = await prisma.banner.update({

      where:{
        id:Number(id)
      },


      data:{

        title: body.title || null,

        description: body.description || null,

        image: body.image

      }

    });



    return NextResponse.json(banner);



  } catch(error){


    console.error(error);


    return NextResponse.json(
      {
        error:"배너 수정 실패"
      },
      {
        status:500
      }
    );


  }

}







// 삭제
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  try{


    const { id } = await params;



    await prisma.banner.delete({

      where:{
        id:Number(id)
      }

    });



    return NextResponse.json({

      success:true

    });



  }catch(error){


    console.error(error);



    return NextResponse.json(
      {
        error:"배너 삭제 실패"
      },
      {
        status:500
      }
    );


  }

}