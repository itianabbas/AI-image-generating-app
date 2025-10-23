
export interface Base64File {
    base64Data: string;
    mimeType: string;
}

export function fileToBase64(file: File): Promise<Base64File> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            const [header, data] = result.split(',');
            if (!header || !data) {
                return reject(new Error("Invalid file format."));
            }
            const mimeType = header.match(/:(.*?);/)?.[1] || file.type;
            resolve({ base64Data: data, mimeType });
        };
        reader.onerror = (error) => reject(error);
    });
}
