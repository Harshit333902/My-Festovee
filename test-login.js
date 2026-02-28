const http = require('http');

async function testLogin() {
    try {
        // 1. Get CSRF Token
        const csrfRes = await fetch('http://localhost:3000/api/auth/csrf');
        const csrfData = await csrfRes.json();
        const csrfToken = csrfData.csrfToken;
        const cookies = csrfRes.headers.get('set-cookie');

        console.log("Got CSRF Token:", csrfToken);

        // 2. Post Login
        const params = new URLSearchParams();
        params.append('email', 'test@example.com');
        params.append('password', 'password123');
        params.append('csrfToken', csrfToken);
        params.append('json', 'true');

        const loginRes = await fetch('http://localhost:3000/api/auth/callback/credentials', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Cookie': cookies
            },
            body: params.toString()
        });

        const loginData = await loginRes.json();
        console.log("Login Result:", loginData);
    } catch (err) {
        console.error("Test error:", err);
    }
}

testLogin();
