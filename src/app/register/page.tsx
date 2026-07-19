"use client";

import Header from "@/components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);


  async function register() {

    if (!name || !email || !password) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    setLoading(true);

    try {

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify({
          email,
          password,
          name
        })
      });


      const data = await res.json();


      if(data.message){

        alert("회원가입 완료!");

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
            Code1 회원가입
          </h1>



          <p className="
            text-gray-700
            text-center
            mb-8
          ">
            새로운 계정을 만들어보세요
          </p>



          <div className="space-y-4">



            <input
              type="text"
              placeholder="이름"
              value={name}
              onChange={(e)=>setName(e.target.value)}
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
              onClick={register}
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
              {loading ? "가입 중..." : "회원가입"}
            </button>



          </div>



          <p className="
            text-center
            text-sm
            text-gray-700
            mt-6
          ">

            이미 계정이 있으신가요?


            <span
              onClick={()=>router.push("/login")}
              className="
                text-blue-600
                ml-1
                cursor-pointer
                hover:underline
              "
            >
              로그인
            </span>


          </p>



        </div>


      </div>


    </main>

  );
}