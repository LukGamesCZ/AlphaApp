const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

async function installApp() {
  console.log('🚀 Instalace AppPamet aplikace...\n');

  try {
    // Kontrola Node.js verze
    const nodeVersion = process.version;
    const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
    
    if (majorVersion < 16) {
      console.error('❌ Potřebujete Node.js verzi 16 nebo vyšší. Aktuální verze:', nodeVersion);
      process.exit(1);
    }
    
    console.log('✅ Node.js verze:', nodeVersion);

    // Instalace závislostí
    console.log('\n📦 Instalace závislostí...');
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Závislosti byly úspěšně nainstalovány');

    // Kontrola databázového připojení
    console.log('\n🔌 Testování databázového připojení...');
    try {
      const mysql = require('mysql2/promise');
      const connection = await mysql.createConnection({
        host: 'cz1.helkor.eu',
        port: 3306,
        user: 'u2027_JlwndGD1rq',
        password: '5!Y8Yja5Z3lRKxKZdYjjzHD+',
        database: 's2027_apppamet'
      });
      
      await connection.execute('SELECT 1');
      await connection.end();
      console.log('✅ Databázové připojení je funkční');
    } catch (error) {
      console.error('❌ Chyba při připojení k databázi:', error.message);
      console.log('💡 Zkontrolujte internetové připojení a zkuste to znovu');
    }

    // Vytvoření build složky
    console.log('\n🏗️  Příprava build složky...');
    if (!fs.existsSync('build')) {
      fs.mkdirSync('build');
    }
    console.log('✅ Build složka je připravena');

    console.log('\n🎉 Instalace dokončena!');
    console.log('\n📋 Další kroky:');
    console.log('1. Spusťte aplikaci v development módu: npm run electron-dev');
    console.log('2. Nebo sestavte pro produkci: npm run build && npm run electron-pack');
    console.log('\n📖 Více informací najdete v README.md');

  } catch (error) {
    console.error('\n❌ Chyba při instalaci:', error.message);
    process.exit(1);
  }
}

// Spuštění instalace
installApp();
