import { NextResponse } from "next/server";


export async function POST(req:Request){


const body = await req.json();


if(
body.code !== process.env.ADMIN_CODE
){

return NextResponse.json(
{
success:false
},
{
status:401
}
);

}



const response = NextResponse.json({
success:true
});



response.cookies.set(
"admin_session",
"authenticated",
{
httpOnly:true,
secure:false,
sameSite:"lax",
maxAge:60*60*24
}
);



return response;


}