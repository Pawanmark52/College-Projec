import React, { useState } from 'react';
import axios from 'axios';

const EncryptTab = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setResult(null);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleEncrypt = async () => {
        if (!selectedFile) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('image', selectedFile);

        try {
            const response = await axios.post('http://localhost:5000/api/encrypt', formData);
            setResult(response.data);
        } catch (error) {
            alert('Encryption failed: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    const downloadImage = () => {
        const link = document.createElement('a');
        link.href = result.encryptedImage;
        link.download = `encrypted_image.${result.extension}`;
        link.click();
    };

    const downloadKey = () => {
        const blob = new Blob([result.key], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'encryption_key.txt';
        link.click();
    };

    return (
        <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors">
                <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="encrypt-file-input"
                />
                <label htmlFor="encrypt-file-input" className="cursor-pointer">
                    {preview ? (
                        <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                    ) : (
                        <div>
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">Click to upload an image</p>
                            <p className="text-xs text-gray-500">PNG, JPG, JPEG</p>
                        </div>
                    )}
                </label>
            </div>

            {selectedFile && !result && (
                <button
                    onClick={handleEncrypt}
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Encrypting...
                        </span>
                    ) : (
                        '🔒 Encrypt Image'
                    )}
                </button>
            )}

            {result && (
                <div className="space-y-4 bg-green-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-green-800 mb-4">✅ Encryption Successful!</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-semibold text-gray-700 mb-2">Encrypted Image:</p>
                            <img src={result.encryptedImage} alt="Encrypted" className="w-full rounded-lg shadow-md" />
                            <button
                                onClick={downloadImage}
                                className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
                            >
                                📥 Download Image
                            </button>
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-gray-700 mb-2">Encryption Key:</p>
                            <textarea
                                value={result.key}
                                readOnly
                                className="w-full h-32 p-3 border rounded-lg font-mono text-xs bg-white"
                            />
                            <button
                                onClick={downloadKey}
                                className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
                            >
                                📥 Download Key
                            </button>
                        </div>
                    </div>

                    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mt-4">
                        <p className="text-sm text-yellow-800">
                            ⚠️ <strong>Important:</strong> Save both the encrypted image and the key file. You'll need both to decrypt the image later!
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setSelectedFile(null);
                            setPreview(null);
                            setResult(null);
                        }}
                        className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
                    >
                        🔄 Encrypt Another Image
                    </button>
                </div>
            )}
        </div>
    );
};

export default EncryptTab;
