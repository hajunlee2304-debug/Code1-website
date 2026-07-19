"use client";

import { useEffect, useState } from "react";


export default function AdminAbout(){


const [title,setTitle] = useState("");

const [content,setContent] = useState("");

const [loading,setLoading] = useState(true);

const [saving,setSaving] = useState(false);






async function loadAbout(){


try{


const res = await fetch("/api/about");


const data = await res.json();



setTitle(data.title ?? "");

setContent(data.content ?? "");



}catch(error){


console.error(error);


alert("회사소개 정보를 불러오지 못했습니다.");


}finally{


setLoading(false);


}



}





useEffect(()=>{


loadAbout();


},[]);









async function save(){



if(!title.trim()){

alert("제목을 입력해주세요.");

return;

}



if(!content.trim()){

alert("소개 내용을 입력해주세요.");

return;

}




setSaving(true);



try{


const res = await fetch("/api/about",{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

title,

content

})

});




if(!res.ok){

throw new Error();

}




alert("저장되었습니다.");



}catch(error){


console.error(error);

alert("저장 실패");



}finally{


setSaving(false);


}




}







if(loading){


return (

<main className="
min-h-screen
bg-gray-100
p-10
">


<div className="
text-center
font-bold
text-gray-700
">

불러오는 중...

</div>


</main>

)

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

회사소개 관리

</h1>







<div className="
bg-white
rounded-xl
p-8
max-w-5xl
shadow
">






<label className="
block
font-bold
text-gray-900
mb-3
">

제목

</label>



<input

value={title}

onChange={(e)=>setTitle(e.target.value)}

className="
w-full
border
rounded-lg
p-4
text-gray-900
font-bold
"

placeholder="회사소개 제목"

/>








<label className="
block
font-bold
text-gray-900
mt-6
mb-3
">

소개 내용

</label>





<textarea

value={content}

onChange={(e)=>setContent(e.target.value)}

className="
w-full
h-96
border
rounded-lg
p-4
text-gray-900
font-medium
leading-7
"

placeholder="회사소개 내용을 입력해주세요."

/>









<button

onClick={save}

disabled={saving}

className="
mt-6
bg-black
text-white
px-8
py-3
rounded-lg
font-bold
disabled:opacity-50
"

>

{

saving

?

"저장중..."

:

"저장"

}


</button>






</div>





</main>


)

}