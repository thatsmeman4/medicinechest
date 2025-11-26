# ConfidentialPharmacy

Prescription system with encrypted medication data. Orders processed without accessing full medical history.

## Description

ConfidentialPharmacy enables prescription processing where medication data and dosages remain encrypted.

## Features

- Encrypted prescription receipt from doctors
- Private pharmacy order processing
- Confidential medication storage
- Encrypted drug interaction checking
- Private medication reminders
- Public decryption for dispensing

## Quick Start

```bash
npm install && npm run compile && npm run deploy
```

## Structure

```
ConfidentialPharmacy/
├── pharmacy/
│   ├── PharmacyCore.sol
│   ├── PrescriptionProcessor.sol
│   └── DrugInteraction.sol
├── deploy/
├── test/
└── client/
```

## Contracts

- **PharmacyCore** - Main pharmacy contract
- **PrescriptionProcessor** - Encrypted prescription processing
- **DrugInteraction** - Interaction checking

## Technology

- Zama FHEVM v0.9
- Hardhat
- React

MIT License


