# ImCrypt - Image Encryption & Decryption System

## College Final Year Project

### Project Team

- **Pawan Soni**
- **Pradhuman Singh Rajvi**
- **Parul Rathore**

### Project Overview

ImCrypt is a comprehensive image encryption and decryption system that provides secure image protection using XOR cipher with random key generation. The project includes both a command-line interface (CLI) and a modern web-based frontend.

### Features

- **Secure Encryption**: Uses XOR cipher with randomly generated keys for each pixel
- **Multiple Formats**: Supports PNG, JPG, and JPEG image formats
- **Dual Interface**: 
  - Command-line interface for quick operations
  - Web-based React frontend for user-friendly interaction
- **Key Management**: Generates and manages encryption keys securely
- **Real-time Preview**: Visual feedback during encryption/decryption process

### Technology Stack

#### Frontend
- React.js
- Tailwind CSS
- Axios for API communication

#### Backend
- Node.js
- Express.js
- Multer for file uploads
- Jimp for image processing

#### CLI
- Node.js
- Meow for CLI argument parsing
- Chalk for colored terminal output
- Ora for loading spinners

### Project Structure

```
imcrypt-main/
├── frontend/          # React web application
├── server/            # Express API server
├── utils/             # Core encryption/decryption logic
├── index.js           # CLI entry point
└── package.json       # Project dependencies
```

### Academic Purpose

This project was developed as a final year college project to demonstrate:
- Understanding of cryptographic concepts
- Full-stack web development skills
- API design and implementation
- User interface/experience design
- File handling and processing
- Security best practices

### Installation & Usage

See FRONTEND_README.md for detailed setup instructions.

### License

MIT License

---

**Developed with ❤️ by Pawan Soni, Pradhuman Singh Rajvi & Parul Rathore**
