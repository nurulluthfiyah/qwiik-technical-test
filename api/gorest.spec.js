const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
console.log("DEBUG: GOREST_TOKEN =", process.env.GOREST_TOKEN);

const { request } = require('@playwright/test');
const assert = require('assert');

const GOREST_BASE = 'https://gorest.co.in/public/v2';
const TOKEN = process.env.GOREST_TOKEN;

(async ()=>{
  if(!TOKEN){ console.error('GOREST_TOKEN not set. Set environment variable and retry.'); process.exit(1); }
  const apiRequest = await request.newContext({
    extraHTTPHeaders: { Authorization: `Bearer ${TOKEN}` }
  });

  try {
    // Create user
    const newUser = {
      name: "Test User " + Date.now(),
      email: `testuser${Date.now()}@example.com`,
      gender: "male",
      status: "active"
    };
    let res = await apiRequest.post(`${GOREST_BASE}/users`, { data: newUser });
    assert.strictEqual(res.status(), 201, 'Create user failed');
    const created = await res.json();
    console.log('Created user id:', created.id);

    // Get user
    res = await apiRequest.get(`${GOREST_BASE}/users/${created.id}`);
    assert.strictEqual(res.status(), 200);
    const userDetails = await res.json();
    console.log('User fetched:', userDetails.email);

    // Update user
    const updatePayload = { name: 'Updated Name ' + Date.now() };
    res = await apiRequest.patch(`${GOREST_BASE}/users/${created.id}`, { data: updatePayload });
    assert.strictEqual(res.status(), 200);
    const updated = await res.json();
    console.log('Updated name:', updated.name);
  } catch (err) {
    console.error('API test failed:', err);
    process.exit(1);
  } finally {
    await apiRequest.dispose();
  }
})();
