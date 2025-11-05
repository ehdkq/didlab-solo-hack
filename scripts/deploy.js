const hre = require("hardhat");
async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const Badge = await hre.ethers.getContractFactory("DidLabBadge");

  const fee = await hre.ethers.provider.getFeeData();
  // Fallback to legacy gasPrice if the RPC doesn't return EIP-1559 fields
  const overrides = (fee.maxFeePerGas && fee.maxPriorityFeePerGas)
    ? { maxFeePerGas: fee.maxFeePerGas, maxPriorityFeePerGas: fee.maxPriorityFeePerGas, gasLimit: 1_500_000 }
    : { gasPrice: hre.ethers.parseUnits("2", "gwei"), gasLimit: 1_500_000 };

  const c = await Badge.deploy(deployer.address, overrides);
  console.log("Deploy tx:", c.deploymentTransaction().hash);   // check this in the explorer
  await c.waitForDeployment();
  console.log("DidLabBadge:", await c.getAddress());
}
main().catch(e=>{ console.error(e); process.exit(1); });