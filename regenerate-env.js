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
    
    console.log('Password:', password);
    console.log('Generated Hash:', hash);
    
    // Test comparison immediately
    const isValid = await bcryptjs.compare(password, hash);
    console.log('Immediate comparison test:', isValid);
    
    // Save to .env.local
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
    console.log('\n✓ .env.local file updated successfully!');
    console.log('Admin Email: admin@example.com');
    console.log('Admin Password: password123');
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

generateEnv();
