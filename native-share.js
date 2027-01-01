import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

async function blobToBase64(blob) {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

window.shareInvoiceNative = async function shareInvoiceNative(blob, text) {
  if (!(blob instanceof Blob)) {
    throw new Error("ملف صورة الفاتورة غير صالح.");
  }

  const fileName = `invoice-${Date.now()}.png`;
  const base64 = await blobToBase64(blob);
  const saved = await Filesystem.writeFile({
    path: fileName,
    data: base64,
    directory: Directory.Cache,
    recursive: true
  });

  try {
    await Share.share({
      title: "فاتورة أوردر - الأصيل والفرج ستيل",
      text,
      files: [saved.uri],
      dialogTitle: "مشاركة صورة الفاتورة وبيانات الطلب"
    });
  } finally {
    try {
      await Filesystem.deleteFile({
        path: fileName,
        directory: Directory.Cache
      });
    } catch (cleanupError) {
      // Android may retain the cached file until the cache is cleared.
    }
  }
};
