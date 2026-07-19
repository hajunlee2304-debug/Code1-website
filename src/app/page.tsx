"use client";


import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";

import {useEffect,useState} from "react";



export default function Home(){



const [products,setProducts] = useState<any[]>([]);

const [loading,setLoading] = useState(true);





useEffect(()=>{


async function loadProducts(){


try{


const res = await fetch("/api/products");



const data = await res.json();




if(!res.ok){


console.error(data);


setProducts([]);

return;


}




if(Array.isArray(data)){


setProducts(data);


}else{


setProducts([]);


}




}catch(error){


console.error(error);


setProducts([]);



}finally{


setLoading(false);


}



}



loadProducts();



},[]);








return (


<main className="
bg-gray-100
">





<Header/>

<Navbar/>

<Banner/>









<section className="
max-w-7xl
mx-auto
px-6
mt-10
pb-35
">







<SectionTitle

title="Code1 판매상품"

subTitle="Code1에서 판매하는 상품입니다."

/>









{

loading ? (


<div className="
text-center
py-20
text-gray-700
font-bold
">

상품 불러오는 중...

</div>



)

:



products.length === 0 ? (


<div className="
text-center
py-20
text-gray-700
font-bold
">

등록된 상품이 없습니다.

</div>



)



:



(



<div className="
grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-4
gap-6
">





{

products.map((product)=>(



<ProductCard

key={product.id}

id={product.id}

title={product.name}

category={product.category ?? "상품"}

price={

Number(product.price ?? 0)

.toLocaleString()

}

image={product.image}


/>



))



}




</div>



)



}








</section>








</main>


)


}