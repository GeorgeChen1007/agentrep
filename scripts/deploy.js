const hre = require("hardhat");

async function main() {
  console.log("Deploying AgentRep contract...");
  
  const AgentRep = await hre.ethers.getContractFactory("AgentRep");
  const agentRep = await AgentRep.deploy();
  
  await agentRep.waitForDeployment();
  const address = await agentRep.getAddress();
  console.log(`AgentRep deployed to: ${address}`);
  
  // Verify on Basescan (if on testnet/mainnet)
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    try {
      await hre.run("verify:verify", {
        address: agentRep.address,
        constructorArguments: []
      });
      console.log("Contract verified on Basescan");
    } catch (error) {
      console.log("Verification skipped:", error.message);
    }
  }
  
  return agentRep.address;
}

main()
  .then((address) => {
    console.log(`\n📝 Update your frontend config:\nCONTRACT_ADDRESS=${address}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
