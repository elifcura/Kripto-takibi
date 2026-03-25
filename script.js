 const apiUrl = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";
const listContainer = document.getElementById("crypto-list");
const refreshBtn = document.getElementById("refresh-btn");

async function fiyatlariGetir() {
    // Yükleniyor durumunu göster ve butonu geçici kapat
    refreshBtn.disabled = true;
    refreshBtn.innerText = "Güncelleniyor...";

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        // Verileri işle
        const btc = data.bitcoin.usd;
        const eth = data.ethereum.usd;
        const doge = data.dogecoin.usd;

        // Bitcoin için renk sınıfı (Bonus)
        const btcClass = btc > 50000 ? "high" : "low";

        // Ekranı güncelle
        listContainer.innerHTML = `
            <div class="crypto-card ${btcClass}">
                <span>Bitcoin</span>
                <span>$${btc.toLocaleString()}</span>
            </div>
            <div class="crypto-card">
                <span>Ethereum</span>
                <span>$${eth.toLocaleString()}</span>
            </div>
            <div class="crypto-card">
                <span>Dogecoin</span>
                <span>$${doge.toFixed(4)}</span>
            </div>
        `;
    } catch (error) {
        listContainer.innerHTML = "<p style='color:red'>Hata: Veri çekilemedi!</p>";
        console.error("Hata:", error);
    } finally {
        // İşlem bitince butonu tekrar aç
        refreshBtn.disabled = false;
        refreshBtn.innerText = "Verileri Güncelle";
    }
}

// Butona tıklayınca çalıştır
refreshBtn.addEventListener("click", fiyatlariGetir);

// Sayfa açıldığında ilk kez çalıştır
fiyatlariGetir();