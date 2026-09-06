const IMAGE_PREFIX = "aafno:item-image:";

export function uploadItemPhoto(file) {
  if (!file) return Promise.resolve("");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const key = `${IMAGE_PREFIX}${crypto.randomUUID?.() || `${Date.now()}-${file.name}`}`;
      try {
        localStorage.setItem(key, dataUrl);
        resolve(dataUrl);
      } catch (error) {
        reject(new Error(`Could not save the image locally: ${error.message}`));
      }
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

export function removeItemPhoto(key) {
  if (key?.startsWith(IMAGE_PREFIX)) localStorage.removeItem(key);
}
