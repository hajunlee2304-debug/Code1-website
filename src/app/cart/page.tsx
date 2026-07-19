"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("user");

    if (!data) {
      setLoading(false);
      return;
    }

    const userData = JSON.parse(data);

    setUser(userData);

    loadCart(userData.id);
  }, []);

  async function loadCart(userId: number) {
    setLoading(true);

    try {
      const res = await fetch(`/api/cart?userId=${userId}`, {
        cache: "no-store",
      });

      const data = await res.json();

      setCart(data);
    } finally {
      setLoading(false);
    }
  }

  async function removeItem(itemId: number) {
    if (!confirm("삭제하시겠습니까?")) return;

    await fetch("/api/cart", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        itemId,
      }),
    });

    loadCart(user.id);
  }

  const total =
    cart?.items?.reduce(
      (sum: number, item: any) =>
        sum + item.product.price * item.quantity,
      0
    ) ?? 0;

  return (
    <main className="min-h-screen bg-gray-100">

      <Header />
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-5">

        <h1 className="text-3xl font-bold mb-8">
          장바구니
        </h1>

        {!user ? (

          <div className="bg-white rounded-xl shadow p-10 text-center">

            <p className="text-xl font-bold">
              로그인이 필요합니다.
            </p>

          </div>

        ) : loading ? (

          <p>불러오는 중...</p>

        ) : cart?.items?.length ? (

          <>
            <div className="space-y-5">

{cart.items.map((item: any) => (

  <div
    key={item.id}
    className="bg-white rounded-xl shadow p-5 flex gap-5"
  >

    <img
      src={
        item.product.image ??
        item.product.images?.[0]?.url ??
        "/no-image.png"
      }
      className="w-36 h-36 rounded-lg object-cover"
      alt={item.product.name}
    />

    <div className="flex-1">

      <h2 className="text-xl font-bold">
        {item.product.name}
      </h2>

      <p className="text-blue-600 font-bold mt-2">
        {item.product.price.toLocaleString()}원
      </p>

      <p className="mt-2">
        수량 : {item.quantity}
      </p>

      <div className="flex gap-3 mt-5">

        {item.product.purchaseUrl ? (

          <a
            href={item.product.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-2
              rounded-lg
              font-bold
            "
          >
            구매하기
          </a>

        ) : (

          <button
            disabled
            className="
              bg-gray-400
              text-white
              px-5
              py-2
              rounded-lg
              cursor-not-allowed
            "
          >
            구매 링크 없음
          </button>

        )}

        <button
          onClick={() => removeItem(item.id)}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-5
            py-2
            rounded-lg
          "
        >
          삭제
        </button>

      </div>

    </div>

  </div>

))}
            </div>

            <div className="mt-8 bg-white rounded-xl shadow p-6 flex justify-between items-center">

              <span className="text-2xl font-bold">
                총 금액
              </span>

              <span className="text-3xl font-bold text-blue-600">
                {total.toLocaleString()}원
              </span>

            </div>

          </>

        ) : (

          <div className="bg-white rounded-xl shadow p-10 text-center">

            <p className="text-xl font-bold">
              장바구니가 비어 있습니다.
            </p>

          </div>

        )}

      </div>

    </main>
  );
}