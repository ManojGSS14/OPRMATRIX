// Test file for evaluateDecisionTableBoolean with OR conditions

const { evaluateDecisionTableBoolean } = require('./app/utils/evaluateDecisionTable.ts');

let node = [
  {
    "type": "inputNode",
    "id": "5e0ff370-b21f-45b6-9147-91e8eb29a37c",
    "name": "request",
    "position": {
      "x": 30,
      "y": 70
    }
  },
  {
    "type": "outputNode",
    "id": "a5ad79ea-60a5-4285-9822-3225af11d675",
    "name": "response",
    "position": {
      "x": 840,
      "y": 50
    }
  },
  {
    "type": "decisionTableNode",
    "content": {
      "hitPolicy": "first",
      "inputs": [
        {
          "id": "1062d5d0-d643-4307-8b21-8c9271ca085c",
          "name": "name",
          "field": "name"
        },
        {
          "id": "f122cfc1-5a13-481a-bd50-11a96e827ef4",
          "field": "age",
          "name": "age"
        }
      ],
      "outputs": [
        {
          "id": "e7937928-0d81-49ed-bb94-0d97bf6cdb09",
          "name": "Output",
          "field": "output"
        }
      ],
      "rules": [
        {
          "_id": "1357a699-3200-418b-a37c-ef95e42a2d40",
          "1062d5d0-d643-4307-8b21-8c9271ca085c": "\"manager\"",
          "f122cfc1-5a13-481a-bd50-11a96e827ef4": "\"45,23423\"",
          "e7937928-0d81-49ed-bb94-0d97bf6cdb09": "true"
        }
      ]
    },
    "id": "bd3202f2-9ada-4440-a442-fdc7142c1510",
    "name": "decisionTable1",
    "position": {
      "x": 415,
      "y": 180
    }
  }
];

// Test cases
console.log('=== Test Case 1: age = "45" (should match) ===');
let data1 = { id: '23', name: 'manager', age: '45' };
let result1 = evaluateDecisionTableBoolean(node, data1);
console.log('Data:', data1);
console.log('Result:', result1);
console.log('Expected: true');
console.log();

console.log('=== Test Case 2: age = "23423" (should match) ===');
let data2 = { id: '23', name: 'manager', age: '23423' };
let result2 = evaluateDecisionTableBoolean(node, data2);
console.log('Data:', data2);
console.log('Result:', result2);
console.log('Expected: true');
console.log();

console.log('=== Test Case 3: age = "100" (should NOT match) ===');
let data3 = { id: '23', name: 'manager', age: '100' };
let result3 = evaluateDecisionTableBoolean(node, data3);
console.log('Data:', data3);
console.log('Result:', result3);
console.log('Expected: false');
console.log();

console.log('=== Test Case 4: name = "employee" (should NOT match) ===');
let data4 = { id: '23', name: 'employee', age: '45' };
let result4 = evaluateDecisionTableBoolean(node, data4);
console.log('Data:', data4);
console.log('Result:', result4);
console.log('Expected: false');
console.log();

console.log('=== Summary ===');
console.log('Test 1 (age=45):', result1 === true ? '✓ PASS' : '✗ FAIL');
console.log('Test 2 (age=23423):', result2 === true ? '✓ PASS' : '✗ FAIL');
console.log('Test 3 (age=100):', result3 === false ? '✓ PASS' : '✗ FAIL');
console.log('Test 4 (name=employee):', result4 === false ? '✓ PASS' : '✗ FAIL');
