"use client";

import Link from "next/link";


const categories = [
  "경찰차량",
  "소방차량",
  "구급차",
  "일반차량",
  "장비",
  "사이렌",
  "택시"
];


export default function Navbar(){


return (

<nav className="
w-full
bg-gray-900
text-white
">


<div className="
max-w-7xl
mx-auto
px-6
h-12
flex
items-center
gap-6
">


<Link
href="/"
className="font-bold hover:text-blue-400"
>
홈
</Link>



{
categories.map(category=>(

<Link

key={category}

href={`/category/${encodeURIComponent(category)}`}

className="
font-bold
hover:text-blue-400
"

>

{category}

</Link>

))

}



<Link

href="/new"

className="
font-bold
hover:text-blue-400
"

>

신규상품

</Link>




</div>


</nav>


);


}