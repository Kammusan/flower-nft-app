const hre = require("hardhat");

async function main() {
    const FlowerNFT = await hre.ethers.getContractFactory("FlowerNFTv2");
    const flowerNFT = await FlowerNFT.deploy();

    await flowerNFT.waitForDeployment();

    console.log("FlowerNFTv2 deployed to:", flowerNFT.target);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
