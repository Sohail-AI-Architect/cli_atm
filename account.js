export function cents(input) {
    const raw = input.trim();
    if (!/^\d{1,14}(\.\d{1,2})?$/.test(raw))
        throw new Error("Use dollars with up to two decimals");
    const [whole, fraction = ""] = raw.split(".");
    const value = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
    if (!Number.isSafeInteger(value) || value <= 0)
        throw new Error("Enter a positive amount");
    return value;
}
export class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        if (!Number.isSafeInteger(balance) || balance < 0)
            throw new Error("Invalid opening cents");
    }
    get balanceCents() { return this.balance; }
    withdraw(input) {
        const amount = cents(input);
        if (amount > this.balance)
            throw new Error("Insufficient balance");
        this.balance -= amount;
    }
    display() {
        return "$" + Math.floor(this.balance / 100) + "." + String(this.balance % 100).padStart(2, "0");
    }
}
export function verifyPin(input, expected) {
    return Boolean(expected) && input === expected;
}
