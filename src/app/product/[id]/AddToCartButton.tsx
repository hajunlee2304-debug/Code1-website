"use client";

export default function AddToCartButton({
  productId,
}: {
  productId: number;
}) {
  async function addCart() {
    const userData = localStorage.getItem("user");

    if (!userData) {
      alert("로그인이 필요합니다.");
      return;
    }

    const user = JSON.parse(userData);

    const res = await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.id,
        productId,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("장바구니에 담았습니다.");
    } else {
      alert(data.error ?? "실패");
    }
  }

  return (
    <button
      onClick={addCart}
      className="
        flex-1
        bg-gray-900
        hover:bg-gray-800
        text-white
        py-4
        rounded-lg
        font-bold
      "
    >
      장바구니
    </button>
  );
}