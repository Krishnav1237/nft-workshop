import React from 'react';
import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit';

function WalletConnection() {
  const account = useCurrentAccount();

  return (
    <div className="wallet-section">
      <h2>💼 Wallet Connection</h2>

      {!account ? (
        <div>
          <p>Connect your wallet to mint and view NFTs:</p>
          <ConnectButton connectText="Connect Wallet" />
        </div>
      ) : (
        <div>
          <p>✅ Connected</p>
          <p>
            <strong>Address:</strong>
            <code style={{ marginLeft: '10px', fontSize: '12px' }}>
              {account.address}
            </code>
          </p>
          <ConnectButton connectedText="Disconnect" />
        </div>
      )}
    </div>
  );
}

export default WalletConnection;

