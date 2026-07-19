import Link from "next/link";


export default function SectionTitle({

title,

subTitle,

}:{

title:string;

subTitle:string;

}){


return (

<div className="
flex
items-center
justify-between
mb-6
">


<div>


<h2 className="
text-3xl
font-bold
text-gray-900
">

{title}

</h2>



<p className="
text-gray-600
mt-2
">

{subTitle}

</p>


</div>





<Link

href="/products"

className="
bg-blue-600
hover:bg-blue-700
text-white
px-5
py-3
rounded-lg
font-bold
transition
"

>

전체보기

</Link>




</div>

);


}