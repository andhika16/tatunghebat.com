import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { PendudukSchema } from "@/src/modules/penduduk/penduduk.validation";
import { NextResponse } from "next/server";
import { z } from "zod";


// 🟢 GET semua penduduk
export async function GET() {
    const data = await PendudukService.findAll();
  return NextResponse.json(data)
}




export async function POST(req: Request, res: Response) {
  try {
    const body = await req.json();

    const penduduk = {
      nik: body.nik,
      nama: body.nama,
      tempatLahir: body.tempatLahir,
      tanggalLahir: new Date(body.tanggalLahir), // pastikan valid date
      jenisKelamin: body.jenisKelamin,
      alamat: body.alamat,
      email: body.email,
      password: body.password,
    };
 const validatedData = PendudukSchema.parse(penduduk);
    // Simpan ke database
    const created = await PendudukService.create(validatedData);

    // ✅ Serialize semua Date agar bisa dikirim via JSON
    const serialized = JSON.parse(
      JSON.stringify(created, (key, value) =>
        value instanceof Date ? value.toISOString() : value
      )
    );



      return NextResponse.json({
      success: true,
      message: 'Penduduk berhasil dibuat',
      data: serialized
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      }, { status: 400 });
    }

    // ✅ Handle error lainnya
    console.error('Error creating penduduk:', error);
    
    return NextResponse.json({
      success: false,
      message: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
}



