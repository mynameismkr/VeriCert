const {ethers,network}=require('hardhat');
const fs=require('fs'); const path=require('path');
async function main(){const c=await ethers.deployContract('CertificateRegistry'); await c.waitForDeployment(); const receipt=await c.deploymentTransaction().wait(); const address=await c.getAddress(); const chainId=Number((await ethers.provider.getNetwork()).chainId); const artifact=await require('hardhat').artifacts.readArtifact('CertificateRegistry'); fs.writeFileSync(path.join(__dirname,'../frontend/app/deployment.json'),JSON.stringify({address,chainId,block:receipt.blockNumber,abi:artifact.abi},null,2)); console.log({address,chainId,block:receipt.blockNumber,network:network.name});}
main().catch(e=>{console.error(e);process.exitCode=1;});
