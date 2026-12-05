const ilacVerileri = {
    "target-ilac1": {
        adi: "Flessi 5 mg Tablet",
        doz: "Günde 3 defa, 1'er tablet, aç veya tok karna alınır.",
        amac: "Kas Gevşetici (İskelet-Kas Sistemi)",
        alan: "Kas spazmları, ağrılı kas durumları ve fizik tedaviye yardımcı olarak.",
        etken: "Siklobenzaprin Hidroklorür",
        yanEtkiler: "Aşırı halsizlik, sersemlik hissi, mide bulantısı."
    },
    "target-ilac2": {
        adi: "Theraflu Forte Film Tablet",
        doz: "Günde 3 veya 4 defa, 1'er tablet, tok karna (6 saat arayla) alınır.",
        amac: "Grip ve Soğuk Algınlığı Treatmanı",
        alan: "Ateş, baş ağrısı, burun tıkanıklığı ve kas ağrılarının azaltılması.",
        etken: "Parasetamol, Fenilefrin Hidroklorür, Klorfeniramin Maleat",
        yanEtkiler: "Uyuşukluk, ağız kuruluğu, hafif baş dönmesi."
    },
    "target-ilac3": {
        adi: "Arveles 25 mg Film Tablet", 
        doz: "Günde 2 veya 3 defa, 1'er tablet, tok karna alınır.",
        amac: "Ağrı Kesici ve Enflamasyon Önleyici (NSAİİ)",
        alan: "Kas-iskelet sistemi ağrıları, ağrılı adet dönemleri ve diş ağrılarının rahatlatılması.",
        etken: "Deksketoprofen Trometamol",
        yanEtkiler: "Mide bulantısı, kusma, karın ağrısı."
    },
    
    "target-ilac4": {
        adi: "Kreon 25000 Kapsül",
        doz: "Her ana ve ara öğünle birlikte, doktorun önerdiği sayıda kapsül çiğnenmeden yutulur.",
        amac: "Pankreas Enzim Eksikliği Tedavisi (Sindirim Desteği)",
        alan: "Pankreasın yeterli enzim üretemediği durumlarda sindirimi kolaylaştırmak amacıyla.",
        etken: "Pankreatin (Lipaz, Amilaz, Proteaz)",
        yanEtkiler: "Karın ağrısı, hafif ishal, şişkinlik."
    },
    "target-ilac5": {
        adi: "Dicetel 50 mg Film Tablet",
        doz: "Günde 3 defa, 1'er tablet, yemek ortasında bir bardak su ile alınır.",
        amac: "Gastrointestinal Spazm ve İşlevsel Bağırsak Hastalıkları",
        alan: "Spastik kolon, bağırsak spazmları ve irritabl bağırsak sendromu ağrılarının giderilmesinde.",
        etken: "Pinaveryum Bromür",
        yanEtkiler: "Hafif mide yanması, yutma güçlüğü, mide bulantısı."
    },
    "target-ilac6": {
        adi: "Alerinit 5 mg Film Tablet",
        doz: "Günde 1 defa, 1 tablet, akşamları aç veya tok karna alınır.",
        amac: "Antihistaminik (Alerji Tedavisi)",
        alan: "Alerjik nezle, saman nezlesi, kronik kurdeşen, gözlerde sulanma ve kaşıntı semptomlarının giderilmesinde.",
        etken: "Levosetirizin Dihidroklorür",
        yanEtkiler: "Baş ağrısı, uyku hali, ağız kuruluğu, halsizlik."
    }
};

let seseDonusturucu = null;
const infoCard = document.getElementById('info-card');
const scanGuide = document.getElementById('scan-guide');
const btnAudio = document.getElementById('btn-audio');
const btnKapat = document.getElementById('btn-kapat');

document.addEventListener("DOMContentLoaded", () => {
    initARListeners();
    
    btnAudio.addEventListener('click', () => { 
        if(seseDonusturucu) {
            window.speechSynthesis.cancel(); 
            window.speechSynthesis.speak(seseDonusturucu); 
        } 
    });
    
    btnKapat.addEventListener('click', () => { hideIlacBilgisi(); });
});

function initARListeners() {
    Object.keys(ilacVerileri).forEach(targetId => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.addEventListener("targetFound", () => {
                showIlacBilgisi(targetId);
                scanGuide.classList.add('hidden'); 
            });
        }
    });
}

function showIlacBilgisi(id) {
    const data = ilacVerileri[id];
    if (!data) return;
    
    // HTML elementlerinin seçimi ve veri doldurma güvenli hale getirildi
    const adiEl = document.getElementById('ilac-adi');
    const dozEl = document.getElementById('ilac-doz');
    const amacEl = document.getElementById('ilac-amac');
    const alanEl = document.getElementById('ilac-alan');
    const etkenEl = document.getElementById('ilac-etken');
    const yanEl = document.getElementById('ilac-yan');

    if(adiEl) adiEl.innerText = data.adi;
    if(dozEl) dozEl.innerText = data.doz;
    if(amacEl) amacEl.innerText = data.amac;
    if(alanEl) alanEl.innerText = data.alan;
    if(etkenEl) etkenEl.innerText = data.etken;
    if(yanEl) yanEl.innerText = data.yanEtkiler;
    
    infoCard.classList.remove('hidden');

    const targetEntity = document.getElementById(id);
    if(targetEntity) targetEntity.setAttribute("visible", true);

    // Sesli okuma metnine dozaj bilgi katmanı dahil edildi
    const okunacakMetin = `${data.adi}. 
    Kullanım Dozu ve Şekli: ${data.doz}. 
    Kullanım Amacı: ${data.amac}. 
    Kullanım Alanı: ${data.alan}. 
    Etken Maddesi: ${data.etken}. 
    Olası Yan Etkileri: ${data.yanEtkiler}.`;
    
    seseDonusturucu = new SpeechSynthesisUtterance(okunacakMetin);
    seseDonusturucu.lang = 'tr-TR';
}

function hideIlacBilgisi() {
    infoCard.classList.add('hidden');
    scanGuide.classList.remove('hidden');
    window.speechSynthesis.cancel(); 
    seseDonusturucu = null;
    
    Object.keys(ilacVerileri).forEach(targetId => {
        const targetEntity = document.getElementById(targetId);
        if(targetEntity) targetEntity.setAttribute("visible", false);
    });
}