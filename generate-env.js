/* eslint-disable @typescript-eslint/no-require-imports */
const bcryptjs = require('bcryptjs');
const crypto = require('crypto');
const fs = require('fs');

async function generateEnv() {
  try {
    const password = 'password123';
    const salt = await bcryptjs.genSalt(10);
    const hash = await bcryptjs.hash(password, salt);
    const jwtSecret = crypto.randomBytes(32).toString('hex');
    
    const envContent = `# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio_db?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=${jwtSecret}

# Admin Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=password123
ADMIN_PASSWORD_HASH=${hash}

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
`;
    
    fs.writeFileSync('.env.local', envContent);
    console.log('✓ .env.local file created successfully!');
    console.log('\nLogin credentials:');
    console.log('Email: admin@example.com');
    console.log('Password: password123');
    console.log('\nYou can change these values in .env.local anytime.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

generateEnv();
