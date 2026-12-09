import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { uploadBuffer } from "@/lib/cloudinary";

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in to upload." }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose a file." }, { status: 400 });
  const allowed = file.type.startsWith("image/") || file.type === "application/pdf";
  if (!allowed) return NextResponse.json({ error: "Upload an image or a PDF." }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Keep files under 8MB." }, { status: 400 });
  try {
    const url = await uploadBuffer(Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
