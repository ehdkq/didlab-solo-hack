const hre = require("hardhat");
async function main() {
  const p = hre.ethers.provider;
  const [s] = await hre.ethers.getSigners().catch(()=>[]);
  console.log("Network:", await p.getNetwork());   // expect chainId 252501
  console.log("Signer loaded?:", !!s);
  if (s) {
    const a = await s.getAddress();
    console.log("Signer address:", a);
    console.log("Native TT:", hre.ethers.formatEther(await p.getBalance(a)));
  }
  console.log("Fee data:", await p.getFeeData());
}
main().catch(e=>{ console.error(e); process.exit(1); });