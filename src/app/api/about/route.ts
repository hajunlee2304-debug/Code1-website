import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";



export async function GET(){


try{


const about = await prisma.about.findFirst();



return NextResponse.json(

about ?? {
title:"",
content:""
}

);



}catch(error){


console.error(error);


return NextResponse.json(

{
error:"GET 실패"
},

{
status:500
}

);


}

}







export async function PUT(req:Request){


try{


const body = await req.json();



const old = await prisma.about.findFirst();




let about;



if(old){


about = await prisma.about.update({

where:{
id:old.id
},

data:{

title:body.title,

content:body.content

}

});



}else{


about = await prisma.about.create({

data:{

title:body.title,

content:body.content

}

});


}





return NextResponse.json(about);



}catch(error){


console.error(error);


return NextResponse.json(

{
error:"PUT 실패"
},

{
status:500
}

);


}

}