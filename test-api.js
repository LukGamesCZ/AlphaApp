const http = require('http');

// Test API připojení
function testAPI() {
  const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/health',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Response:', data);
      if (res.statusCode === 200) {
        console.log('✅ API server je funkční!');
      } else {
        console.log('❌ API server má problémy');
      }
    });
  });

  req.on('error', (error) => {
    console.log('❌ Chyba při připojení k API:', error.message);
  });

  req.end();
}

// Test registrace
function testRegister() {
  const postData = JSON.stringify({
    email: 'test@example.com',
    password: 'test123',
    confirmPassword: 'test123'
  });

  const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    console.log(`\nRegistrace Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Registrace Response:', data);
    });
  });

  req.on('error', (error) => {
    console.log('❌ Chyba při registraci:', error.message);
  });

  req.write(postData);
  req.end();
}

// Spuštění testů
console.log('🧪 Testování API...\n');
testAPI();

// Počkej 2 sekundy a pak testuj registraci
setTimeout(() => {
  testRegister();
}, 2000);
