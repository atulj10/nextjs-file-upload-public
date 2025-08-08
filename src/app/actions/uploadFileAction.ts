"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { Buffer } from "buffer";

/**
 * Handles file uploads on the server.
 * Saves the file to the `public/uploads/<folder>` directory
 * and returns the public URL to access the uploaded file.
 *
 * @param formData FormData containing:
 *   - file: The file to upload (required)
 *   - folder: Optional folder name inside /public/uploads
 * @returns Public URL of the uploaded file, or null if upload fails
 */
export async function uploadFileAction(
  formData: FormData
): Promise<string | null> {
  // Extract the file and optional folder name from the form
  const file = formData.get("file") as File;
  const folder = (formData.get("folder") as string) || "default";

  console.log("uploadFile called with:", {
    fileName: file?.name,
    fileSize: file?.size,
    folder,
  });

  // Validate the file input
  if (!file || file.size === 0) {
    console.log("No file provided or file is empty");
    return null;
  }

  try {
    // Convert file into a Node.js buffer for saving to disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate a unique filename using timestamp + random string
    const timestamp = Date.now();
    const fileExtension = file.name.split(".").pop();
    const filename = `${timestamp}-${Math.random()
      .toString(36)
      .substring(7)}.${fileExtension}`;

    // Absolute path to the upload directory
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    console.log("Upload directory:", uploadDir);

    // Create the directory if it doesn’t exist
    await mkdir(uploadDir, { recursive: true });

    // Full path where the file will be stored
    const filepath = path.join(uploadDir, filename);

    // Write the file to disk
    await writeFile(filepath, buffer);
    console.log("File written to:", filepath);

    // Public URL path that can be used in <img src="..."> or links
    const urlPath = `/uploads/${folder}/${filename}`;
    console.log("Returning URL path:", urlPath);

    return urlPath;
  } catch (error) {
    // Log and rethrow errors for better debugging
    console.error("File upload error:", error);
    throw error;
  }
}
