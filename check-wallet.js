require("dotenv").config();
const { Wallet } = require("ethers");

try {
  const pk = process.env.PRIVATE_KEY;
  if (!pk) {
    console.error("Error: PRIVATE_KEY not found in your .env file.");
    console.error("Make sure your .env file is in the root directory and contains PRIVATE_KEY=0x...");
  } else {
    const wallet = new Wallet(pk);
    console.log("Address derived from your PRIVATE_KEY:", wallet.address);
    console.log("\n✅ THIS is the address that needs gas on chain 252501.");
  }
} catch (e) {
  console.error("\nError: Could not read your private key.");
  console.error("Please make sure it starts with '0x' and is a valid key.");
}