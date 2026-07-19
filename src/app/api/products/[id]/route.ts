import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// ==========================
// 상품 조회
// ==========================
export async function GET(
  request: Request,
  context: {
    params: Promise<{ id:string }>
  }
){

try{


const {id} = await context.params;


const productId = Number(id);



if(Number.isNaN(productId)){

return NextResponse.json(
{
error:"잘못된 상품 ID",
id
},
{
status:400
}
);

}




const product = await prisma.product.findUnique({

where:{
id:productId
},

include:{
images:true
}

});




if(!product){

return NextResponse.json(
{
error:"상품 없음",
id:productId
},
{
status:404
}
);

}




return NextResponse.json(product);



}catch(error){


console.error(error);


return NextResponse.json(
{
error:"상품 조회 실패",
detail:String(error)
},
{
status:500
}
);


}

}






// ==========================
// 상품 수정
// ==========================
export async function PUT(
request:Request,
context:{
params:Promise<{id:string}>
}
){

try{


const {id} = await context.params;


const productId = Number(id);



if(Number.isNaN(productId)){

return NextResponse.json(
{
error:"잘못된 상품 ID"
},
{
status:400
}
);

}




const body = await request.json();




const product = await prisma.product.update({

where:{
id:productId
},


data:{


name:

body.name ?? "",



description:

body.description ?? null,



price:

Number(body.price ?? 0),



stock:

body.stock === "unlimited"

?

-1

:

Number(body.stock ?? 0),




category:

body.category ?? "일반",




image:

body.image ?? null,




purchaseUrl:

body.purchaseUrl ?? null



}


});





return NextResponse.json({

message:"수정 완료",

product

});





}catch(error){


console.error(error);



return NextResponse.json(
{
error:"수정 실패",
detail:String(error)
},
{
status:500
}
);


}

}








// ==========================
// 상품 삭제
// ==========================
export async function DELETE(
request:Request,
context:{
params:Promise<{id:string}>
}
){

try{


const {id}=await context.params;


const productId = Number(id);




if(Number.isNaN(productId)){


return NextResponse.json(
{
error:"잘못된 상품 ID"
},
{
status:400
}
);


}





// 이미지 먼저 삭제

await prisma.productImage.deleteMany({

where:{
productId
}

});





// 상품 삭제

await prisma.product.delete({

where:{
id:productId
}

});





return NextResponse.json({

message:"삭제 완료"

});






}catch(error){


console.error(error);



return NextResponse.json(
{
error:"삭제 실패",
detail:String(error)
},
{
status:500
}
);


}

}