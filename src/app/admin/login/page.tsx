"use client";


import {useState} from "react";
import {useRouter} from "next/navigation";



export default function AdminLogin(){


const router = useRouter();


const [code,setCode]=useState("");



async function login(){


const res = await fetch(
"/api/admin/login",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
code
})
}
);



if(res.ok){

router.push("/admin");

}else{

alert("관리자 코드가 틀렸습니다.");

}


}





return (

<main className="
min-h-screen
bg-gray-100
flex
items-center
justify-center
">


<div className="
bg-white
p-8
rounded-xl
shadow
w-96
">


<h1 className="
text-2xl
font-black
mb-6
">

Code 1 관리자

</h1>



<input

type="password"

value={code}

onChange={(e)=>setCode(e.target.value)}

placeholder="관리자 코드"

className="
w-full
border
p-3
rounded-lg
mb-5
text-gray-900
"

/>



<button

onClick={login}

className="
w-full
bg-black
text-white
py-3
rounded-lg
font-bold
"

>

접속

</button>


</div>


</main>

)

}