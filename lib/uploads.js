import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");

export const MAX_BYTES = 2 * 1024 * 1024;

const EKSTENSI = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export function validateImage(file) {
  if (!file || typeof file === "string" || file.size === 0) {
    return { skip: true };
  }
  if (!EKSTENSI[file.type]) {
    return { error: "Foto harus berformat JPG, PNG, atau WebP." };
  }
  if (file.size > MAX_BYTES) {
    return { error: "Ukuran foto maksimal 2 MB." };
  }
  return { ok: true };
}

export async function saveImage(file) {
  await mkdir(UPLOAD_DIR, { recursive: true });
  const nama = `${randomUUID()}${EKSTENSI[file.type]}`;
  await writeFile(
    path.join(UPLOAD_DIR, nama),
    Buffer.from(await file.arrayBuffer())
  );
  return nama;
}

export async function deleteImage(nama) {
  if (!nama) return;
  try {
    await unlink(path.join(UPLOAD_DIR, path.basename(nama)));
  } catch {
    // file sudah tidak ada, abaikan
  }
}