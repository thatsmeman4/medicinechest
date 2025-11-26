# WEBSITE_SPEC.md - MedicineChest (Confidential Pharmacy Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

MedicineChest is a pharmacy management platform with encrypted prescriptions and inventory. Prescription data remains private while allowing secure pharmacy operations.

## Website Structure

### Home Page (/)

**Header:**
- Logo "MedicineChest" (click → home)
- Navigation:
  - "Prescriptions" (click → /prescriptions)
  - "Create Prescription" (click → /create-prescription) - Doctor only
  - "Inventory" (click → /inventory) - Pharmacy only
  - "My Prescriptions" (click → /my-prescriptions) - Patient only
- Role selector: "Patient" / "Doctor" / "Pharmacy"
- "Connect Wallet" button

**Hero:**
- Title: "Private Pharmacy Platform"
- Subtitle: "Manage prescriptions with encrypted data"
- Button "View Prescriptions" (click → /prescriptions)

**Features:**
- "Encrypted Prescriptions" - prescription data stays private
- "Private Inventory" - inventory levels encrypted
- "Secure Filling" - prescriptions filled securely
- "Patient Privacy" - patient data protected

### Page "Prescriptions" (/prescriptions)

**Prescription List:**
- Cards for each prescription:
  - Prescription ID
  - Patient (encrypted, shown as "***")
  - Medication (encrypted, shown as "***")
  - Doctor (encrypted)
  - Status (Pending, Filled, Expired)
  - Date
  - Button "View Details"
  - Button "Fill Prescription" (Pharmacy only)

**Filters:**
- By Status
- By Date
- By Patient (encrypted search)
- Search bar

### Page "Create Prescription" (/create-prescription) - Doctor Only

**Form:**
- Field "Patient Wallet Address" (address input)
- Field "Medication Name" (text, will be encrypted)
- Field "Dosage" (text, will be encrypted)
- Field "Quantity" (number, will be encrypted)
- Field "Instructions" (textarea, will be encrypted)
- Field "Expiration Date" (date picker)
- Button "Encrypt & Submit Prescription"
  - On click: encrypts prescription and submits
  - Shows "Prescription created successfully"
  - Redirects to /prescriptions

### Page "My Prescriptions" (/my-prescriptions) - Patient Only

**Prescription List:**
- Table of your prescriptions:
  - Columns: Prescription ID, Medication (encrypted), Doctor (encrypted), Date, Status, Actions
  - Button "Decrypt Prescription"
  - Button "View Details"
- Button "Decrypt All" - decrypt all prescriptions

**Prescription Details:**
- Medication (encrypted, button "Decrypt")
- Dosage (encrypted, button "Decrypt")
- Instructions (encrypted, button "Decrypt")
- Doctor (encrypted)
- Expiration date
- Status

### Page "Inventory" (/inventory) - Pharmacy Only

**Inventory List:**
- Table of medications:
  - Columns: Medication Name, Stock Level (encrypted, shown as "***"), Price (encrypted), Actions
  - Button "Update Stock"
  - Button "Decrypt Stock" - decrypt inventory levels
- Button "Add Medication"
- Button "View Low Stock" (encrypted threshold)

**Fill Prescription:**
- Select prescription
- Check medication availability (encrypted)
- Update inventory (encrypted)
- Button "Fill Prescription"
  - On click: processes fill and updates inventory
  - Shows "Prescription filled successfully"

## Common UI Elements

### Modals

**Modal "Prescription Details":**
- Full prescription information
- Encrypted fields shown as "***"
- Button "Decrypt Prescription"
- Button "Fill Prescription" (Pharmacy)
- Button "Close"

**Modal "Decrypt Prescription":**
- Warning: "Decrypting will reveal prescription details. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

**Modal "Fill Prescription":**
- Prescription info
- Medication availability check
- Button "Confirm Fill"
- Button "Cancel"

### Notifications

- "Prescription created successfully" (green)
- "Prescription filled successfully" (green)
- "Prescription decrypted" (info)
- "Low stock alert" (warning)

### Loading

- "Encrypting prescription..."
- "Submitting prescription..."
- "Filling prescription..."
- "Decrypting prescription..."

## Navigation

- `/` - Home
- `/prescriptions` - Browse prescriptions
- `/create-prescription` - Create prescription (Doctor)
- `/my-prescriptions` - My prescriptions (Patient)
- `/inventory` - Inventory (Pharmacy)
- `/prescription/[id]` - Prescription details

## Design

- Medical/pharmacy theme
- Clean, professional design
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for prescription encryption
- Display encrypted data as "***"
- Role-based access (Patient/Doctor/Pharmacy)
- Inventory management
- Decryption on authorized request

