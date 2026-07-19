"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {

  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("user");

    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  function logout() {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  }

  return (
    <header className="w-full bg-white border-b border-gray-200">

      <div
        className="
        max-w-7xl
        mx-auto
        h-16
        flex
        items-center
        justify-between
        px-6
      "
      >

        {/* 로고 */}
<Link
  href="/"
  className="
    flex
    items-center
  "
>

<img

src="https://cdn.discordapp.com/attachments/1512061987427848194/1528307541807726683/image.png?ex=6a5dd2d0&is=6a5c8150&hm=e89ba25b40cdb7dd76fe2d0125f34c44777ded4c025bc6552d70a6290965bf3a&"

alt="Code1"

className="
h-10
w-auto
object-contain
"

/>

</Link>

        {/* 검색 */}
        <input
          type="text"
          placeholder="상품을 검색해보세요..."
          className="
            w-[500px]
            border
            rounded-lg
            px-4
            py-2
          "
        />

        {/* 메뉴 */}
        <div className="flex items-center gap-5 text-gray-700">

          {/* 장바구니 */}
          <Link
            href="/cart"
            className="
              hover:text-blue-600
              font-semibold
            "
          >
            🛒 장바구니
          </Link>

          {user ? (
            <>
              <span>
                {user.name}님
              </span>

              <Link
                href="/mypage"
                className="hover:text-blue-600"
              >
                마이페이지
              </Link>

              <button
                onClick={logout}
                className="hover:text-red-500"
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hover:text-blue-600"
              >
                로그인
              </Link>

              <Link
                href="/register"
                className="hover:text-blue-600"
              >
                회원가입
              </Link>
            </>
          )}

        </div>

      </div>

    </header>
  );
}