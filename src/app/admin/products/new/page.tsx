"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


export default function ProductCreatePage(){

const router = useRouter();


const [name,setName] = useState("");
const [price,setPrice] = useState("");
const [stock,setStock] = useState("");
const [unlimited,setUnlimited] = useState(false);

const [category,setCategory] = useState("");
const [categories,setCategories] = useState<string[]>([]);

const [image,setImage] = useState("");
const [images,setImages] = useState("");
const [description,setDescription] = useState("");
const [purchaseUrl,setPurchaseUrl] = useState("");

const [loading,setLoading] = useState(false);




// 카테고리 불러오기

async function loadCategories(){

try{

const res = await fetch("/api/categories",{
cache:"no-store"
});


const data = await res.json();


if(Array.isArray(data)){
setCategories(data);
}


}catch(error){

console.error(error);

}

}



useEffect(()=>{

loadCategories();

},[]);






async function addProduct(){


if(!name || !price){

alert("상품명과 가격은 필수입니다.");

return;

}



setLoading(true);



try{


const res = await fetch("/api/products",{

method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

name,

description,

price:Number(price),

stock:

unlimited

?

-1

:

Number(stock || 0),


category,

image,

purchaseUrl,


images:

images
.split("\n")
.map(v=>v.trim())
.filter(v=>v),


})

});



const data = await res.json();



if(!res.ok){

alert(data.error ?? "등록 실패");

console.error(data);

return;

}



alert("상품 등록 완료");


router.push("/admin/products");



}catch(error){

console.error(error);

alert("등록 실패");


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

상품 등록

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

{/* 카테고리 */}

<div className="
flex
gap-2
">


<select

value={category}

onChange={(e)=>setCategory(e.target.value)}

className="
flex-1
border
rounded-lg
p-3
text-gray-900
"

>

<option value="">
카테고리 선택
</option>


{

categories.map((item)=>(

<option

key={item}

value={item}

>

{item}

</option>

))

}


</select>



<input

value={category}

onChange={(e)=>setCategory(e.target.value)}

placeholder="직접 입력"

className="
flex-1
border
rounded-lg
p-3
text-gray-900
"

/>


</div>






<div className="
flex
items-center
gap-3
">


<input

type="checkbox"

checked={unlimited}

onChange={(e)=>setUnlimited(e.target.checked)}

/>



<span className="
text-gray-900
font-bold
">

재고 무제한

</span>


</div>






{

!unlimited && (


<input

type="number"

value={stock}

onChange={(e)=>setStock(e.target.value)}

placeholder="재고 수량"

className="
w-full
border
rounded-lg
p-3
text-gray-900
"

/>


)

}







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

value={images}

onChange={(e)=>setImages(e.target.value)}

placeholder={`추가 이미지 주소

한 줄에 하나씩 입력

예:
https://image1.png
https://image2.png`}

className="
w-full
h-32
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

onClick={addProduct}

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

"등록중..."

:

"상품 등록"

}

</button>



</div>


</div>


</main>


);


}