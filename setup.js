const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const crypto = require('crypto');

/**
 * Agasaro Setup Script
 * This script automates the initial setup of the project.
 */
function setup() {
    console.log('\x1b[36m%s\x1b[0m', '🚀 Starting Agasaro Setup...');

    const envPath = path.join(__dirname, '.env');
    const examplePath = path.join(__dirname, '.env.example');

    // 1. Create .env file
    if (!fs.existsSync(envPath)) {
        if (fs.existsSync(examplePath)) {
            console.log('📝 Creating .env file from .env.example...');
            let envContent = fs.readFileSync(examplePath, 'utf8');

            // Generate a secure NEXTAUTH_SECRET
            const secret = crypto.randomBytes(32).toString('base64');
            envContent = envContent.replace('your-secret-key-here', secret);

            fs.writeFileSync(envPath, envContent);
            console.log('\x1b[32m%s\x1b[0m', '✅ .env file created with a fresh NEXTAUTH_SECRET.');
        } else {
            console.error('\x1b[31m%s\x1b[0m', '❌ Error: .env.example not found. Please ensure it exists in the root directory.');
            process.exit(1);
        }
    } else {
        console.log('ℹ️  .env file already exists. Skipping creation.');
    }

    // 2. Install Dependencies (if needed)
    // Note: If this script is run via 'npm run setup', dependencies are already installed.
    // However, if run as 'node setup.js', we might need to install them.
    if (!fs.existsSync(path.join(__dirname, 'node_modules'))) {
        console.log('📦 Installing dependencies... This may take a moment.');
        try {
            execSync('npm install', { stdio: 'inherit' });
        } catch (error) {
            console.error('\x1b[31m%s\x1b[0m', '❌ Error installing dependencies. Please run "npm install" manually.');
            process.exit(1);
        }
    }

    // 3. Database Initialization
    console.log('🗄️  Initializing database (SQLite)...');
    try {
        execSync('npx prisma db push', { stdio: 'inherit' });
        execSync('npx prisma generate', { stdio: 'inherit' });
        console.log('\x1b[32m%s\x1b[0m', '✅ Database initialized successfully.');
    } catch (error) {
        console.warn('\x1b[33m%s\x1b[0m', '⚠️  Warning: Prisma initialization failed. You may need to run "npx prisma db push" manually later.');
    }

    console.log('\n\x1b[35m%s\x1b[0m', '✨ Setup Complete! ✨');
    console.log('--------------------------------------------------');
    console.log('👉 To start the app: \x1b[1mnpm run dev\x1b[0m');
    console.log('👉 Admin Login: \x1b[1madmin@agasaro.com / agasaro2026\x1b[0m');
    console.log('--------------------------------------------------\n');
}

setup();
