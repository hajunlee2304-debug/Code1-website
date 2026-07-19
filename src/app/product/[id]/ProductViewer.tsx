"use client";

import { useState } from "react";


interface ImageType {

  id:number;

  url:string;

}


interface ProductType {

  image:string | null;

  images:ImageType[];

  name:string;

}




export default function ProductViewer({
  product
}:{
  product:ProductType
}){


const mainImages = [

...(product.image ? [{id:0,url:product.image}] : []),

...product.images

];



const [index,setIndex]=useState(0);





if(mainImages.length===0){

return (

<div className="
w-full
h-[450px]
border
rounded-xl
flex
items-center
justify-center
text-gray-500
font-bold
">

이미지 없음

</div>

);

}





return (

<div>


<div className="
w-full
h-[450px]
border
rounded-xl
overflow-hidden
flex
items-center
justify-center
">

<img

src={mainImages[index].url}

alt={product.name}

className="
w-full
h-full
object-contain
"

/>


</div>





<div className="
flex
gap-3
mt-5
">


{

mainImages.map((img,i)=>(


<button

key={img.id}

onClick={()=>setIndex(i)}

className={`
border
rounded-lg
overflow-hidden
${index===i ? "ring-2 ring-blue-600" : ""}
`}

>


<img

src={img.url}

alt="thumbnail"

className="
w-20
h-20
object-cover
"

/>


</button>


))

}


</div>






<div className="
flex
justify-between
mt-4
">


<button

onClick={()=>setIndex(
(index-1+mainImages.length)%mainImages.length
)}

className="
px-4
py-2
bg-gray-900
text-white
rounded
"

>

이전

</button>





<button

onClick={()=>setIndex(
(index+1)%mainImages.length
)}

className="
px-4
py-2
bg-blue-600
text-white
rounded
"

>

다음

</button>


</div>



</div>

);


}