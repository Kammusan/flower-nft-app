import React, { useEffect, useState } from "react";
import FlowerNFTAbi from "../abis/FlowerNFTv2.json";
import { ethers } from "ethers";

const MyNFTs = () => {
    const [nfts, setNfts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNFTs = async () => {
            try {
                if (!window.ethereum) return;

                const provider = new ethers.BrowserProvider(window.ethereum);
                await provider.send("eth_requestAccounts", []);
                const signer = await provider.getSigner();
                const contract = new ethers.Contract(
                    import.meta.env.VITE_CONTRACT_ADDRESS,
                    FlowerNFTAbi.abi,
                    signer
                );

                const tokenCounter = await contract.tokenCounter();
                const nftsArray = [];

                for (let i = 0n; i < tokenCounter; i++) {
                    const tokenURI = await contract.tokenURI(i);
                    nftsArray.push({ id: i.toString(), uri: tokenURI });
                }

                setNfts(nftsArray);
            } catch (err) {
                console.error("Error fetching NFTs:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchNFTs();
    }, []);

    return (
        <div className="w-full">
            <h2 className="text-3xl font-bold mb-6 text-center">My NFTs 🌸</h2>

            {loading && <p className="text-center text-gray-500">Loading...</p>}
            {!loading && nfts.length === 0 && (
                <p className="text-center text-gray-500">You have no NFTs yet.</p>
            )}

            <div className="flex flex-wrap justify-center gap-4">
                {nfts.map((nft) => (
                    <div
                        key={nft.id}
                        className="border rounded-lg shadow-lg hover:scale-105 transition-transform duration-200 flex flex-col items-center"
                        style={{ width: "5cm", minWidth: "5cm" }}
                    >
                        <div style={{ width: "5cm", height: "5cm", overflow: "hidden" }}>
                            <img
                                src={nft.uri}
                                alt={`NFT #${nft.id}`}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </div>
                        <div className="p-2 bg-white text-center w-full">
                            <p className="font-semibold text-sm">NFT #{nft.id}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>


    );
};

export default MyNFTs;
