"use client";

import Header from "@/components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  async function login() {

    if(!email || !password){
      alert("이메일과 비밀번호를 입력해주세요.");
      return;
    }


    setLoading(true);


    try {

      const res = await fetch("/api/auth/login", {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          email,
          password
        })
      });


      const data = await res.json();


      if(data.message){

        alert("로그인 성공!");


        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );


        router.push("/");


      } else {

        alert(data.error);

      }


    } catch(error){

      console.error(error);
      alert("서버 오류가 발생했습니다.");

    } finally {

      setLoading(false);

    }

  }


  return (

    <main className="min-h-screen bg-gray-100">


      <Header />



      <div className="
        min-h-[calc(100vh-64px)]
        flex
        items-center
        justify-center
        px-4
      ">



        <div className="
          bg-white
          w-[420px]
          rounded-2xl
          shadow-lg
          p-8
          text-gray-900
        ">



          <h1 className="
            text-3xl
            font-bold
            text-gray-900
            text-center
            mb-2
          ">
            Code1 로그인
          </h1>



          <p className="
            text-gray-700
            text-center
            mb-8
          ">
            계정에 로그인하세요
          </p>




          <div className="space-y-4">



            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="
                w-full
                border
                border-gray-300
                rounded-lg
                px-4
                py-3
                text-gray-900
                placeholder:text-gray-500
                focus:outline-none
                focus:border-blue-500
              "
            />



            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="
                w-full
                border
                border-gray-300
                rounded-lg
                px-4
                py-3
                text-gray-900
                placeholder:text-gray-500
                focus:outline-none
                focus:border-blue-500
              "
            />




            <button
              onClick={login}
              disabled={loading}
              className="
                w-full
                bg-blue-600
                text-white
                py-3
                rounded-lg
                font-semibold
                hover:bg-blue-700
                transition
                disabled:bg-gray-400
              "
            >
              {loading ? "로그인 중..." : "로그인"}
            </button>



          </div>




          <p className="
            text-center
            text-sm
            text-gray-700
            mt-6
          ">

            아직 회원이 아니신가요?



            <span
              onClick={()=>router.push("/register")}
              className="
                text-blue-600
                ml-1
                cursor-pointer
                hover:underline
              "
            >
              회원가입
            </span>



          </p>




        </div>



      </div>



    </main>

  );

}