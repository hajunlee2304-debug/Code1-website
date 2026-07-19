import Link from "next/link";


async function getNotice(id:string){

const res = await fetch(
`http://localhost:3000/api/notices/${id}`,
{
cache:"no-store"
}
);


return res.json();

}



export default async function NoticeDetail({

params

}:{
params:Promise<{
id:string
}>
}){


const {id} = await params;


const notice = await getNotice(id);



return (

<main className="
min-h-screen
bg-gray-100
px-6
py-12
">


<div className="
max-w-5xl
mx-auto
bg-white
rounded-2xl
p-8
">


<h1 className="
text-3xl
font-black
text-gray-900
">

{notice.title}

</h1>



<p className="
mt-2
text-sm
text-gray-500
">

{
new Date(notice.createdAt)
.toLocaleDateString()
}

</p>




<div className="
mt-8
text-gray-800
font-medium
whitespace-pre-line
leading-7
">

{notice.content}

</div>





<Link

href="/notice"

className="
inline-block
mt-10
bg-black
text-white
px-6
py-3
rounded-xl
font-bold
"

>

목록으로

</Link>



</div>


</main>

)

}