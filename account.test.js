import test from "node:test";
import assert from "node:assert/strict";
import { BankAccount, verifyPin } from "./account.js";

test("rejects invalid withdrawals without changing the balance", () => {
  const account = new BankAccount(1, 100);
  for (const value of ["0", "-1", "1.01", "NaN", "1.234", "Infinity", "99999999999999"]) {
    assert.throws(() => account.withdraw(value));
  }
  assert.equal(account.balanceCents, 100);
  account.withdraw("0.01");
  assert.equal(account.display(), "$0.99");
});
test("requires a configured simulation PIN", () => {
  assert.equal(verifyPin("", undefined), false);
  assert.equal(verifyPin("sample", "sample"), true);
});
