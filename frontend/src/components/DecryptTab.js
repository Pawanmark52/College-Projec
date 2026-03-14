import React, { useState } from 'react';
import axios from 'axios';

const DecryptTab = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [keyText, setKeyText] = useState('');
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

    const handleKeyFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setKeyText(reader.result.trim());
            };
            reader.readAsText(file);
        }
    };

    const handleDecrypt = async () => {
        if (!selectedFile || !keyText) {
            alert('Please provide both an encrypted image and a key');
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('image', selectedFile);
        formData.append('key', keyText.trim());

        try {
            const response = await axios.post('http://localhost:5000/api/decrypt', formData);
            setResult(response.data);
        } catch (error) {
            alert('Decryption failed: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    const downloadImage = () => {
        const link = document.createElement('a');
        link.href = result.decryptedImage;
        link.download = `decrypted_image.${result.extension}`;
        link.click();
    };

    return (
        <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="decrypt-file-input"
                />
                <label htmlFor="decrypt-file-input" className="cursor-pointer">
                    {preview ? (
                        <div>
                            <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                            <p className="mt-2 text-sm text-green-600 font-semibold">✅ Image loaded</p>
                        </div>
                    ) : (
                        <div>
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">Click to upload encrypted image</p>
                            <p className="text-xs text-gray-500">PNG, JPG, JPEG</p>
                        </div>
                    )}
                </label>
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Decryption Key: {keyText.trim() ? '✅' : '❌'}
                </label>
                <div className="space-y-2">
                    <textarea
                        value={keyText}
                        onChange={(e) => setKeyText(e.target.value)}
                        placeholder="Paste your encryption key here..."
                        className="w-full h-32 p-3 border border-gray-300 rounded-lg font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="flex items-center justify-center">
                        <span className="text-gray-500 text-sm">or</span>
                    </div>
                    <input
                        type="file"
                        accept=".txt"
                        onChange={handleKeyFileSelect}
                        className="hidden"
                        id="key-file-input"
                    />
                    <label
                        htmlFor="key-file-input"
                        className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg cursor-pointer transition-colors"
                    >
                        📁 Upload Key File
                    </label>
                </div>
            </div>

            {!result && (
                <button
                    onClick={handleDecrypt}
                    disabled={loading || !selectedFile || !keyText.trim()}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Decrypting...
                        </span>
                    ) : (
                        `🔓 Decrypt Image ${!selectedFile ? '(Upload image first)' : !keyText.trim() ? '(Enter key)' : ''}`
                    )}
                </button>
            )}

            {result && (
                <div className="space-y-4 bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-800 mb-4">✅ Decryption Successful!</h3>

                    <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">Decrypted Image:</p>
                        <img src={result.decryptedImage} alt="Decrypted" className="w-full rounded-lg shadow-md" />
                        <button
                            onClick={downloadImage}
                            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
                        >
                            📥 Download Decrypted Image
                        </button>
                    </div>

                    <button
                        onClick={() => {
                            setSelectedFile(null);
                            setPreview(null);
                            setKeyText('');
                            setResult(null);
                        }}
                        className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
                    >
                        🔄 Decrypt Another Image
                    </button>
                </div>
            )}
        </div>
    );
};

export default DecryptTab;
