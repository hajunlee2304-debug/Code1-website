
export default function Footer(){

return (

<footer className="
bg-white
border-t
border-gray-200
">

<div className="
max-w-7xl
mx-auto
px-6
py-8
">


<div className="
grid
grid-cols-1
md:grid-cols-3
gap-8
">


{/* 브랜드 */}

<div>

<h2 className="
text-3xl
font-black
text-black
">
Code1
</h2>


<p className="
mt-3
text-sm
text-gray-500
leading-6
">

Code 1, 믿음과 최고의 서비스로<br/>
여러분을 맞이합니다.

</p>

</div>





{/* 회사 */}

<div>

<h3 className="
font-bold
text-gray-900
mb-3
">
Code1
</h3>


<ul className="
space-y-2
text-sm
text-gray-500
">


<li>
<a href="/about" className="hover:text-black">
소개
</a>
</li>


<li>
<a href="/notice" className="hover:text-black">
공지사항
</a>
</li>


<li>
<a href="/career" className="hover:text-black">
채용
</a>
</li>


</ul>


</div>







{/* 고객지원 */}

<div>

<h3 className="
font-bold
text-gray-900
mb-3
">
고객지원
</h3>


<ul className="
space-y-2
text-sm
text-gray-500
">


<li>
<a
href="/faq"
className="hover:text-black"
>
문의하기
</a>
</li>


<li>
<a href="/help" className="hover:text-black">
도움말
</a>
</li>


<li>
<a
href="/faq"
className="hover:text-black"
>
FAQ
</a>
</li>


</ul>


</div>







</div>





<div className="
mt-8
pt-4
border-t
border-gray-200
text-sm
text-gray-400
">

<a 
href="/terms"
className="hover:text-black"
>
이용약관
</a>

<br/>

© 2026 Code1. All rights reserved.

</div>



</div>


</footer>


)

}