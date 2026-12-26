import { createClient } from "@/lib/supabase/client";

const MAX_BYTES = 5 * 1024 * 1024;
/** The single public bucket; folders keep covers, galleries and avatars apart. */
const BUCKET = "covers";

/**
 * Raster image types only. SVG is excluded on purpose: it is a document that
 * can carry scripts, and the bucket is public. The map also supplies the file
 * extension so the stored name never trusts the uploaded file's own suffix.
 */
const ALLOWED_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
  ["image/gif", "gif"],
]);

export type UploadResult = { ok: true; url: string } | { ok: false; message: string };

/**
 * Upload one image to the public `covers` bucket using the signed-in admin's
 * session (the bucket's RLS policies require `is_admin()`), so no service key is
 * ever involved. Shared by the single-image field and the gallery so both
 * enforce the same type/size limits and land in the same kind of folder.
 *
 * Never throws: validation and network failures come back as `ok: false` so the
 * caller can show the message inline.
 */
export async function uploadImage(file: File, folder: string): Promise<UploadResult> {
  const extension = ALLOWED_TYPES.get(file.type);
  if (!extension) {
    return { ok: false, message: "Use a JPG, PNG, WebP, AVIF or GIF image." };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, message: "Images must be 5MB or smaller." };
  }

  try {
    const supabase = createClient();
    const path = `${folder}/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });

    if (error) return { ok: false, message: error.message };

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return { ok: true, url: data.publicUrl };
  } catch (caught) {
    return {
      ok: false,
      message: caught instanceof Error ? caught.message : "Upload failed.",
    };
  }
}
