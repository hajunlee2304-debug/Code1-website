import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import FAQForm from "@/components/FAQForm";



async function getFAQs(){

const res = await fetch(
"http://localhost:3000/api/faq",
{
cache:"no-store"
}
);


return res.json();

}





export default async function FAQPage(){


const faqs = await getFAQs();




return (

<main className="
min-h-screen
bg-gray-100
">



<Header/>

<Navbar/>






<section className="
max-w-5xl
mx-auto
px-6
py-12
">






<h1 className="
text-3xl
font-black
text-gray-900
mb-8
">

FAQ

</h1>







<div className="
bg-white
rounded-2xl
shadow-sm
overflow-hidden
">





{

faqs.filter((faq:any)=>faq.answer).length === 0 ?



<div className="
p-10
text-center
font-bold
text-gray-700
">

등록된 답변이 없습니다.

</div>



:



faqs.map((faq:any)=>(


<div

key={faq.id}

className="
p-6
border-b
border-gray-200
"

>


<h2 className="
text-lg
font-black
text-gray-900
">

Q. {faq.question}

</h2>




<p className="
mt-4
text-gray-700
whitespace-pre-line
">

{
faq.answer
?
`A. ${faq.answer}`
:
"답변 준비중입니다."
}

</p>



</div>



))

}



</div>







<div className="
mt-10
bg-white
rounded-2xl
p-6
">





<h2 className="
text-xl
font-black
text-gray-900
mb-5
">

문의하기

</h2>





<p className="
text-gray-600
mb-5
">

궁금한 점을 남겨주시면 관리자가 확인 후 답변드립니다.

</p>






<FAQForm/>





</div>







</section>








</main>

)

}