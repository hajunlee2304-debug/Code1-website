import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";




// FAQ 목록

export async function GET(){


const faqs = await prisma.fAQ.findMany({

orderBy:{
createdAt:"desc"
}

});


return NextResponse.json(faqs);


}







// FAQ 등록

export async function POST(req:Request){


const body = await req.json();



const faq = await prisma.fAQ.create({

data:{


name: body.name,

email: body.email,


question: body.question,


}


});



return NextResponse.json(faq);


}