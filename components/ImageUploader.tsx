
import React, { useState, useCallback, useRef } from 'react';
import { ImageIcon } from './icons/ImageIcon';

interface ImageUploaderProps {
    onImageSelect: (file: File | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = useCallback((files: FileList | null) => {
        const file = files?.[0];
        if (file && file.type.startsWith('image/')) {
            onImageSelect(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            onImageSelect(null);
            setPreview(null);
        }
    }, [onImageSelect]);

    const onDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileChange(e.dataTransfer.files);
    };

    const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFileChange(e.target.files);
    };

    const onUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={onFileInputChange}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
            />
            <label
                htmlFor="file-upload"
                onDragEnter={onDragEnter}
                onDragOver={onDragEnter}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={onUploadClick}
                className={`flex justify-center items-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                    ${isDragging ? 'border-indigo-400 bg-gray-700/50' : 'border-gray-600 hover:border-gray-500'}
                    ${preview ? 'p-0 border-solid' : 'p-4'}`}
            >
                {preview ? (
                    <img src={preview} alt="Image preview" className="object-contain h-full w-full rounded-lg" />
                ) : (
                    <div className="text-center text-gray-400">
                        <ImageIcon className="w-12 h-12 mx-auto mb-3" />
                        <p className="font-semibold">Click to upload or drag and drop</p>
                        <p className="text-sm">PNG, JPG, or WEBP</p>
                    </div>
                )}
            </label>
        </div>
    );
};

export default ImageUploader;
