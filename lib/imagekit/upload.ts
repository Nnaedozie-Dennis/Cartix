import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function uploadImage(file: File) {
  const buffer = await file.arrayBuffer();
  const response = await imagekit.upload({
    file: Buffer.from(buffer),
    fileName: file.name,
  });
  return response.url;
}
