import Link from "next/link";

import Header from "@/components/Header";
import Navbar from "@/components/Navbar";



async function getNotices(){

const res = await fetch(
"http://localhost:3000/api/notices",
{
cache:"no-store"
}
);


return res.json();

}





export default async function NoticePage(){


const notices = await getNotices();




return (

<main className="
min-h-screen
bg-gray-100
">



<Header/>

<Navbar/>





<section className="
max-w-5xl
mx-auto
px-6
py-12
">





<h1 className="
text-3xl
font-black
text-gray-900
mb-8
">

공지사항

</h1>






<div className="
bg-white
rounded-2xl
shadow-sm
overflow-hidden
">



{

notices.length === 0 ?



<div className="
p-10
text-center
font-bold
text-gray-700
">

등록된 공지가 없습니다.

</div>



:



notices.map((notice:any)=>(


<Link

key={notice.id}

href={`/notice/${notice.id}`}

className="
block
px-6
py-5
border-b
border-gray-200
hover:bg-gray-50
transition
"

>



<div className="
flex
justify-between
items-center
gap-5
">



<h2 className="
font-black
text-gray-900
text-lg
">

{notice.title}

</h2>




<span className="
text-sm
text-gray-500
whitespace-nowrap
">

{
new Date(notice.createdAt)
.toLocaleDateString()
}

</span>



</div>






<p className="
mt-3
text-gray-700
text-sm
line-clamp-2
">

{notice.content}

</p>




</Link>



))

}



</div>





</section>





</main>

)

}