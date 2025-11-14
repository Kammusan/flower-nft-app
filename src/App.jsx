import React from "react";
import Header from "./components/Header";
import MintNFT from "./components/MintNFT";
import MyNFTs from "./components/MyNFTs";
import "./styles.css";

function App() {
    return (
        <div className="App">
            <Header />
            <div className="container">
                <MintNFT />
                <MyNFTs />
            </div>
        </div>
    );
}

export default App;
