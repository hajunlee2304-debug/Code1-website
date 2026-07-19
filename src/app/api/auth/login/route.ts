import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";


export async function POST(req: Request) {

  try {

    const { email, password } = await req.json();


    if(!email || !password){

      return NextResponse.json(
        {
          error:"이메일과 비밀번호를 입력해주세요."
        },
        {
          status:400
        }
      );

    }


    const user = await prisma.user.findUnique({
      where:{
        email
      }
    });


    if(!user){

      return NextResponse.json(
        {
          error:"존재하지 않는 계정입니다."
        },
        {
          status:400
        }
      );

    }



    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );


    if(!passwordMatch){

      return NextResponse.json(
        {
          error:"비밀번호가 틀렸습니다."
        },
        {
          status:400
        }
      );

    }



    return NextResponse.json({

      message:"로그인 성공",

      user:{
        id:user.id,
        email:user.email,
        name:user.name,
        role:user.role
      }

    });



  } catch(error){

    console.error("LOGIN ERROR:", error);


    return NextResponse.json(
      {
        error:"서버 오류가 발생했습니다."
      },
      {
        status:500
      }
    );

  }

}