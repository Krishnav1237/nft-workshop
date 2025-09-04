import React, { useState, useEffect } from 'react';
import { useCurrentAccount, useSuiClient, useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import WalletConnection from './WalletConnection.jsx';
import MintNFT from './MintNFT.jsx';
import NFTList from './NFTList.jsx';

// Your deployed package ID
const PACKAGE_ID = '0xecbc673ad335db0a1c0ff39769c25db153a3934683de3ee99b90b90f91955310';
const MODULE_NAME = 'my_nft';

function NFTApp() {
  const account = useCurrentAccount();
  const client = useSuiClient();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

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
      const tx = new Transaction();

      // Convert strings to vector<u8> format
      const nameBytes = Array.from(new TextEncoder().encode(nftData.name));
      const descriptionBytes = Array.from(new TextEncoder().encode(nftData.description));
      const urlBytes = Array.from(new TextEncoder().encode(nftData.url));

      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::mint_to_sender`,
        arguments: [
          tx.pure.vector('u8', nameBytes),
          tx.pure.vector('u8', descriptionBytes),
          tx.pure.vector('u8', urlBytes),
        ],
      });

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: (result) => {
            console.log('Mint successful:', result);
            setTimeout(fetchNFTs, 1500);
            setLoading(false);
          },
          onError: (err) => {
            console.error('Error minting NFT:', err);
            setError(`Failed to mint NFT: ${err.message || String(err)}`);
            setLoading(false);
          }
        }
      );

    } catch (err) {
      console.error('Error minting NFT:', err);
      setError(`Failed to mint NFT: ${err.message || String(err)}`);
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
