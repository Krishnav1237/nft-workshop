#[test_only]
module my_nft::testnet_soulbound_nft_tests;

use std::string;
use sui::test_scenario;
use my_nft::testnet_soulbound_nft::{Self, TestnetSoulboundNFT};

const ADMIN: address = @0xAD;
const USER1: address = @0x1;

#[test]
fun test_mint_nft_success() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"Test Soulbound NFT";
        let description = b"A test NFT for unit testing";
        let url = b"https://example.com/test-nft.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: verify NFT
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);

        assert!(testnet_soulbound_nft::name(&nft) == &string::utf8(b"Test Soulbound NFT"), 0);
        assert!(testnet_soulbound_nft::description(&nft) == &string::utf8(b"A test NFT for unit testing"), 1);

        test_scenario::return_to_sender(&scenario, nft);
    };

    test_scenario::end(scenario);
}

#[test]
fun test_nft_minted_event() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"Event Test NFT";
        let description = b"Testing event emission";
        let url = b"https://example.com/event-test.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: verify event
    let effects = test_scenario::next_tx(&mut scenario, ADMIN);

    // Verify event was emitted
    let events = test_scenario::num_user_events(&effects);
    assert!(events == 1, 2);

    test_scenario::end(scenario);
}

#[test]
fun test_update_description() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"Update Test NFT";
        let description = b"Original description";
        let url = b"https://example.com/update-test.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: update description
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let mut nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);
        let new_description = b"Updated description";
        let ctx = test_scenario::ctx(&mut scenario);

        testnet_soulbound_nft::update_description(&mut nft, new_description, ctx);

        assert!(testnet_soulbound_nft::description(&nft) == &string::utf8(new_description), 3);

        test_scenario::return_to_sender(&scenario, nft);
    };

    test_scenario::end(scenario);
}

#[test]
fun test_transfer_nft() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"Transfer Test NFT";
        let description = b"Testing transfer functionality";
        let url = b"https://example.com/transfer-test.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: transfer NFT to USER1
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);
        let ctx = test_scenario::ctx(&mut scenario);

        testnet_soulbound_nft::transfer(nft, USER1, ctx);
    };

    // Third transaction: verify transfer
    test_scenario::next_tx(&mut scenario, USER1);
    {
        let transferred_nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);

        assert!(testnet_soulbound_nft::name(&transferred_nft) == &string::utf8(b"Transfer Test NFT"), 4);

        test_scenario::return_to_sender(&scenario, transferred_nft);
    };

    test_scenario::end(scenario);
}

#[test]
fun test_burn_nft() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"Burn Test NFT";
        let description = b"Testing burn functionality";
        let url = b"https://example.com/burn-test.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: burn NFT
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);
        let ctx = test_scenario::ctx(&mut scenario);

        testnet_soulbound_nft::burn(nft, ctx);
    };

    // Third transaction: verify NFT no longer exists
    test_scenario::next_tx(&mut scenario, ADMIN);

    assert!(!test_scenario::has_most_recent_for_sender<TestnetSoulboundNFT>(&scenario), 5);

    test_scenario::end(scenario);
}

#[test]
fun test_multiple_nfts() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint first NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        testnet_soulbound_nft::mint_to_sender(b"NFT 1", b"First NFT", b"https://example.com/1.png", ctx);
    };

    let effects1 = test_scenario::next_tx(&mut scenario, ADMIN);

    // Second transaction: mint second NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        testnet_soulbound_nft::mint_to_sender(b"NFT 2", b"Second NFT", b"https://example.com/2.png", ctx);
    };

    let effects2 = test_scenario::next_tx(&mut scenario, ADMIN);

    // Should have 1 event each
    assert!(test_scenario::num_user_events(&effects1) == 1, 6);
    assert!(test_scenario::num_user_events(&effects2) == 1, 7);

    test_scenario::end(scenario);
}

#[test]
fun test_view_functions() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"View Test NFT";
        let description = b"Testing view functions";
        let url_bytes = b"https://example.com/view-test.png";

        testnet_soulbound_nft::mint_to_sender(name, description, url_bytes, ctx);
    };

    // Second transaction: test view functions
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);

        let nft_name = testnet_soulbound_nft::name(&nft);
        let nft_description = testnet_soulbound_nft::description(&nft);
        let _nft_url = testnet_soulbound_nft::url(&nft);

        assert!(nft_name == &string::utf8(b"View Test NFT"), 8);
        assert!(nft_description == &string::utf8(b"Testing view functions"), 9);

        test_scenario::return_to_sender(&scenario, nft);
    };

    test_scenario::end(scenario);
}

#[test]
fun test_empty_strings() {
    let mut scenario = test_scenario::begin(ADMIN);

    // First transaction: mint NFT with empty strings
    {
        let ctx = test_scenario::ctx(&mut scenario);
        let name = b"";
        let description = b"";
        let url = b"";

        testnet_soulbound_nft::mint_to_sender(name, description, url, ctx);
    };

    // Second transaction: verify empty strings
    test_scenario::next_tx(&mut scenario, ADMIN);
    {
        let nft = test_scenario::take_from_sender<TestnetSoulboundNFT>(&scenario);

        assert!(testnet_soulbound_nft::name(&nft) == &string::utf8(b""), 10);
        assert!(testnet_soulbound_nft::description(&nft) == &string::utf8(b""), 11);

        test_scenario::return_to_sender(&scenario, nft);
    };

    test_scenario::end(scenario);
}