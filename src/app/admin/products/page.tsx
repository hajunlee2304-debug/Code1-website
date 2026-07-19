"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


interface Product {

  id:number;

  name:string;

  price:number;

  stock:string;

  image?:string;

  description?:string;

}



export default function AdminProductsPage(){


const [products,setProducts] = useState<Product[]>([]);

const [loading,setLoading] = useState(true);





async function loadProducts(){


try{


const res = await fetch("/api/products");


const data = await res.json();


setProducts(data);



}catch(error){


console.error(error);


alert("상품 불러오기 실패");



}finally{


setLoading(false);


}


}






async function deleteProduct(id:number){



const confirmDelete = confirm(
"정말 삭제하시겠습니까?"
);



if(!confirmDelete) return;





try{


const res = await fetch(

`/api/products/${id}`,

{

method:"DELETE"

}

);





const data = await res.json();





if(data.message){


alert("삭제 완료");


loadProducts();


}else{


alert(data.error);


}



}catch(error){


console.error(error);


alert("삭제 실패");


}



}





useEffect(()=>{


loadProducts();


},[]);







return (


<main className="
min-h-screen
bg-gray-100
p-10
">


<div className="
max-w-7xl
mx-auto
">


<h1 className="
text-4xl
font-bold
text-blue-600
mb-8
">

상품 관리

</h1>





<Link

href="/admin/products/new"

className="
inline-block
bg-blue-600
text-white
px-6
py-3
rounded-lg
font-bold
mb-8
"

>

+ 상품 등록

</Link>







{

loading ?


<p>
불러오는중...
</p>



:


<div className="
grid
grid-cols-4
gap-6
">


{

products.map((product)=>(


<div

key={product.id}

className="
bg-white
rounded-xl
shadow
p-5
"


>




<div className="
h-48
border
rounded-lg
mb-4
flex
items-center
justify-center
overflow-hidden
">


{

product.image ?


<img

src={product.image}

className="
w-full
h-full
object-contain
"

/>


:

<span>
이미지 없음
</span>


}



</div>






<h2 className="
font-bold
text-lg
text-gray-900
mb-2
">


{product.name}


</h2>






<p className="
text-blue-600
font-bold
">


{product.price.toLocaleString()}원


</p>






<p className="
text-gray-700
mt-2
">


재고 :

{

product.stock === "0"

?

"무제한"

:

`${product.stock}개`

}


</p>







<div className="
flex
gap-3
mt-5
">


<Link

href={`/admin/products/${product.id}`}

className="
flex-1
bg-gray-900
text-white
text-center
py-2
rounded-lg
font-bold
"

>

수정

</Link>





<button

onClick={()=>deleteProduct(product.id)}

className="
flex-1
bg-red-600
text-white
py-2
rounded-lg
font-bold
"

>

삭제

</button>



</div>





</div>


))


}


</div>


}



</div>


</main>


);


}