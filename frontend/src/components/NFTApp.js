import React, { useState, useEffect } from 'react';
import { useCurrentAccount, useSuiClient, useSignAndExecuteTransactionBlock } from '@mysten/dapp-kit';
import { TransactionBlock } from '@mysten/sui.js/transactions';
import WalletConnection from './WalletConnection';
import MintNFT from './MintNFT';
import NFTList from './NFTList';

// Replace with your actual package ID after deployment
const PACKAGE_ID = 'YOUR_PACKAGE_ID_HERE';
const MODULE_NAME = 'my_nft';

function NFTApp() {
  const account = useCurrentAccount();
  const client = useSuiClient();
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransactionBlock();

  const [ownedNFTs, setOwnedNFTs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch user's NFTs
  const fetchNFTs = async () => {
    if (!account) return;

    setLoading(true);
    try {
      const objects = await client.getOwnedObjects({
        owner: account.address,
        filter: {
          StructType: `${PACKAGE_ID}::${MODULE_NAME}::TestnetSoulboundNFT`,
        },
        options: {
          showContent: true,
          showDisplay: true,
        },
      });

      setOwnedNFTs(objects.data || []);
      setError('');
    } catch (err) {
      console.error('Error fetching NFTs:', err);
      setError('Failed to fetch NFTs');
    } finally {
      setLoading(false);
    }
  };

  // Mint new NFT
  const mintNFT = async (nftData) => {
    if (!account) return;

    setLoading(true);
    setError('');

    try {
      const txb = new TransactionBlock();

      // Convert strings to vector<u8> format
      const nameBytes = Array.from(new TextEncoder().encode(nftData.name));
      const descriptionBytes = Array.from(new TextEncoder().encode(nftData.description));
      const urlBytes = Array.from(new TextEncoder().encode(nftData.url));

      txb.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::mint_to_sender`,
        arguments: [
          txb.pure(nameBytes),
          txb.pure(descriptionBytes),
          txb.pure(urlBytes),
        ],
      });

      const result = await signAndExecute({ transactionBlock: txb });

      console.log('Mint successful:', result);

      // Refresh NFT list
      setTimeout(fetchNFTs, 1500);

      return result;
    } catch (err) {
      console.error('Error minting NFT:', err);
      setError(`Failed to mint NFT: ${err.message || String(err)}`);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (account?.address) {
      fetchNFTs();
    } else {
      setOwnedNFTs([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account?.address]);

  return (
    <div className="container">
      <div className="header">
        <h1>🎨 Sui Soulbound NFT</h1>
        <p>Mint and view your soulbound NFTs on Sui testnet</p>
      </div>

      <WalletConnection />

      {account && (
        <>
          <MintNFT
            onMint={mintNFT}
            loading={loading}
            error={error}
          />

          <div className="nft-section">
            <h2>Your NFTs ({ownedNFTs.length})</h2>

            {loading && !ownedNFTs.length && (
              <div className="loading">
                <div className="spinner"></div>
              </div>
            )}

            <NFTList nfts={ownedNFTs} onRefresh={fetchNFTs} />
          </div>
        </>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}

export default NFTApp;
