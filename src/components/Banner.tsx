"use client";

import { useEffect, useState } from "react";


export default function Banner(){


const [banners,setBanners] = useState<any[]>([]);

const [index,setIndex] = useState(0);



useEffect(()=>{


async function load(){


try{

const res = await fetch("/api/banners");

const data = await res.json();


if(Array.isArray(data)){

setBanners(data);

}


}catch(error){

console.error(error);

}


}


load();


},[]);








useEffect(()=>{


if(banners.length <= 1)
return;



const timer = setInterval(()=>{


setIndex(prev=>

(prev + 1) % banners.length

);


},4000);



return ()=>clearInterval(timer);



},[banners]);







if(banners.length === 0){

return null;

}







return (


<section className="
w-full
py-6
">



<div className="
max-w-7xl
mx-auto
px-6
">






<div className="
relative
overflow-hidden
rounded-3xl
h-[300px]
shadow
">





<div

className="
flex
h-full
transition-transform
duration-700
ease-in-out
"

style={{

transform:`translateX(-${index * 100}%)`

}}

>





{

banners.map((banner)=>(


<div

key={banner.id}

className="
min-w-full
relative
h-full
"

>






<img

src={banner.image}

className="
absolute
inset-0
w-full
h-full
object-cover
"

/>







<div className="
absolute
inset-0
bg-black/40
">

</div>









<div className="
relative
z-10
h-full
flex
flex-col
items-center
justify-center
text-center
px-6
">






{
banner.title && (

<h1 className="
text-4xl
font-bold
text-white
mb-4
">

{banner.title}

</h1>

)
}








{
banner.description && (

<p className="
text-lg
text-white
max-w-3xl
">

{banner.description}

</p>

)
}






</div>







</div>



))


}





</div>









{

banners.length > 1 && (


<div className="
absolute
bottom-5
left-1/2
-translate-x-1/2
flex
gap-2
z-20
">



{

banners.map((_,i)=>(


<button

key={i}

onClick={()=>setIndex(i)}

className={`
w-3
h-3
rounded-full
transition
${
index===i
?
"bg-white scale-125"
:
"bg-white/50"
}
`}

/>


))


}



</div>


)

}








</div>






</div>



</section>


)


}