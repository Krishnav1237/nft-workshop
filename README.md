# Sui NFT Project

A complete NFT (Non-Fungible Token) project built on the Sui blockchain, featuring a Move smart contract for soulbound NFTs and a React frontend for interaction.

## 🚀 Project Overview

This project demonstrates how to create and interact with NFTs on the Sui blockchain. It includes:

- **Smart Contract**: A Move module that creates soulbound NFTs (non-transferable)
- **Frontend**: A React application for minting and viewing NFTs
- **Tests**: Comprehensive unit tests for the smart contract

## 📋 Features

- **Mint Soulbound NFTs**: Create unique NFTs that cannot be transferred
- **Wallet Integration**: Connect with Sui-compatible wallets
- **View NFT Collection**: Display owned NFTs with metadata
- **Event Emission**: Track NFT creation through blockchain events

## 🛠️ Tech Stack

### Smart Contract
- **Move Language**: Sui's programming language for smart contracts
- **Sui Framework**: Core blockchain functionality

### Frontend
- **React 18**: Modern React with hooks
- **Vite**: Fast development build tool
- **@mysten/dapp-kit**: Sui wallet integration
- **@mysten/sui.js**: Sui JavaScript SDK
- **@tanstack/react-query**: Data fetching and state management

## 📁 Project Structure

```
sui-nft/
├── my_nft/                     # Move smart contract
│   └── my_nft/
│       ├── sources/
│       │   └── my_nft.move     # Main NFT contract
│       ├── tests/
│       │   └── my_nft_tests.move
│       └── Move.toml           # Package configuration
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── App.jsx            # Main app component
│   │   └── index.jsx          # App entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🏗️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Sui CLI](https://docs.sui.io/build/install) installed and configured
- A Sui wallet (like Sui Wallet browser extension)

### Smart Contract Setup

1. **Navigate to the contract directory:**
   ```bash
   cd my_nft/my_nft
   ```

2. **Build the contract:**
   ```bash
   sui move build
   ```

3. **Run tests:**
   ```bash
   sui move test
   ```

4. **Deploy to testnet:**
   ```bash
   sui client publish --gas-budget 100000000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5174` (or the port shown in terminal)

## 🎯 Usage

### Minting NFTs

1. **Connect Wallet**: Click "Connect Wallet" and select your Sui wallet
2. **Fill NFT Details**: Enter name, description, and image URL
3. **Mint NFT**: Click "Mint NFT" and approve the transaction
4. **View NFT**: Your newly minted NFT will appear in the collection

### Smart Contract Functions

The `TestnetSoulboundNFT` contract provides:

- `mint_to_sender()`: Creates a new soulbound NFT
- `name()`: Returns the NFT name
- `description()`: Returns the NFT description  
- `url()`: Returns the NFT image URL
- `creator()`: Returns the creator's address

## 🧪 Testing

Run the smart contract tests:

```bash
cd my_nft/my_nft
sui move test
```

## 🚀 Deployment

### Smart Contract Deployment

The contract is already deployed on Sui testnet:
- **Package ID**: `0xecbc673ad335db0a1c0ff39769c25db153a3934683de3ee99b90b90f91955310`
- **Network**: Sui Testnet
- **Module**: `my_nft::my_nft`

### Frontend Deployment

Build the frontend for production:

```bash
cd frontend
npm run build
```

Deploy the `dist` folder to your preferred hosting service (Vercel, Netlify, etc.).

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory if you need to customize:

```env
VITE_NETWORK=testnet
VITE_PACKAGE_ID=0xecbc673ad335db0a1c0ff39769c25db153a3934683de3ee99b90b90f91955310
```

## 📝 Smart Contract Details

### NFT Structure

```move
public struct TestnetSoulboundNFT has key {
    id: UID,
    name: string::String,
    description: string::String,
    url: Url,
    creator: address,
}
```

### Key Features

- **Soulbound**: NFTs cannot be transferred (no `store` ability)
- **Event Emission**: Emits `NFTMinted` events for tracking
- **Metadata**: Stores name, description, and image URL
- **Creator Tracking**: Records the original minter

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Resources

- [Sui Documentation](https://docs.sui.io/)
- [Move Language Guide](https://move-language.github.io/move/)
- [Sui dApp Kit](https://sdk.mystenlabs.com/dapp-kit)
- [React Documentation](https://reactjs.org/)

## 📞 Support

For questions and support:
- Open an issue on GitHub
- Check [Sui Discord](https://discord.gg/sui) for community help
- Review [Sui Developer Hub](https://docs.sui.io/)

---

**Happy Building on Sui! 🌊**
