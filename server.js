import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import FormData from "form-data";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
const upload = multer({ dest: "uploads/" });

const PINATA_JWT = process.env.PINATA_JWT;

app.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const formData = new FormData();
        formData.append("file", fs.createReadStream(req.file.path));

        const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${PINATA_JWT}`,
            },
            body: formData,
        });

        const data = await response.json();
        fs.unlinkSync(req.file.path);

        if (response.ok && data.IpfsHash) {
            console.log("✅ Uploaded:", data);
            res.json({
                success: true,
                ipfsHash: data.IpfsHash,
                ipfsUrl: `https://ipfs.io/ipfs/${data.IpfsHash}`,
            });
        } else {
            console.error("❌ Pinata upload error:", data);
            res.status(500).json({ error: data });
        }
    } catch (err) {
        console.error("🔥 Server error:", err);
        res.status(500).json({ error: "Failed to upload file" });
    }
});

app.listen(5000, () => {
    console.log("✅ Server running on http://localhost:5000");
});
