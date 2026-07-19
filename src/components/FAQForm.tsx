"use client";

import { useState } from "react";


export default function FAQForm(){


const [name,setName] = useState("");

const [email,setEmail] = useState("");

const [question,setQuestion] = useState("");

const [loading,setLoading] = useState(false);





async function submit(){


if(!name.trim()){

alert("이름을 입력해주세요.");

return;

}


if(!email.trim()){

alert("이메일을 입력해주세요.");

return;

}


if(!question.trim()){

alert("질문을 입력해주세요.");

return;

}




setLoading(true);



try{


const res = await fetch("/api/faq",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name,

email,

question

})

});



if(!res.ok){

throw new Error();

}



setName("");

setEmail("");

setQuestion("");



alert("질문이 등록되었습니다.");



}catch(error){


alert("등록에 실패했습니다.");


}finally{


setLoading(false);


}



}





return (

<div className="
space-y-4
">





<input

value={name}

onChange={(e)=>setName(e.target.value)}

placeholder="이름"

className="
w-full
border
rounded-lg
p-3
text-gray-900
font-medium
"

/>






<input

value={email}

onChange={(e)=>setEmail(e.target.value)}

placeholder="이메일"

className="
w-full
border
rounded-lg
p-3
text-gray-900
font-medium
"

/>






<textarea

value={question}

onChange={(e)=>setQuestion(e.target.value)}

placeholder="궁금한 내용을 입력해주세요."

className="
w-full
h-40
border
rounded-lg
p-4
text-gray-900
font-medium
"

/>







<button

onClick={submit}

disabled={loading}

className="
bg-black
text-white
px-6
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

"질문 등록"

}


</button>





</div>

)

}