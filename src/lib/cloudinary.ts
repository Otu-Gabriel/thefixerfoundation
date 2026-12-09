import { v2 as cloudinary } from "cloudinary";

export function cloudinaryConfigured() {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}

function client() {
  if (!cloudinaryConfigured()) {
    throw new Error("Cloudinary is not configured. Add the cloud name, API key, and API secret.");
  }
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

export async function uploadBuffer(buffer: Buffer) {
  const api = client();
  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    const stream = api.uploader.upload_stream(
      { folder: "fixer-foundation", resource_type: "auto", unique_filename: true },
      (error, uploaded) => {
        if (error || !uploaded) reject(error ?? new Error("Upload failed"));
        else resolve(uploaded);
      },
    );
    stream.end(buffer);
  });
  return result.secure_url;
}

export async function uploadRemote(url: string) {
  const api = client();
  const uploaded = await api.uploader.upload(url, {
    folder: "fixer-foundation",
    resource_type: "image",
    unique_filename: true,
  });
  return uploaded.secure_url;
}
