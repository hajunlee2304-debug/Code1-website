"use client";

import {useEffect,useState} from "react";


export default function BannerAdmin(){


const [banners,setBanners] = useState<any[]>([]);


const [title,setTitle] = useState("");
const [description,setDescription] = useState("");
const [image,setImage] = useState("");


const [editId,setEditId] = useState<number|null>(null);



async function load(){


try{

const res = await fetch("/api/banners");

const data = await res.json();

setBanners(data);


}catch(error){

console.error(error);

}


}




useEffect(()=>{

load();

},[]);






async function save(){


if(!image){

alert("이미지는 필수입니다.");

return;

}



const method = editId ? "PATCH" : "POST";


const url = editId
? `/api/banners/${editId}`
: "/api/banners";



await fetch(url,{

method,

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

title,
description,
image

})

});



setTitle("");
setDescription("");
setImage("");
setEditId(null);


load();


}






function edit(banner:any){


setEditId(banner.id);

setTitle(banner.title);

setDescription(banner.description ?? "");

setImage(banner.image);


}







async function remove(id:number){


const ok = confirm("이 배너를 삭제할까요?");


if(!ok)return;



await fetch(`/api/banners/${id}`,{

method:"DELETE"

});


load();


}








return (


<main className="
min-h-screen
bg-gray-100
py-10
">



<section className="
max-w-5xl
mx-auto
px-6
">





<h1 className="
text-3xl
font-bold
text-center
text-gray-900
mb-10
">

배너 관리

</h1>








<div className="
bg-white
rounded-2xl
shadow
p-8
mb-10
">



<h2 className="
text-xl
font-bold
text-gray-900
mb-6
">

{
editId
?
"배너 수정"
:
"배너 추가"
}

</h2>







<div className="
space-y-4
">





<input

className="
w-full
border
border-gray-300
rounded-xl
p-4
text-gray-900
placeholder:text-gray-500
bg-white
focus:outline-none
focus:ring-2
focus:ring-black
"

placeholder="배너 제목"

value={title}

onChange={e=>setTitle(e.target.value)}

/>







<textarea

className="
w-full
border
border-gray-300
rounded-xl
p-4
h-32
text-gray-900
placeholder:text-gray-500
bg-white
focus:outline-none
focus:ring-2
focus:ring-black
"

placeholder="배너 설명"

value={description}

onChange={e=>setDescription(e.target.value)}

/>







<input

className="
w-full
border
border-gray-300
rounded-xl
p-4
text-gray-900
placeholder:text-gray-500
bg-white
focus:outline-none
focus:ring-2
focus:ring-black
"

placeholder="이미지 URL"

value={image}

onChange={e=>setImage(e.target.value)}

/>







<button

onClick={save}

className="
w-full
bg-black
text-white
py-4
rounded-xl
font-bold
hover:opacity-80
transition
"

>

{
editId
?
"수정 완료"
:
"배너 추가"
}

</button>





{

editId &&

<button

onClick={()=>{

setEditId(null);
setTitle("");
setDescription("");
setImage("");

}}

className="
w-full
bg-gray-200
text-gray-900
py-4
rounded-xl
font-bold
"

>

수정 취소

</button>

}





</div>


</div>









<h2 className="
text-2xl
font-bold
text-gray-900
mb-6
">

등록된 배너

</h2>









<div className="
grid
grid-cols-1
md:grid-cols-2
gap-6
">







{

banners.length === 0 ? (


<div className="
col-span-full
bg-white
rounded-2xl
p-10
text-center
font-bold
text-gray-700
">

등록된 배너가 없습니다.

</div>


)

:

banners.map((banner)=>(



<div

key={banner.id}

className="
bg-white
rounded-2xl
shadow
overflow-hidden
"

>





<img

src={banner.image}

className="
w-full
h-52
object-cover
"

/>








<div className="
p-6
">





<h3 className="
text-xl
font-bold
text-gray-900
">

{banner.title}

</h3>





<p className="
mt-3
text-gray-700
"

>

{banner.description}

</p>







<div className="
flex
gap-3
mt-6
">





<button

onClick={()=>edit(banner)}

className="
flex-1
bg-black
text-white
py-3
rounded-xl
font-bold
"

>

수정

</button>







<button

onClick={()=>remove(banner.id)}

className="
flex-1
bg-red-500
text-white
py-3
rounded-xl
font-bold
"

>

삭제

</button>






</div>





</div>





</div>



))


}





</div>








</section>






</main>


)


}