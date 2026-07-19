import Link from "next/link";


export default function ProductCard({
  id,
  title,
  category,
  price,
  image
}:{
  id:number;
  title:string;
  category?:string;
  price:string;
  image?:string;
}) {


return (

<Link href={`/product/${id}`}>

<div className="
bg-white
rounded-xl
shadow
p-5
text-gray-900
cursor-pointer
hover:shadow-xl
transition
">


<div className="
h-40
bg-gray-200
rounded-lg
mb-4
flex
items-center
justify-center
overflow-hidden
">


{
image ?

<img
src={image}
className="w-full h-full object-cover"
/>

:

<span className="text-gray-500">
이미지 없음
</span>

}


</div>



<h2 className="font-bold text-lg">
{title}
</h2>


<p className="text-gray-500 text-sm">
{category}
</p>


<p className="text-blue-600 font-bold mt-3">
{price}원
</p>



</div>

</Link>

)

}