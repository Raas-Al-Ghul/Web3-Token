const { createMint, getOrCreateAssociatedTokenAccount, mintTo } = require('@solana/spl-token');
const { Keypair, Connection, clusterApiUrl,  TOKEN_PROGRAM_ID, PublicKey } = require('@solana/web3.js');

const payer = Keypair.fromSecretKey(Uint8Array.from([11,253,245,162,124,254,80,255,243,12,33,246,194,230,196,165,180,24,224,239,247,245,79,130,99,213,1,208,101,155,250,223,232,113,129,203,207,245,228,241,237,54,151,243,87,24,135,40,52,178,124,72,20,231,133,167,217,48,36,190,14,41,143,231]));

const mintAuthority = payer;

const connection = new Connection(clusterApiUrl('devnet'), { commitment: 'confirmed' });

async function createMintforToken(payer , mintAuthority) {
    const mint = await createMint(connection, payer, mintAuthority, null, 6, TOKEN_PROGRAM_ID);
    console.log('Mint created at: ' , mint.toBase58());
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return mint;
}

// -------------------------------------------------------------------------------------------------------------------------

async function mintNewTokens(mint , to , amount) {
    const tokenAccount = await getOrCreateAssociatedTokenAccount(connection, payer, mint, new PublicKey(to));
    console.log('Token account created at ', tokenAccount.address.toBase58());
    await mintTo(connection, payer, mint, tokenAccount.address, payer, amount);
    console.log('Minted ', amount, ' tokens to ', tokenAccount.address.toBase58());
}

// -------------------------------------------------------------------------------------------------------------------------

async function main() {
    const mint = await createMintforToken(payer , mintAuthority.publicKey);
    await mintNewTokens(mint, mintAuthority.publicKey, 100);
}

main();