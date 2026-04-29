<h1 align="center">
  <br>
  MediChain / Medicyl Nexus
  <br>
</h1>

<h4 align="center">A next-generation, decentralized Electronic Health Record (EHR) management system powered by Ethereum, IPFS, and a futuristic Glassmorphism UI.</h4>

<p align="center">
  <a href="#key-features">Key Features</a> •
  <a href="#system-architecture">Architecture</a> •
  <a href="#prerequisites">Prerequisites</a> •
  <a href="#how-to-run">How To Run</a> •
  <a href="#tech-stack">Tech Stack</a>
</p>

---

## 🌟 Key Features

MediChain completely overhauls traditional medical record storage by prioritizing **Patient Data Ownership**, **Cryptographic Security**, and an **Exceptional User Experience**.

*   **🛡️ Cryptographic Security & Decentralization**
    *   **Patient-Owned Data:** Patients have cryptographic control over their health records. Doctors must be explicitly granted access via Smart Contracts to view files.
    *   **Immutable Storage (IPFS):** Medical records are uploaded to the InterPlanetary File System (via Pinata). Only the unique cryptographic hash (CID) is stored on the Ethereum blockchain, ensuring files can never be tampered with.
    *   **MetaMask Authentication:** True Web3 login. No traditional passwords to steal; authentication is handled entirely by signing transactions with your Ethereum wallet.
*   **🤖 AI-Assisted Healthcare Portal**
    *   Integrated **Rule-based AI Chatbot** designed to assist patients, answer triage questions, and guide them through the platform effortlessly.
*   **👑 Role-Based Access Control**
    *   **Patient Dashboard:** Upload records, view history, and manage doctor access permissions.
    *   **Doctor Dashboard:** View authorized patient files and append new diagnostic reports to a patient's medical history.
    *   **Admin / Hospital Dashboard:** A centralized Web2 interface for hospital administrators to verify and authorize doctors before they can interact with the blockchain.
*   **✨ Futuristic User Interface**
    *   A completely redesigned, state-of-the-art **Dark-Themed Glassmorphism** aesthetic. Smooth gradients, responsive layouts, and interactive micro-animations provide a premium Web3 experience.

---

## 🏗️ System Architecture

1.  **Frontend/Backend:** Built using Node.js, Express, and EJS templating.
2.  **Blockchain Layer:** Ethereum Smart Contracts written in Solidity and deployed to a local Ganache network using Truffle.
3.  **Storage Layer:** IPFS (InterPlanetary File System) via Pinata API.
4.  **Wallet:** MetaMask browser extension for signing transactions and paying gas fees.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
*   **[Node.js](https://nodejs.org/en/)** (v14 or higher)
*   **[Ganache](https://trufflesuite.com/ganache/)** (GUI or CLI for local blockchain)
*   **[Truffle](https://trufflesuite.com/truffle/)** (`npm install -g truffle`)
*   **[MetaMask](https://metamask.io/)** Browser Extension
*   **Pinata Account:** You will need an API Key and Secret from [Pinata](https://www.pinata.cloud/) to upload files to IPFS.

---

## 🚀 How To Run

Follow these steps to get the project running locally.

### Step 1: Start Local Blockchain
1. Open **Ganache** and start a new workspace.
2. Ensure your RPC Server is running on **`HTTP://127.0.0.1:8545`** (Network ID: 1337).

### Step 2: Deploy Smart Contracts
Open a terminal in the root folder of this project and run:
```bash
truffle migrate --reset
```
*This will compile your Solidity contracts and deploy them to your Ganache network.*

### Step 3: Configure Environment Variables
Navigate into the `medicyl` directory and create a `.env` file:
```bash
cd medicyl
```
Add your Pinata API keys to the `.env` file:
```env
PINATA_API_KEY=your_api_key_here
PINATA_SECRET_API_KEY=your_secret_api_key_here
```

### Step 4: Install Dependencies & Start Server
While still inside the `medicyl` directory, install the required NPM packages and start the app:
```bash
npm install
npm start
```
The server will start running! Open your browser and navigate to: **`http://localhost:8000`**

### Step 5: Connect MetaMask
1. Open your MetaMask extension.
2. Switch to your Localhost network (`http://127.0.0.1:8545`).
3. Import one of the private keys from your Ganache accounts to use as your testing wallet.

---

## 💻 Tech Stack

*   **Frontend:** HTML, Vanilla CSS (Glassmorphism), JavaScript, EJS
*   **Backend:** Node.js, Express.js
*   **Web3 Integration:** Web3.js / Ethers.js, MetaMask
*   **Smart Contracts:** Solidity, Truffle, Ganache
*   **Decentralized Storage:** IPFS, Pinata API

---

> **Note for Academics:** This project was developed as part of a Course Project for "Cyber Security and Blockchain". It specifically addresses the CIA Triad (Confidentiality, Integrity, Availability) by eliminating central points of failure and enforcing cryptographic access controls over sensitive patient data.
