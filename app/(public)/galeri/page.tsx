'use client';

import { useState } from 'react';
import Image from 'next/image';
export default function ImageUpload() {
    const [uploading, setUploading] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            setImageUrl(data.url);
            alert('Upload successful!');
        } catch (error) {
            console.error('Error uploading:', error);
            alert('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                disabled={uploading}
            />
            {uploading && <p>Uploading...</p>}
            {imageUrl && <Image src={imageUrl} alt="Uploaded" />}
        </div>
    );
}