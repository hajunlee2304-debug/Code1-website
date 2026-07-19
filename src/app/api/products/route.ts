import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";



// 상품 목록

export async function GET(){


try{


const products = await prisma.product.findMany({

orderBy:{
createdAt:"desc"
},

include:{
images:true
}


});


return NextResponse.json(products);



}catch(error){


console.error(error);


return NextResponse.json({

error:"상품 불러오기 실패",

detail:String(error)

},{
status:500
});


}

}





// 상품 등록

export async function POST(
req:Request
){


try{


const body = await req.json();



const {

name,

description,

price,

image,

stock,

category,

purchaseUrl,

images


}=body;






const product = await prisma.product.create({


data:{


name,


description,


price:Number(price),



image,



stock:Number(stock ?? 0),



category:category || "일반",



purchaseUrl,





images:{


create:

Array.isArray(images)

?

images.map((url:string)=>({

url

}))

:

[]



}



},


include:{

images:true

}



});






return NextResponse.json({

message:"상품 등록 성공",

product

});





}catch(error){


console.error(error);



return NextResponse.json({

error:"상품 등록 실패",

detail:String(error)

},{

status:500

});


}


}