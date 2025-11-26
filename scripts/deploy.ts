import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy PharmacyCore
  console.log("\nDeploying PharmacyCore...");
  const PharmacyCore = await ethers.getContractFactory("PharmacyCore");
  const pharmacyCore = await PharmacyCore.deploy();
  await pharmacyCore.waitForDeployment();
  const pharmacyCoreAddress = await pharmacyCore.getAddress();
  console.log("PharmacyCore deployed to:", pharmacyCoreAddress);

  // Deploy PrescriptionManager
  console.log("\nDeploying PrescriptionManager...");
  const PrescriptionManager = await ethers.getContractFactory("PrescriptionManager");
  const prescriptionManager = await PrescriptionManager.deploy();
  await prescriptionManager.waitForDeployment();
  const prescriptionManagerAddress = await prescriptionManager.getAddress();
  console.log("PrescriptionManager deployed to:", prescriptionManagerAddress);

  // Deploy InventorySystem
  console.log("\nDeploying InventorySystem...");
  const InventorySystem = await ethers.getContractFactory("InventorySystem");
  const inventorySystem = await InventorySystem.deploy();
  await inventorySystem.waitForDeployment();
  const inventorySystemAddress = await inventorySystem.getAddress();
  console.log("InventorySystem deployed to:", inventorySystemAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("PHARMACY_CORE:", pharmacyCoreAddress);
  console.log("PRESCRIPTION_MANAGER:", prescriptionManagerAddress);
  console.log("INVENTORY_SYSTEM:", inventorySystemAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`PHARMACY_CORE_ADDRESS=${pharmacyCoreAddress}`);
  console.log(`PRESCRIPTION_MANAGER_ADDRESS=${prescriptionManagerAddress}`);
  console.log(`INVENTORY_SYSTEM_ADDRESS=${inventorySystemAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });