"use client";

import { useState } from "react";
import { uploadFileAction } from "./actions/uploadFileAction";

export default function Home() {
  const [uploadedUrl, setUploadedUrl] = useState<string>("");

  const handleSubmit = async (formData: FormData) => {
    const url = await uploadFileAction(formData);
    if (url) {
      setUploadedUrl(url);
    } else {
      alert("Upload failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">Upload a File</h1>

        <form
          action={handleSubmit}
          className="space-y-4 border border-gray-200 rounded-lg p-4"
        >
          <input
            type="file"
            name="file"
            className="block w-full p-3  text-sm  text-gray-600 border hover:border-gray-400 transition-all border-gray-300 rounded-lg cursor-pointer focus:outline-none"
          />
          <input type="hidden" name="folder" value="images" />

          <button
            type="submit"
            className="w-full py-2 px-4 bg-slate-400 cursor-pointer text-white font-semibold rounded-lg hover:bg-slate-500 transition-colors"
          >
            Upload
          </button>
        </form>

        {uploadedUrl && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-700 mb-2">Uploaded File:</p>
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline text-sm break-all"
            >
              {uploadedUrl}
            </a>
            <div className="mt-4">
              <img
                src={uploadedUrl}
                alt="Uploaded file"
                className="max-w-full h-auto rounded-md border"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
