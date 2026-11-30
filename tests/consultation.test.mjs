import { test } from "node:test";
import assert from "node:assert/strict";
import { validateConsultation } from "../src/utils/consultationValidation.mjs";
const base = {
  name: "Probni Korisnik",
  method: "phone",
  phone: "+381 60 000 0000",
  email: "",
  branch: "",
  budget: "",
  message: "",
};
const ids = ["beograd", "novi-sad", "nis"];
test("phone method accepts formatted phone and optional budget, rejects malformed inputs", () => {
  assert.deepEqual(validateConsultation(base, ids), {});
  for (const phone of ["", "abc1234567", "+12", "1234567890123456"])
    assert.ok(validateConsultation({ ...base, phone }, ids).phone);
  assert.ok(validateConsultation({ ...base, name: " " }, ids).name);
});
test("email method validates email independently of inactive phone", () => {
  assert.deepEqual(
    validateConsultation(
      { ...base, method: "email", phone: "", email: "test@example.com" },
      ids,
    ),
    {},
  );
  assert.ok(
    validateConsultation({ ...base, method: "email", email: "bad@" }, ids)
      .email,
  );
});
test("visit requires an actual branch and reachable contact, but no budget or time", () => {
  assert.ok(
    validateConsultation({ ...base, method: "visit", branch: "invented" }, ids)
      .branch,
  );
  assert.ok(
    validateConsultation(
      { ...base, method: "visit", branch: "nis", phone: "" },
      ids,
    ).phone,
  );
  assert.deepEqual(
    validateConsultation(
      {
        ...base,
        method: "visit",
        branch: "nis",
        phone: "",
        email: "test@example.com",
      },
      ids,
    ),
    {},
  );
});
