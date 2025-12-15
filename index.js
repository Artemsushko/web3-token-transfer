import { ethers } from 'ethers';
import 'dotenv/config';

const ERC20_ABI = [
  'function transfer(address to, uint256 amount) returns (bool)',
];

async function sendToken({ privateKey, recipient, amount, tokenAddress }) {
  try {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const wallet = new ethers.Wallet(privateKey, provider);

    const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, wallet);

    const decimals = 6;

    const tx = await tokenContract.transfer(
      recipient,
      ethers.parseUnits(amount, decimals),
    );

    console.log('Transaction sent');
    console.log('TX Hash:', tx.hash);

    await tx.wait();
    console.log('Transaction confirmed');
  } catch (error) {
    console.error('Transaction failed:');
    console.error(error.message);
  }
}

sendToken({
  privateKey: process.env.PRIVATE_KEY,
  recipient: process.env.RECIPIENT_ADDRESS,
  amount: '0.01',
  tokenAddress: process.env.TOKEN_ADDRESS,
});
