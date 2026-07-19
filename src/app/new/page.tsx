import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { prisma } from "@/lib/prisma";
import Link from "next/link";


export default async function NewProductPage(){


const date = new Date();

date.setDate(
date.getDate() - 7
);



const products = await prisma.product.findMany({

where:{

createdAt:{

gte:date

}

},

include:{

images:true

},

orderBy:{

createdAt:"desc"

}

});





return (

<main className="
min-h-screen
bg-gray-100
">


<Header/>

<Navbar/>





<div className="
max-w-6xl
mx-auto
px-5
py-10
">



<h1 className="
text-3xl
font-bold
mb-8
text-gray-900
">

신규상품

</h1>





{

products.length === 0 ? (


<div className="
bg-white
rounded-xl
shadow
p-10
text-center
font-bold
">

최근 등록된 상품이 없습니다.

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

products.map((product:any)=>(


<Link

key={product.id}

href={`/product/${product.id}`}

className="
bg-white
rounded-xl
shadow
p-4
hover:shadow-lg
"

>



<img

src={
product.image ??
product.images[0]?.url ??
"/no-image.png"
}

className="
w-full
h-48
object-cover
rounded-lg
mb-4
"

/>



<h2 className="
font-bold
text-gray-900
">

{product.name}

</h2>



<p className="
text-blue-600
font-bold
mt-2
">

{product.price.toLocaleString()}원

</p>



</Link>


))


}


</div>


)


}




</div>


</main>

);


}