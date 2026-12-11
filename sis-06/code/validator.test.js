const assert = require("node:assert/strict");
const { validateAppointment } = require("./validator.js");

const tests = [
  ["T1 Normal", "10:00", "30", "ACCEPTED"],
  ["T2 Opening boundary", "09:00", "15", "ACCEPTED"],
  ["T3 Closing boundary", "15:00", "120", "ACCEPTED"],
  ["T4 Exceeds closing", "16:46", "15", "REJECTED"],
  ["T5 Before opening", "08:59", "30", "REJECTED"],
  ["T6 Invalid duration", "10:00", "0", "INVALID"],
  ["T7 Malformed time", "abc", "30", "ERROR"],
  ["T8 Repeated input", "10:00", "30", "ACCEPTED"]
];

let passed = 0;

for (const [name, start, duration, expected] of tests) {
  const result = validateAppointment(start, duration);
  assert.equal(result.status, expected, name);
  console.log(`PASS ${name}: ${result.status}`);
  passed++;
}

const first = validateAppointment("10:00", "30");
const second = validateAppointment("10:00", "30");
assert.deepEqual(first, second);
console.log("PASS T8 repeat consistency");

console.log(`\n${passed}/8 test cases passed.`);


assert.equal(validateAppointment("10:00", "0x10").status, "INVALID");
console.log("PASS strict decimal duration validation");
assert.equal(validateAppointment("10:00", "15.5").status, "INVALID");
console.log("PASS fractional duration rejected");

assert.equal(validateAppointment("10:00", "121").status, "INVALID");
console.log("PASS duration above maximum rejected");
