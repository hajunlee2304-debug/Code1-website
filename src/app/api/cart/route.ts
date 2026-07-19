import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 장바구니 조회
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const userId = Number(searchParams.get("userId"));

    if (!userId) {
      return NextResponse.json(
        { error: "userId 필요" },
        { status: 400 }
      );
    }

    const cart = await prisma.cart.findUnique({
      where: {
        userId,
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(cart);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "장바구니 조회 실패",
      },
      {
        status: 500,
      }
    );
  }
}

// 장바구니 추가
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { userId, productId } = body;

    let cart = await prisma.cart.findUnique({
      where: {
        userId,
      },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId,
        },
      });
    }

    const item = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    if (item) {
      await prisma.cartItem.update({
        where: {
          id: item.id,
        },
        data: {
          quantity: {
            increment: 1,
          },
        },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity: 1,
        },
      });
    }

    return NextResponse.json({
      message: "장바구니에 추가되었습니다.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "장바구니 추가 실패",
      },
      {
        status: 500,
      }
    );
  }
}

// 장바구니 삭제
export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    const { itemId } = body;

    await prisma.cartItem.delete({
      where: {
        id: itemId,
      },
    });

    return NextResponse.json({
      message: "삭제 완료",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "삭제 실패",
      },
      {
        status: 500,
      }
    );
  }
}