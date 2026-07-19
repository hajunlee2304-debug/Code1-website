"use client";

import { useEffect, useState } from "react";


export default function AdminNotices(){


const [notices,setNotices] = useState<any[]>([]);


const [title,setTitle] = useState("");

const [content,setContent] = useState("");


const [editId,setEditId] = useState<number|null>(null);





async function loadNotices(){

const res = await fetch("/api/notices");

const data = await res.json();

setNotices(data);

}



useEffect(()=>{

loadNotices();

},[]);







// 등록

async function createNotice(){


if(!title || !content){

alert("제목과 내용을 입력해주세요.");

return;

}



await fetch("/api/notices",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

title,
content

})

});



setTitle("");

setContent("");

loadNotices();


}







// 삭제

async function deleteNotice(id:number){


if(!confirm("삭제하시겠습니까?")) return;



await fetch(`/api/notices/${id}`,{

method:"DELETE"

});



loadNotices();


}







// 수정 시작

function startEdit(notice:any){


setEditId(notice.id);

setTitle(notice.title);

setContent(notice.content);


}







// 수정 저장

async function updateNotice(){


await fetch(`/api/notices/${editId}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

title,
content

})

});



setEditId(null);

setTitle("");

setContent("");

loadNotices();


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
text-gray-900
mb-8
">

공지사항 관리

</h1>






{/* 등록 영역 */}

<div className="
bg-white
rounded-xl
p-6
shadow
mb-8
">


<h2 className="
text-xl
font-black
mb-5
">

공지 등록

</h2>



<input

value={title}

onChange={(e)=>setTitle(e.target.value)}

placeholder="공지 제목"

className="
w-full
border
rounded-lg
p-3
font-bold
text-gray-900
mb-4
"

/>



<textarea

value={content}

onChange={(e)=>setContent(e.target.value)}

placeholder="공지 내용"

className="
w-full
border
rounded-lg
p-3
h-40
font-medium
text-gray-900
"

/>




<button

onClick={createNotice}

className="
mt-5
bg-black
text-white
px-6
py-3
rounded-lg
font-bold
"

>

등록

</button>


</div>









<h2 className="
text-xl
font-black
mb-5
">

등록된 공지

</h2>






<div className="
space-y-5
">


{

notices.map((notice)=>(


<div

key={notice.id}

className="
bg-white
rounded-xl
p-6
shadow
"

>


{

editId === notice.id ? (


<>

<input

value={title}

onChange={(e)=>setTitle(e.target.value)}

className="
w-full
border
rounded-lg
p-3
font-bold
text-gray-900
mb-4
"

/>



<textarea

value={content}

onChange={(e)=>setContent(e.target.value)}

className="
w-full
border
rounded-lg
p-3
h-40
text-gray-900
"

/>




<div className="
mt-5
flex
gap-3
">


<button

onClick={updateNotice}

className="
bg-black
text-white
px-5
py-2
rounded-lg
font-bold
"

>

저장

</button>



<button

onClick={()=>setEditId(null)}

className="
bg-gray-400
text-white
px-5
py-2
rounded-lg
font-bold
"

>

취소

</button>


</div>


</>



)

:

(

<>


<h3 className="
text-xl
font-black
text-gray-900
">

{notice.title}

</h3>



<p className="
mt-3
text-gray-700
whitespace-pre-line
">

{notice.content}

</p>



<div className="
mt-5
flex
gap-3
">


<button

onClick={()=>startEdit(notice)}

className="
bg-blue-600
text-white
px-5
py-2
rounded-lg
font-bold
"

>

수정

</button>




<button

onClick={()=>deleteNotice(notice.id)}

className="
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



</>

)


}


</div>


))

}



</div>


</main>

)

}