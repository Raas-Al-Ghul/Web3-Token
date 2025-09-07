const {Connection, LAMPORTS_PER_SOL, clusterApiUrl, PublicKey} = require('@solana/web3.js');

const connection = new Connection(clusterApiUrl('devnet'));

async function airdrop (publicKey , amount) {
    const airdropSignature = await connection.requestAirdrop(new PublicKey(publicKey) , amount);
    await connection.confirmTransaction({signature: airdropSignature});
    return airdropSignature;
}

airdrop('GeMyP1nsw6PYZuTbmWyh52tsxFzfiQJY14YyyDRUutgN' , 2000000000).then(signature=> {console.log('Airdrop signature : ', signature)});