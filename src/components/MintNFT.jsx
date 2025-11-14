import React, { useState } from "react";
import { ethers } from "ethers";
import FlowerNFTAbi from "../abis/FlowerNFTv2.json";

const MintNFT = () => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const uploadToServer = async (file) => {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("http://localhost:5000/upload", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error("Failed to upload file to server");

        const data = await response.json();
        return data.ipfsUrl;
    };

    const mintNFT = async () => {
        if (!file) {
            alert("Please select a file first!");
            return;
        }

        try {
            setStatus("Uploading to IPFS...");
            const tokenURI = await uploadToServer(file);

            setStatus("Minting NFT...");
            if (!window.ethereum) {
                alert("Please install MetaMask!");
                return;
            }

            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            const signer = await provider.getSigner();

            const contract = new ethers.Contract(
                import.meta.env.VITE_CONTRACT_ADDRESS,
                FlowerNFTAbi.abi,
                signer
            );
            const tx = await contract.mintNFT(await signer.getAddress(), tokenURI);
            await tx.wait();

            setStatus("✅ NFT minted successfully!");
        } catch (err) {
            console.error(err);
            setStatus("❌ Error minting NFT: " + err.message);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl mt-10">
            <h2 className="text-3xl font-bold text-center mb-6">Mint Your Flower NFT 🌸</h2>

            <label className="block w-56 h-56 border-2 border-dashed border-gray-400 rounded-lg cursor-pointer flex flex-col items-center justify-center hover:border-green-500">
                <span className="text-gray-500">Click or drag file here</span>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
            </label>

            <button
                onClick={mintNFT}
                className="w-full mt-4 px-4 py-2 bg-green-400 text-white font-semibold rounded-full hover:bg-green-500 transition-colors text-lg"
            >
                Mint NFT
            </button>

            {status && (
                <p
                    className={`mt-4 text-center ${
                        status.includes("✅") ? "text-green-600" : "text-red-600"
                    }`}
                >
                    {status}
                </p>
            )}
        </div>
    );
};

export default MintNFT;
