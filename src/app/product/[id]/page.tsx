import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductViewer from "./ProductViewer";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";


export default async function ProductDetail({

params,

}: {

params: Promise<{ id:string }>

}) {



const {id} = await params;


const productId = Number(id);



if(Number.isNaN(productId)){

notFound();

}






const product = await prisma.product.findUnique({

where:{
id:productId
},

include:{
images:true
}

});






if(!product){

notFound();

}







const recommendProducts = await prisma.product.findMany({

where:{

category:product.category,

NOT:{
id:product.id
}

},

take:4,

include:{
images:true
}

});








return (

<main className="min-h-screen bg-gray-100">


<Header/>

<Navbar/>





<div className="
max-w-6xl
mx-auto
px-5
py-10
">





<div className="
bg-white
rounded-xl
shadow
p-8
">





<div className="
grid
grid-cols-1
md:grid-cols-2
gap-10
">





<ProductViewer product={product}/>






<div>



<h1 className="
text-3xl
font-bold
text-gray-900
mb-5
">

{product.name}

</h1>





<p className="
text-2xl
font-bold
text-blue-600
mb-5
">

{product.price.toLocaleString()}원

</p>





<p className="
font-bold
text-gray-900
mb-3
">

카테고리 : {product.category}

</p>





<p className="
font-bold
text-gray-900
mb-6
">

재고 :

{

product.stock === -1

?

"무제한"

:

`${product.stock}개`

}

</p>







<div className="
flex
gap-4
">






{

product.purchaseUrl ? (


<a

href={product.purchaseUrl}

target="_blank"

rel="noopener noreferrer"

className="
flex-1
bg-blue-600
hover:bg-blue-700
text-white
py-4
rounded-lg
font-bold
text-center
"

>

구매하기

</a>


)

:

(


<button

disabled

className="
flex-1
bg-gray-400
text-white
py-4
rounded-lg
font-bold
cursor-not-allowed
"

>

구매 링크 없음

</button>


)


}







<AddToCartButton productId={product.id} />





</div>





</div>





</div>









<div className="
mt-12
border-t
pt-8
">



<h2 className="
text-2xl
font-bold
text-gray-900
mb-5
">

상품 설명

</h2>




<div className="
text-gray-900
leading-8
whitespace-pre-line
min-h-[300px]
">


{

product.description ??

"상품 설명이 없습니다."

}


</div>




</div>






</div>









<section className="
mt-10
bg-white
rounded-xl
shadow
p-8
">





<h2 className="
text-2xl
font-bold
text-gray-900
mb-6
">

비슷한 상품

</h2>





<div className="
grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-4
gap-5
">





{

recommendProducts.map((item:any)=>(


<Link

key={item.id}

href={`/product/${item.id}`}

className="
border
rounded-xl
p-4
hover:shadow
transition
"

>




<img

src={
item.images[0]?.url ??
item.image ??
"/no-image.png"
}

alt={item.name}

className="
w-full
h-40
object-cover
rounded-lg
mb-3
"

/>





<h3 className="
font-bold
text-gray-900
">

{item.name}

</h3>





<p className="
text-blue-600
font-bold
">

{item.price.toLocaleString()}원

</p>






</Link>


))


}






</div>





</section>







</div>






</main>

);


}