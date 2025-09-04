import React from 'react';

function NFTList({ nfts, onRefresh }) {
  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMDAgODBDMTA1LjUyMyA4MCAxMTAgODQuNDc3IDExMCA5MFYxMTBDMTEwIDExNS41MjMgMTA1LjUyMyAxMjAgMTAwIDEyMEM5NC40NzcgMTIwIDkwIDExNS41MjMgOTAgMTEwVjkwQzkwIDg0LjQ3NyA5NC40NzcgODAgMTAwIDgwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNNzAgMTMwSDE3MFYxNDBDMTcwIDE0NS41MjMgMTY1LjUyMyAxNTAgMTYwIDE1MEg4MEM3NC40NzcgMTUwIDcwIDE0NS41MjMgNzAgMTQwVjEzMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
  };

  if (nfts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>No NFTs found in your wallet.</p>
        <button className="btn" onClick={onRefresh}>
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <span></span>
        <button className="btn" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      <div className="nft-grid">
        {nfts.map((nftObject) => {
          const nft = nftObject.data?.content?.fields;
          const display = nftObject.data?.display?.data;

          if (!nft) return null;

          return (
            <div key={nftObject.data.objectId} className="nft-card">
              <img
                src={nft.url || display?.image_url || ''}
                alt={nft.name || display?.name || 'NFT'}
                className="nft-image"
                onError={handleImageError}
              />

              <h3>{nft.name || display?.name || 'Unnamed NFT'}</h3>

              <p>{nft.description || display?.description || 'No description'}</p>

              <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
                <p><strong>Creator:</strong> {formatAddress(nft.creator)}</p>
                <p><strong>Object ID:</strong> {formatAddress(nftObject.data.objectId)}</p>
                <p style={{ color: '#10b981', fontWeight: '600' }}>
                  🔒 Soulbound (Non-transferable)
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NFTList;
