import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";


export async function POST(req: Request) {

  try {

    const body = await req.json();

    console.log(body);


    const { email, password, name } = body;


    if (!email || !password) {
      return NextResponse.json(
        {
          error: "이메일과 비밀번호를 입력해주세요."
        },
        {
          status: 400
        }
      );
    }


    // 이메일 중복 확인
    const existingUser = await prisma.user.findUnique({
      where: {
        email
      }
    });


    if (existingUser) {
      return NextResponse.json(
        {
          error: "이미 가입된 이메일입니다."
        },
        {
          status: 400
        }
      );
    }


    // 비밀번호 암호화
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    // 유저 생성
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });


    return NextResponse.json(
      {
        message: "회원가입 성공",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      }
    );


  } catch (error) {

    console.error("REGISTER ERROR:", error);


    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다."
      },
      {
        status: 500
      }
    );

  }

}