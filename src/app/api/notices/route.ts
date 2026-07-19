import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// 공지 가져오기
export async function GET(){

const notices = await prisma.notice.findMany({
orderBy:{
createdAt:"desc"
}
});


return NextResponse.json(notices);

}




// 공지 등록
export async function POST(req:Request){

const body = await req.json();


const notice = await prisma.notice.create({

data:{
title:body.title,
content:body.content
}

});


return NextResponse.json(notice);

}