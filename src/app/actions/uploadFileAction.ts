"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { Buffer } from "buffer";

export async function uploadFileAction(
  formData: FormData
): Promise<string | null> {
  const file = formData.get("file") as File;
  const folder = (formData.get("folder") as string) || "default";

  console.log("uploadFile called with:", {
    fileName: file?.name,
    fileSize: file?.size,
    folder,
  });

  if (!file || file.size === 0) {
    console.log("No file provided or file is empty");
    return null;
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create unique filename
    const timestamp = Date.now();
    const fileExtension = file.name.split(".").pop();
    const filename = `${timestamp}-${Math.random()
      .toString(36)
      .substring(7)}.${fileExtension}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);

    console.log("Upload directory:", uploadDir);

    // Ensure upload directory exists
    await mkdir(uploadDir, { recursive: true });

    // Write file
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    console.log("File written to:", filepath);

    // Return URL path
    const urlPath = `/uploads/${folder}/${filename}`;
    console.log("Returning URL path:", urlPath);
    return urlPath;
  } catch (error) {
    console.error("File upload error:", error);
    throw error;
  }
}
