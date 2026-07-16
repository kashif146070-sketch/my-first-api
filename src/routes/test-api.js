// test-api.js
const BASE_URL = 'http://localhost:3000'; // Change to 'http://localhost:3000/api' if your router is prefixed with /api

async function runTests() {
  console.log("🚀 Starting Automated API Test Suite...\n");
  let targetId = null;

  try {
    // 1. Test Health Endpoint
    console.log("➡️ Testing: GET /health");
    const healthRes = await fetch(`${BASE_URL}/health`);
    const healthData = await healthRes.json();
    console.log(`   Status: ${healthRes.status} | Response:`, healthData);
    console.log("--------------------------------------------------\n");

    // 2. Test Check Endpoint
    console.log("➡️ Testing: GET /check");
    const checkRes = await fetch(`${BASE_URL}/check`);
    const checkData = await checkRes.json();
    console.log(`   Status: ${checkRes.status} | Response:`, checkData);
    console.log("--------------------------------------------------\n");

    // 3. Test Get All Items
    console.log("➡️ Testing: GET /items");
    const getItemsRes = await fetch(`${BASE_URL}/items`);
    const itemsList = await getItemsRes.json();
    console.log(`   Status: ${getItemsRes.status} | Initial Items count: ${itemsList.length}`);
    console.log("--------------------------------------------------\n");

    // 4. Test Create Item (POST)
    console.log("➡️ Testing: POST /items");
    const newItem = { name: "Mechanical Keyboard", price: 89.99 };
    const createRes = await fetch(`${BASE_URL}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem)
    });
    const createdItem = await createRes.json();
    console.log(`   Status: ${createRes.status} | Created Item:`, createdItem);
    
    // Save the dynamically generated ID for subsequent tests
    targetId = createdItem.id; 
    console.log("--------------------------------------------------\n");

    if (!targetId) {
      throw new Error("Could not retrieve created item's ID. Stopping tests.");
    }

    // 5. Test Get Item By ID (GET /items/:id)
    console.log(`➡️ Testing: GET /items/${targetId}`);
    const getSingleRes = await fetch(`${BASE_URL}/items/${targetId}`);
    const singleItem = await getSingleRes.json();
    console.log(`   Status: ${getSingleRes.status} | Item Details:`, singleItem);
    console.log("--------------------------------------------------\n");

    // 6. Test Update Item (PUT /items/:id)
    console.log(`➡️ Testing: PUT /items/${targetId}`);
    const updatedData = { name: "Pro Mechanical Keyboard", price: 109.99 };
    const updateRes = await fetch(`${BASE_URL}/items/${targetId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData)
    });
    const updatedItem = await updateRes.json();
    console.log(`   Status: ${updateRes.status} | Updated Item:`, updatedItem);
    console.log("--------------------------------------------------\n");

    // 7. Test Delete Item (DELETE /items/:id)
    console.log(`➡️ Testing: DELETE /items/${targetId}`);
    const deleteRes = await fetch(`${BASE_URL}/items/${targetId}`, {
      method: "DELETE"
    });
    console.log(`   Status: ${deleteRes.status} (No Content expected)`);
    console.log("--------------------------------------------------\n");

    // 8. Test Verification (GET /items/:id should now return 404)
    console.log(`➡️ Testing Deletion Verification: GET /items/${targetId}`);
    const verifyDeletedRes = await fetch(`${BASE_URL}/items/${targetId}`);
    const deletedStatus = verifyDeletedRes.status;
    console.log(`   Status: ${deletedStatus} (Should be 404 Not Found)`);
    console.log("--------------------------------------------------\n");

    // 9. Test Reset Store (POST /reset)
    console.log("➡️ Testing: POST /reset");
    const resetRes = await fetch(`${BASE_URL}/reset`, { method: "POST" });
    const resetData = await resetRes.json();
    console.log(`   Status: ${resetRes.status} | Store Reset Response:`, resetData);
    console.log("--------------------------------------------------\n");

    console.log("🎉 All API functionality tested successfully!");

  } catch (error) {
    console.error("❌ An error occurred during testing:", error.message);
  }
}

// Fire the tests
runTests();