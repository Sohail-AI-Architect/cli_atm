# ATM command-line simulator

Explore withdrawals and fast cash using a temporary demo balance.

[![CI](https://github.com/Sohail-AI-Architect/cli_atm/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/cli_atm/actions/workflows/ci.yml) ![TypeScript](https://img.shields.io/badge/TypeScript-155e75?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-374151?style=flat-square) ![License](https://img.shields.io/badge/license-MIT-166534)

[Check runs](https://github.com/Sohail-AI-Architect/cli_atm/actions) · [Report an issue](https://github.com/Sohail-AI-Architect/cli_atm/issues)

## How it works

Inquirer collects text input. The account class validates decimal strings, converts amounts into safe integer cents and rejects invalid transactions before updating the balance.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Sohail-AI-Architect/cli_atm.git
cd cli_atm
npm ci
npm run build
node main.js
~~~

## Configuration

Use the blank [environment template](.env.example) for local settings. Keep credentials outside Git.

| Variable | Value |
| --- | --- |
| `DEMO_PIN` | |

Set DEMO_PIN in your shell to a disposable value. Never enter a real PIN. The simulator resets on exit.

## Verify changes

~~~sh
npm run lint
npm run build
npm test
~~~

## Attribution

The original package credits Syeda Shanzay as the author.
