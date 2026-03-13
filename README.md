# ImCrypt - Image Encryption & Decryption System

## College Final Year Project

### Project Team

- **Pawan Soni**
- **Pradhuman Singh Rajvi**
- **Parul Rathore**

---

## Overview

ImCrypt is a comprehensive image encryption and decryption system that provides secure image protection using XOR cipher with random key generation. The project includes both a command-line interface (CLI) and a modern web-based frontend built with React and Tailwind CSS.

## Features

- 🔒 **Secure Encryption**: Uses XOR cipher with randomly generated keys for each pixel
- 🖼️ **Multiple Formats**: Supports PNG, JPG, and JPEG image formats
- 💻 **Dual Interface**: 
  - Command-line interface for quick operations
  - Web-based React frontend for user-friendly interaction
- 🔑 **Key Management**: Generates and manages encryption keys securely
- 👁️ **Real-time Preview**: Visual feedback during encryption/decryption process
- 📥 **Download Support**: Download encrypted images and keys easily

## Technology Stack

### Frontend
- React.js
- Tailwind CSS
- Axios for API communication

### Backend
- Node.js
- Express.js
- Multer for file uploads
- Jimp for image processing

### CLI
- Node.js
- Meow for CLI argument parsing
- Chalk for colored terminal output
- Ora for loading spinners

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd imcrypt-main
```

2. **Install CLI dependencies**
```bash
npm install
```

3. **Install Server dependencies**
```bash
cd server
npm install
cd ..
```

4. **Install Frontend dependencies**
```bash
cd frontend
npm install
cd ..
```

## Usage

### Web Application

1. **Start the Backend Server**
```bash
cd server
npm start
```
The server will run on `http://localhost:5000`

2. **Start the Frontend (in a new terminal)**
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

3. **Using the Web Interface**
   - Navigate to `http://localhost:3000`
   - **Encrypt Tab**: Upload an image, click encrypt, download the encrypted image and key
   - **Decrypt Tab**: Upload encrypted image, paste/upload the key, click decrypt

### Command Line Interface

**Encrypt an image:**
```bash
imcrypt -e myImage.png -i encryptedImage.png -p keyFile.txt
```

**Decrypt an image:**
```bash
imcrypt -d encryptedImage.png -k keyFile.txt -i decryptedImage.png
```

**Get help:**
```bash
imcrypt help
```

## Project Structure

```
imcrypt-main/
├── frontend/              # React web application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.js        # Main app component
│   │   └── index.css     # Tailwind styles
│   └── package.json
├── server/               # Express API server
│   ├── server.js        # API endpoints
│   └── package.json
├── utils/               # Core encryption/decryption logic
│   ├── encrypt.js
│   ├── decrypt.js
│   ├── cli.js
│   └── init.js
├── index.js            # CLI entry point
├── package.json        # Main project dependencies
└── README.md
```

## How It Works

### Encryption Process
1. Image is read and converted to RGBA pixel data
2. A random key (0-255) is generated for each pixel value
3. Each pixel value is XOR'd with its corresponding key
4. The encrypted image and key are saved separately

### Decryption Process
1. Encrypted image and key are loaded
2. Each pixel value is XOR'd with its corresponding key value
3. The original image is restored and saved

## Important Notes

- **PNG images** maintain perfect quality after encryption/decryption
- **JPG/JPEG images** may have minor pixel differences due to lossy compression
- **Keep your encryption key safe** - it's essential for decryption!
- Both the encrypted image and key file are required for decryption

## Academic Purpose

This project was developed as a final year college project to demonstrate:
- Understanding of cryptographic concepts
- Full-stack web development skills
- API design and implementation
- User interface/experience design
- File handling and processing
- Security best practices

## License

MIT License - See LICENSE file for details

## Contributors

- **Pawan Soni**
- **Pradhuman Singh Rajvi**
- **Parul Rathore**

---

**Developed with ❤️ as a College Final Year Project**
