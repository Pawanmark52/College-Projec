import React, { useState } from 'react';
import EncryptTab from './components/EncryptTab';
import DecryptTab from './components/DecryptTab';

function App() {
  const [activeTab, setActiveTab] = useState('encrypt');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            🔐 ImCrypt
          </h1>
          <p className="text-gray-300 text-lg">
            Secure Image Encryption & Decryption
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('encrypt')}
              className={`flex-1 py-4 px-6 text-lg font-semibold transition-all ${activeTab === 'encrypt'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              🔒 Encrypt
            </button>
            <button
              onClick={() => setActiveTab('decrypt')}
              className={`flex-1 py-4 px-6 text-lg font-semibold transition-all ${activeTab === 'decrypt'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              🔓 Decrypt
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'encrypt' ? <EncryptTab /> : <DecryptTab />}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-white text-sm mb-2">
            College Final Year Project
          </p>
          <p className="text-gray-300 text-sm">
            Built by: Pawan Soni, Pradhuman Singh Rajvi & Parul Rathore
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
