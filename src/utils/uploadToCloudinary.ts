export class UploadError extends Error {}

export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();

  formData.append("file", file);
  const response = await fetch("/api/cloudinary", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new UploadError(`No se ha podido subir la foto ${file.name}.`);
  }

  const data = await response.json();

  return data.url;
}
