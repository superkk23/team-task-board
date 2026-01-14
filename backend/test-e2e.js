/**
 * End-to-End Test Script
 * Tests all CRUD operations for the Task Board API
 */

const http = require('http');

// Helper function to make HTTP requests
function request(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: options.hostname,
      port: options.port || 5000,
      path: options.path,
      method: options.method,
      headers: options.headers
    }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
        } catch {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function runTests() {
  const BASE_HOST = '127.0.0.1';
  const BASE_PORT = '5000';
  let testsPassed = 0;
  let testsFailed = 0;

  console.log('╔═══════════════════════════════════════════════════════╗');
  console.log('║     TEAM TASK BOARD - END-TO-END API TESTS            ║');
  console.log('╚═══════════════════════════════════════════════════════╝\n');

  // TEST 1: GET all tasks
  console.log('TEST 1: GET /api/tasks - Get all tasks');
  try {
    const result = await request({
      hostname: BASE_HOST,
    port: BASE_PORT,
      path: '/api/tasks',
      method: 'GET'
    });

    if (result.status === 200 && result.data.success) {
      console.log(`✓ PASS - Status: ${result.status}, Count: ${result.data.count}`);
      testsPassed++;
    } else {
      console.log(`✗ FAIL - Status: ${result.status}`);
      testsFailed++;
    }
  } catch (err) {
    console.log(`✗ FAIL - Error: ${err.message}`);
    testsFailed++;
  }

  // TEST 2: POST - Create new task
  console.log('\nTEST 2: POST /api/tasks - Create new task');
  const newTask = {
    title: 'E2E Test Task',
    description: 'Created during end-to-end testing',
    priority: 'High',
    assignee: 'QA Tester',
    due_date: '2026-01-25'
  };

  let createdTaskId = null;
  try {
    const result = await request({
      hostname: BASE_HOST,
    port: BASE_PORT,
      path: '/api/tasks',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, newTask);

    if (result.status === 201 && result.data.success) {
      createdTaskId = result.data.data.id;
      console.log(`✓ PASS - Task created with ID: ${createdTaskId}`);
      testsPassed++;
    } else {
      console.log(`✗ FAIL - Status: ${result.status}`);
      testsFailed++;
    }
  } catch (err) {
    console.log(`✗ FAIL - Error: ${err.message}`);
    testsFailed++;
  }

  // TEST 3: GET single task
  console.log('\nTEST 3: GET /api/tasks/:id - Get single task');
  if (createdTaskId) {
    try {
      const result = await request({
        hostname: BASE_HOST,
    port: BASE_PORT,
        path: `/api/tasks/${createdTaskId}`,
        method: 'GET'
      });

      if (result.status === 200 && result.data.success && result.data.data.title === 'E2E Test Task') {
        console.log(`✓ PASS - Task retrieved: ${result.data.data.title}`);
        testsPassed++;
      } else {
        console.log(`✗ FAIL - Status: ${result.status}`);
        testsFailed++;
      }
    } catch (err) {
      console.log(`✗ FAIL - Error: ${err.message}`);
      testsFailed++;
    }
  } else {
    console.log('⊘ SKIP - No task ID from previous test');
  }

  // TEST 4: PUT - Update task
  console.log('\nTEST 4: PUT /api/tasks/:id - Update task');
  if (createdTaskId) {
    try {
      const result = await request({
        hostname: BASE_HOST,
    port: BASE_PORT,
        path: `/api/tasks/${createdTaskId}`,
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      }, { title: 'E2E Test Task (Updated)', priority: 'Low' });

      if (result.status === 200 && result.data.success) {
        console.log(`✓ PASS - Task updated: ${result.data.data.title}, Priority: ${result.data.data.priority}`);
        testsPassed++;
      } else {
        console.log(`✗ FAIL - Status: ${result.status}`);
        testsFailed++;
      }
    } catch (err) {
      console.log(`✗ FAIL - Error: ${err.message}`);
      testsFailed++;
    }
  } else {
    console.log('⊘ SKIP - No task ID from previous test');
  }

  // TEST 5: PATCH /move - Move task to different status
  console.log('\nTEST 5: PATCH /api/tasks/:id/move - Move task');
  if (createdTaskId) {
    try {
      const result = await request({
        hostname: BASE_HOST,
    port: BASE_PORT,
        path: `/api/tasks/${createdTaskId}/move`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' }
      }, { status: 'in-progress' });

      if (result.status === 200 && result.data.success && result.data.data.status === 'in-progress') {
        console.log(`✓ PASS - Task moved to: ${result.data.data.status}`);
        testsPassed++;
      } else {
        console.log(`✗ FAIL - Status: ${result.status}`);
        testsFailed++;
      }
    } catch (err) {
      console.log(`✗ FAIL - Error: ${err.message}`);
      testsFailed++;
    }
  } else {
    console.log('⊘ SKIP - No task ID from previous test');
  }

  // TEST 6: GET with filter
  console.log('\nTEST 6: GET /api/tasks?status=in-progress - Filter tasks');
  try {
    const result = await request({
      hostname: BASE_HOST,
    port: BASE_PORT,
      path: '/api/tasks?status=in-progress',
      method: 'GET'
    });

    if (result.status === 200 && result.data.success) {
      console.log(`✓ PASS - Filtered tasks count: ${result.data.count}`);
      testsPassed++;
    } else {
      console.log(`✗ FAIL - Status: ${result.status}`);
      testsFailed++;
    }
  } catch (err) {
    console.log(`✗ FAIL - Error: ${err.message}`);
    testsFailed++;
  }

  // TEST 7: DELETE - Delete task
  console.log('\nTEST 7: DELETE /api/tasks/:id - Delete task');
  if (createdTaskId) {
    try {
      const result = await request({
        hostname: BASE_HOST,
    port: BASE_PORT,
        path: `/api/tasks/${createdTaskId}`,
        method: 'DELETE'
      });

      if (result.status === 200 && result.data.success) {
        console.log(`✓ PASS - Task deleted`);
        testsPassed++;
      } else {
        console.log(`✗ FAIL - Status: ${result.status}`);
        testsFailed++;
      }
    } catch (err) {
      console.log(`✗ FAIL - Error: ${err.message}`);
      testsFailed++;
    }
  } else {
    console.log('⊘ SKIP - No task ID from previous test');
  }

  // TEST 8: Validation - Create task without title (should fail)
  console.log('\nTEST 8: POST /api/tasks - Validation (no title)');
  try {
    const result = await request({
      hostname: BASE_HOST,
    port: BASE_PORT,
      path: '/api/tasks',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { priority: 'High' });

    if (result.status === 400 && !result.data.success) {
      console.log(`✓ PASS - Validation error: ${result.data.error}`);
      testsPassed++;
    } else {
      console.log(`✗ FAIL - Expected 400, got: ${result.status}`);
      testsFailed++;
    }
  } catch (err) {
    console.log(`✗ FAIL - Error: ${err.message}`);
    testsFailed++;
  }

  // TEST 9: GET non-existent task (404)
  console.log('\nTEST 9: GET /api/tasks/99999 - Non-existent task');
  try {
    const result = await request({
      hostname: BASE_HOST,
    port: BASE_PORT,
      path: '/api/tasks/99999',
      method: 'GET'
    });

    if (result.status === 404 && !result.data.success) {
      console.log(`✓ PASS - 404 error: ${result.data.error}`);
      testsPassed++;
    } else {
      console.log(`✗ FAIL - Expected 404, got: ${result.status}`);
      testsFailed++;
    }
  } catch (err) {
    console.log(`✗ FAIL - Error: ${err.message}`);
    testsFailed++;
  }

  // Summary
  console.log('\n╔═══════════════════════════════════════════════════════╗');
  console.log('║                    TEST SUMMARY                         ║');
  console.log('╚═══════════════════════════════════════════════════════╝');
  console.log(`  Total Tests: ${testsPassed + testsFailed}`);
  console.log(`  Passed: ${testsPassed}`);
  console.log(`  Failed: ${testsFailed}`);
  console.log(`  Success Rate: ${((testsPassed / (testsPassed + testsFailed)) * 100).toFixed(1)}%`);
  console.log('');

  if (testsFailed === 0) {
    console.log('✓ ALL TESTS PASSED!');
  } else {
    console.log('✗ SOME TESTS FAILED');
  }
}

runTests().catch(err => {
  console.error('Test suite error:', err);
  process.exit(1);
});
