"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";


export default function ProductEditPage(){


const params = useParams();

const router = useRouter();


const id = String(params.id);



const [name,setName] = useState("");

const [price,setPrice] = useState("");

const [stock,setStock] = useState("");

const [image,setImage] = useState("");

const [purchaseUrl,setPurchaseUrl] = useState("");

const [description,setDescription] = useState("");

const [loading,setLoading] = useState(false);





// 상품 불러오기

async function loadProduct(){


try{


const res = await fetch(
`/api/products/${id}`,
{
cache:"no-store"
}
);



const text = await res.text();



if(!res.ok){

console.error(text);

alert("상품을 불러올 수 없습니다.");

return;

}



const data = JSON.parse(text);



setName(data.name ?? "");

setPrice(String(data.price ?? ""));

setStock(String(data.stock ?? ""));

setImage(data.image ?? "");

setPurchaseUrl(data.purchaseUrl ?? "");

setDescription(data.description ?? "");



}catch(error){


console.error(error);

alert("상품 불러오기 실패");


}


}





useEffect(()=>{


if(id && id !== "undefined"){


loadProduct();


}


},[id]);









// 수정

async function updateProduct(){


setLoading(true);



try{


const res = await fetch(

`/api/products/${id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

name,

price:Number(price),

stock:Number(stock),

image,

purchaseUrl,

description

})


}

);





const text = await res.text();



if(!res.ok){

console.error(text);

alert("수정 실패");

return;

}



const data = JSON.parse(text);





if(data.message){


alert("수정 완료");


router.push("/admin/products");


}else{


alert(data.error);


}




}catch(error){


console.error(error);

alert("수정 오류");


}finally{


setLoading(false);


}



}









return (

<main className="
min-h-screen
bg-gray-100
p-10
">


<div className="
max-w-xl
mx-auto
bg-white
rounded-xl
shadow
p-8
">


<h1 className="
text-3xl
font-bold
text-gray-900
mb-8
">

상품 수정

</h1>







<div className="
space-y-4
">





<input

value={name}

onChange={(e)=>setName(e.target.value)}

placeholder="상품명"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>







<input

type="number"

value={price}

onChange={(e)=>setPrice(e.target.value)}

placeholder="가격"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>







<input

type="number"

value={stock}

onChange={(e)=>setStock(e.target.value)}

placeholder="재고"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>







<input

value={purchaseUrl}

onChange={(e)=>setPurchaseUrl(e.target.value)}

placeholder="구매 링크"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>








<input

value={image}

onChange={(e)=>setImage(e.target.value)}

placeholder="대표 이미지 주소"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>








<textarea

value={description}

onChange={(e)=>setDescription(e.target.value)}

placeholder="상품 설명"

className="
w-full
h-40
border
rounded-lg
p-3
text-gray-900
"

/>









<button

onClick={updateProduct}

disabled={loading}

className="
w-full
bg-blue-600
hover:bg-blue-700
text-white
py-3
rounded-lg
font-bold
"

>


{

loading

?

"저장중..."

:

"수정 저장"

}


</button>







</div>


</div>


</main>

);


}