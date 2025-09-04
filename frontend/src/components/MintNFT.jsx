import React, { useState } from 'react';

function MintNFT({ onMint, loading, error }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: ''
  });
  const [mintSuccess, setMintSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.url) {
      return;
    }

    try {
      setMintSuccess('');
      await onMint(formData);
      setMintSuccess('NFT minted successfully! 🎉');
      setFormData({ name: '', description: '', url: '' });
    } catch (err) {
      // Error is handled by parent component
    }
  };

  return (
    <div className="mint-section">
      <h2>🎨 Mint New Soulbound NFT</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">NFT Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter NFT name"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter NFT description"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="url">Image URL</label>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            required
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="btn"
          disabled={loading || !formData.name || !formData.description || !formData.url}
        >
          {loading ? 'Minting...' : 'Mint NFT'}
        </button>
      </form>

      {mintSuccess && (
        <div className="success">
          <p>{mintSuccess}</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}

export default MintNFT;

