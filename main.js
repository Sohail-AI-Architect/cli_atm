#!/usr/bin/env node
import inquirer from "inquirer";
import { BankAccount, verifyPin } from "./account.js";
console.log("ATM simulation. Use a disposable PIN.");
const { pin } = await inquirer.prompt([{ name: "pin", type: "password", message: "Simulation PIN" }]);
if (!verifyPin(pin, process.env.DEMO_PIN)) {
    console.log("Incorrect or unconfigured simulation PIN");
}
else {
    const account = new BankAccount(1, 1000000);
    const { action } = await inquirer.prompt([{
            name: "action", type: "list", message: "Action", choices: ["Withdraw", "Fast cash", "Balance"]
        }]);
    if (action !== "Balance") {
        const { amount } = await inquirer.prompt([action === "Withdraw"
                ? { name: "amount", type: "input", message: "Amount" }
                : { name: "amount", type: "list", message: "Amount", choices: ["1000", "2000", "5000", "10000"] }
        ]);
        try {
            account.withdraw(amount);
        }
        catch (error) {
            console.log(error instanceof Error ? error.message : "Invalid amount");
        }
    }
    console.log("Balance", account.display());
}
