import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { string } from "zod";
import { NextResponse } from 'next/server';



export async function POST(req: Request) {
     const {email,password} = await req.json();
      const penduduk = await PendudukService.login(email:string, password:string);
  return NextResponse.json(penduduk);
}