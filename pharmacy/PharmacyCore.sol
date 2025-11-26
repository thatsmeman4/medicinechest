// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract PharmacyCore is ZamaEthereumConfig {
    struct Prescription {
        address patient;
        address doctor;
        bytes32 medicationHash;
        uint256 issuedAt;
        bool filled;
    }

    mapping(uint256 => Prescription) public prescriptions;
    uint256 public prescriptionCounter;

    event PrescriptionReceived(uint256 indexed prescriptionId, address indexed patient);
    event OrderProcessed(uint256 indexed prescriptionId);
    event MedicationDispensed(uint256 indexed prescriptionId);

    function receivePrescription(
        address patient,
        bytes32 encryptedMedication
    ) external returns (uint256 prescriptionId) {
        prescriptionId = prescriptionCounter++;
        prescriptions[prescriptionId] = Prescription({
            patient: patient,
            doctor: msg.sender,
            medicationHash: encryptedMedication,
            issuedAt: block.timestamp,
            filled: false
        });
        emit PrescriptionReceived(prescriptionId, patient);
    }

    function processOrder(uint256 prescriptionId) external {
        Prescription storage prescription = prescriptions[prescriptionId];
        require(!prescription.filled, "Already filled");
        emit OrderProcessed(prescriptionId);
    }

    function dispenseMedication(uint256 prescriptionId) external {
        Prescription storage prescription = prescriptions[prescriptionId];
        prescription.filled = true;
        emit MedicationDispensed(prescriptionId);
    }
}


