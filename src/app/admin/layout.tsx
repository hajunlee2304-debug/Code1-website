"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";


export default function AdminLayout({

children

}:{

children: React.ReactNode;

}){


const pathname = usePathname();

const router = useRouter();



// 로그인 페이지에서는 관리자 레이아웃 제거
if(pathname === "/admin/login"){

return children;

}




async function logout(){


await fetch("/api/admin/logout",{

method:"POST"

});


router.push("/admin/login");

router.refresh();


}




return (

<div className="
min-h-screen
bg-gray-100
flex
">


{/* 사이드바 */}

<aside className="
w-64
bg-black
text-white
min-h-screen
p-6
">


<h1 className="
text-2xl
font-black
mb-10
">

Code 1

</h1>




<nav className="
space-y-3
">



<Link

href="/admin"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

🏠 대시보드

</Link>




<Link

href="/admin/products"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

📦 상품 관리

</Link>




<Link

href="/admin/banners"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

🖼 배너 관리

</Link>




<Link

href="/admin/notices"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

📢 공지 관리

</Link>





<Link

href="/admin/faq"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

❓ FAQ 관리

</Link>





<Link

href="/admin/about"

className="
block
px-4
py-3
rounded-lg
hover:bg-gray-800
"

>

🏢 회사소개 관리

</Link>




</nav>





<button

onClick={logout}

className="
mt-10
w-full
bg-red-600
py-3
rounded-lg
font-bold
hover:bg-red-700
"

>

로그아웃

</button>



</aside>





{/* 메인 영역 */}

<main className="
flex-1
p-10
">


{children}


</main>



</div>


)

}