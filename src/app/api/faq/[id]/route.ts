import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";




// 답변 등록 / 수정

export async function PUT(
req: Request,
context: {
  params: Promise<{ id:string }>
}

){


const {id} = await context.params;


const faqId = Number(id);


const body = await req.json();



const faq = await prisma.fAQ.update({

where:{
id:faqId
},

data:{

answer:body.answer,

status:"완료"

}

});



return NextResponse.json(faq);

}







// 삭제

export async function DELETE(
req: Request,
context: {
  params: Promise<{ id:string }>
}

){


const {id} = await context.params;


const faqId = Number(id);



await prisma.fAQ.delete({

where:{
id:faqId
}

});



return NextResponse.json({

success:true

});


}