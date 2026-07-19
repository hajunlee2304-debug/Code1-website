import { prisma } from "@/lib/prisma";


async function getStats(){


const products = await prisma.product.count();


const banners = await prisma.banner.count();


const notices = await prisma.notice.count();


const faqWaiting = await prisma.fAQ.count({

where:{

status:"대기"

}

});



return {

products,

banners,

notices,

faqWaiting

};


}





export default async function AdminPage(){


const stats = await getStats();





return (

<main>



<h1 className="
text-4xl
font-black
text-gray-900
">

Code 1 관리자

</h1>



<p className="
mt-2
text-gray-600
font-bold
">

사이트 현황을 확인하세요.

</p>







<div className="
grid
grid-cols-4
gap-6
mt-10
">







<div className="
bg-white
rounded-xl
shadow
p-6
">

<h2 className="
font-black
text-gray-900
">

📦 상품

</h2>


<p className="
text-4xl
font-black
mt-5
">

{stats.products}

</p>


<span className="
text-gray-500
">

등록 상품

</span>


</div>








<div className="
bg-white
rounded-xl
shadow
p-6
">

<h2 className="
font-black
text-gray-900
">

🖼 배너

</h2>


<p className="
text-4xl
font-black
mt-5
">

{stats.banners}

</p>


<span className="
text-gray-500
">

등록 배너

</span>


</div>








<div className="
bg-white
rounded-xl
shadow
p-6
">

<h2 className="
font-black
text-gray-900
">

📢 공지

</h2>


<p className="
text-4xl
font-black
mt-5
">

{stats.notices}

</p>


<span className="
text-gray-500
">

공지사항

</span>


</div>








<div className="
bg-white
rounded-xl
shadow
p-6
">

<h2 className="
font-black
text-gray-900
">

❓ FAQ

</h2>


<p className="
text-4xl
font-black
mt-5
">

{stats.faqWaiting}

</p>


<span className="
text-gray-500
">

답변 대기

</span>


</div>







</div>







<div className="
mt-10
bg-white
rounded-xl
shadow
p-8
">


<h2 className="
text-2xl
font-black
text-gray-900
">

빠른 관리

</h2>



<div className="
grid
grid-cols-3
gap-5
mt-6
">



<a
href="/admin/products"
className="
border
rounded-lg
p-5
font-bold
hover:bg-gray-50
text-gray-900
"
>

상품 관리 →

</a>




<a
href="/admin/notices"
className="
border
rounded-lg
p-5
font-bold
hover:bg-gray-50
text-gray-900
"
>

공지 관리 →

</a>




<a
href="/admin/faq"
className="
border
rounded-lg
p-5
font-bold
hover:bg-gray-50
text-gray-900
"
>

FAQ 관리 →

</a>



</div>


</div>





</main>

)

}