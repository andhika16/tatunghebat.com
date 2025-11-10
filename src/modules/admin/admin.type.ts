export interface AdminInput {
  nama_user: string;
  password: string;
  role?: "ADMIN" | "USER";
}

export interface AdminOutput {
  id: number;
  nama_user: string;
  role: "ADMIN" | "USER";
  tanggalBuat: Date;
  tanggalUbah: Date;
}
