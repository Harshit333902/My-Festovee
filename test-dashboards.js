const http = require('http');

async function testDashboards() {
    try {
        // 1. Get CSRF Token
        const csrfRes = await fetch('http://localhost:3000/api/auth/csrf');
        const csrfData = await csrfRes.json();
        const csrfToken = csrfData.csrfToken;
        let cookies = csrfRes.headers.get('set-cookie');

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

        // Extract session cookie
        const authCookies = loginRes.headers.get('set-cookie');
        if (authCookies) cookies = authCookies;

        // 3. Test Admin Dashboard
        const adminRes = await fetch('http://localhost:3000/api/admin/dashboard', {
            headers: { 'Cookie': cookies }
        });
        console.log("Admin Dashboard:", adminRes.status, await adminRes.text());

        // 4. Test Store Dashboard
        const storeRes = await fetch('http://localhost:3000/api/store/dashboard', {
            headers: { 'Cookie': cookies }
        });
        console.log("Store Dashboard:", storeRes.status, await storeRes.text());

        // 5. Test Is-Admin
        const isAdminRes = await fetch('http://localhost:3000/api/admin/is-admin', {
            headers: { 'Cookie': cookies }
        });
        console.log("Is Admin:", isAdminRes.status, await isAdminRes.text());

        // 6. Test Is-Seller
        const isSellerRes = await fetch('http://localhost:3000/api/store/is-seller', {
            headers: { 'Cookie': cookies }
        });
        console.log("Is Seller:", isSellerRes.status, await isSellerRes.text());

    } catch (err) {
        console.error("Test error:", err);
    }
}

testDashboards();
