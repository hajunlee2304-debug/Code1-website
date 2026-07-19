import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";


export default async function CategoryPage({

params,

}:{

params: Promise<{
name:string
}>

}){


const {name}=await params;



const categoryName = decodeURIComponent(name);



const products = await prisma.product.findMany({

where:{

category:categoryName

},

include:{

images:true

},

orderBy:{

createdAt:"desc"

}

});





if(!products){

notFound();

}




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
text-gray-900
mb-8
">

{categoryName}

</h1>







{

products.length === 0 ? (


<div className="
bg-white
rounded-xl
shadow
p-10
text-center
">


<p className="
text-xl
font-bold
">

상품이 없습니다.

</p>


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
transition
"

>




<img

src={

product.image ??

product.images[0]?.url ??

"/no-image.png"

}

alt={product.name}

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
text-lg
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





<p className="
text-gray-600
mt-2
">

카테고리 : {product.category}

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