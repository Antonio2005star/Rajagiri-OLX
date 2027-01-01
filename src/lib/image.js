const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SOURCE_BYTES = 8 * 1024 * 1024;
const MAX_EDGE = 1000;

function loadImage(source) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("That image could not be read. Try another file."));
        image.src = source;
    });
}

export async function prepareImageFile(file) {
    if (!file) return null;

    if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error("Please choose a JPG, PNG, or WEBP image.");
    }

    if (file.size > MAX_SOURCE_BYTES) {
        throw new Error("Please choose an image smaller than 8 MB.");
    }

    const objectUrl = URL.createObjectURL(file);

    try {
        const image = await loadImage(objectUrl);
        const scale = Math.min(1, MAX_EDGE / image.width, MAX_EDGE / image.height);
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);

        return canvas.toDataURL("image/jpeg", 0.8);
    } finally {
        URL.revokeObjectURL(objectUrl);
    }
}
