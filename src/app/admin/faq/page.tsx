"use client";

import { useEffect, useState } from "react";


export default function AdminFAQ(){


const [faqs,setFaqs] = useState<any[]>([]);

const [answer,setAnswer] = useState("");

const [selected,setSelected] = useState<number|null>(null);





async function loadFAQ(){


const res = await fetch("/api/faq");

const data = await res.json();

setFaqs(data);


}



useEffect(()=>{

loadFAQ();

},[]);







async function submitAnswer(id:number){


if(!answer.trim()){

alert("답변을 입력해주세요.");

return;

}



await fetch(`/api/faq/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

answer

})

});



setAnswer("");

setSelected(null);


loadFAQ();


}








async function deleteFAQ(id:number){


if(!confirm("이 질문을 삭제하시겠습니까?")) return;



await fetch(`/api/faq/${id}`,{

method:"DELETE"

});



loadFAQ();


}







return (

<main className="
min-h-screen
bg-gray-100
p-10
">



<h1 className="
text-3xl
font-black
mb-8
text-gray-900
">

FAQ 관리

</h1>







<div className="
space-y-5
">



{

faqs.map((faq)=>(


<div

key={faq.id}

className="
bg-white
rounded-xl
p-6
shadow
"

>






<h2 className="
text-xl
font-black
text-gray-900
">

Q. {faq.question}

</h2>







<p className="
mt-3
text-sm
text-gray-600
">

작성자 : {faq.name ?? "정보 없음"}

</p>




<p className="
text-sm
text-gray-600
">

이메일 : {faq.email ?? "정보 없음"}

</p>







<p className="
mt-2
text-sm
font-bold
text-blue-600
">

상태 : {faq.status}

</p>









{

faq.answer ?



<div className="
mt-5
bg-gray-100
p-4
rounded-lg
">

<p className="
font-bold
text-gray-900
">

A. {faq.answer}

</p>



<button

onClick={()=>setSelected(faq.id)}

className="
mt-4
bg-blue-600
text-white
px-4
py-2
rounded-lg
font-bold
"

>

답변 수정

</button>


</div>



:



<>

{

selected === faq.id ?



<div className="
mt-5
">




<textarea

value={answer}

onChange={(e)=>setAnswer(e.target.value)}

placeholder="답변 입력"

className="
w-full
border
rounded-lg
p-4
h-32
text-gray-900
"

/>





<button

onClick={()=>submitAnswer(faq.id)}

className="
mt-4
bg-black
text-white
px-6
py-3
rounded-lg
font-bold
"

>

답변 등록

</button>



</div>



:



<button

onClick={()=>setSelected(faq.id)}

className="
mt-5
bg-blue-600
text-white
px-5
py-2
rounded-lg
font-bold
"

>

답변하기

</button>


}


</>

}







<button

onClick={()=>deleteFAQ(faq.id)}

className="
mt-5
ml-3
bg-red-600
text-white
px-5
py-2
rounded-lg
font-bold
"

>

삭제

</button>







</div>



))

}



</div>



</main>

)

}