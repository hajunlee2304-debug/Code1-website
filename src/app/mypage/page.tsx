"use client";

import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


interface User {

  id:number;
  name:string;
  email:string;
  role:string;

}



export default function MyPage(){


  const router = useRouter();

  const [user,setUser] = useState<User | null>(null);



  useEffect(()=>{


    const data = localStorage.getItem("user");


    if(data){

      setUser(JSON.parse(data));

    }


  },[]);





  function logout(){


    localStorage.removeItem("user");

    alert("로그아웃 되었습니다.");

    router.push("/login");


  }






  if(!user){


    return (

      <main className="min-h-screen bg-gray-100">


        <Header />

        <Navbar />


        <div className="
          flex
          justify-center
          items-center
          h-[calc(100vh-64px)]
        ">


          <div className="
            bg-white
            p-8
            rounded-xl
            shadow
            text-center
          ">


            <h1 className="
              text-xl
              font-bold
              text-gray-900
              mb-5
            ">
              로그인이 필요합니다.
            </h1>



            <button

              onClick={()=>router.push("/login")}

              className="
                bg-blue-600
                text-white
                px-6
                py-3
                rounded-lg
                font-bold
              "

            >

              로그인

            </button>


          </div>


        </div>


      </main>

    )

  }







  return (

    <main className="
      min-h-screen
      bg-gray-100
    ">


      <Header />



      <div className="
        max-w-5xl
        mx-auto
        px-5
        py-10
        space-y-6
      ">





        <section className="
          bg-white
          rounded-xl
          shadow
          p-8
        ">


          <div className="
            flex
            justify-between
            items-center
            mb-6
          ">


            <h1 className="
              text-2xl
              font-bold
              text-gray-900
            ">
              내 정보
            </h1>



            <button

              onClick={logout}

              className="
                bg-red-500
                text-white
                px-5
                py-2
                rounded-lg
                font-bold
              "

            >

              로그아웃

            </button>


          </div>





          <div className="
            text-gray-900
            text-lg
            space-y-3
          ">


            <p>
              <b>이름 :</b> {user.name}
            </p>


            <p>
              <b>이메일 :</b> {user.email}
            </p>


            <p>
              <b>권한 :</b> {user.role}
            </p>



          </div>



        </section>







        <section className="
          bg-white
          rounded-xl
          shadow
          p-8
        ">


          <h2 className="
            text-2xl
            font-bold
            text-gray-900
            mb-5
          ">
            구매 내역
          </h2>




          <div className="
            border
            rounded-lg
            p-5
            text-gray-800
          ">

            아직 구매한 상품이 없습니다.

          </div>



        </section>







        <section className="
          bg-white
          rounded-xl
          shadow
          p-8
        ">


          <h2 className="
            text-2xl
            font-bold
            text-gray-900
            mb-5
          ">
            장바구니
          </h2>




          <button

            onClick={()=>router.push("/cart")}

            className="
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-lg
              font-bold
            "

          >

            장바구니 보기

          </button>



        </section>



      </div>



    </main>

  );

}