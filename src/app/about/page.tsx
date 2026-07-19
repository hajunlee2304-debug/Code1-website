import Header from "@/components/Header";
import Navbar from "@/components/Navbar";


export default function AboutPage(){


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
py-16
">



<div className="
bg-white
rounded-2xl
shadow-sm
p-10
">





<h1 className="
text-4xl
font-black
text-gray-900
">

Code 1 소개

</h1>






<p className="
mt-8
text-xl
font-bold
text-gray-900
leading-8
">

Code 1, 믿음과 최고의 서비스로 여러분을 맞이합니다.

</p>






<div className="
mt-6
text-gray-700
leading-8
text-base
whitespace-pre-line
">


Code 1은 일반 차량 모델링을 기반으로 경찰차, 소방차, 구급차 등 특장차로 재탄생시키는 전문 서버입니다.


{"\n\n"}


저희는 단순히 차량을 제공하는 것이 아니라, 일반 모델링을 세심하게 제작 및 변형하여 현실감 있는 특장차로 구현함으로써 게임 내 몰입감을 높입니다.


{"\n\n"}


서버 운영의 핵심은 고객 신뢰와 최고의 서비스입니다. 모든 차량은 사용자가 안심하고 즐길 수 있도록 정성껏 제작되며, 요청과 피드백을 적극 반영하여 맞춤형 경험을 제공합니다.


{"\n\n"}


Code 1은 여러분이 게임 속에서 특장차를 직접 경험하고, 현실감 있는 공공 서비스 활동을 즐길 수 있는 공간입니다.


{"\n\n"}


특별한 차량 경험, Code 1에서 만나보세요.


</div>







<div className="
mt-12
grid
md:grid-cols-3
gap-6
">





<div className="
bg-gray-100
rounded-xl
p-6
">


<h2 className="
text-xl
font-black
text-gray-900
">

차량 제작

</h2>


<p className="
mt-3
text-gray-600
leading-6
">

일반 차량 모델을 기반으로
현실감 있는 특장차를 제작합니다.

</p>


</div>







<div className="
bg-gray-100
rounded-xl
p-6
">


<h2 className="
text-xl
font-black
text-gray-900
">

현실적인 구현

</h2>


<p className="
mt-3
text-gray-600
leading-6
">

게임 속에서도 실제와 같은
몰입감 있는 경험을 제공합니다.

</p>


</div>







<div className="
bg-gray-100
rounded-xl
p-6
">


<h2 className="
text-xl
font-black
text-gray-900
">

고객 중심 서비스

</h2>


<p className="
mt-3
text-gray-600
leading-6
">

사용자의 요청과 피드백을 반영하여
최고의 서비스를 제공합니다.

</p>


</div>







</div>





</div>


</section>



</main>

)

}