function pemain(nama, energi) {
    let pemain = {};
    pemain.nama = nama;
    pemain.energi = energi;

    pemain.makan = function (porsi) {
        this.energi += porsi;
        tulisLog(`🍗 ${this.nama} makan! Energi +${porsi}`);
    };

    pemain.damage = function (attack) {
        this.energi -= attack;
        tulisLog(`⚔️ ${this.nama} kena serang! Energi -${attack}`);
    };
    return pemain;
}

let pemain1 = pemain('Asep', 10);
let pemain2 = pemain('Budi', 20);

let maxAsep = 10;
let maxBudi = 20;

let giliran = 1; // 1 = Asep, 2 = Budi

function updateStatus() {
    document.getElementById("statusAsep").innerText = `Energi: ${pemain1.energi}`;
    document.getElementById("statusBudi").innerText = `Energi: ${pemain2.energi}`;

    document.getElementById("hpAsep").style.width = `${(pemain1.energi / maxAsep) * 100}%`;
    document.getElementById("hpBudi").style.width = `${(pemain2.energi / maxBudi) * 100}%`;

    document.getElementById("giliranText").innerText =
        "Giliran: " + (giliran === 1 ? "Asep" : "Budi");
}

function tulisLog(teks) {
    document.getElementById("log").innerText = teks;
}

function cekGameOver() {
    if (pemain1.energi <= 0) {
        alert("🎉 Budi MENANG!");
        location.reload();
        return true;
    }
    if (pemain2.energi <= 0) {
        alert("🎉 Asep MENANG!");
        location.reload();
        return true;
    }
    return false;
}

function aksiMakan() {
    if (giliran === 1) {
        pemain1.makan(3);
        giliran = 2;
    } else {
        pemain2.makan(3);
        giliran = 1;
    }
    updateStatus();
    cekGameOver();
}

function aksiSerang() {
    if (giliran === 1) {
        pemain2.damage(3);
        giliran = 2;
    } else {
        pemain1.damage(3);
        giliran = 1;
    }
    updateStatus();
    cekGameOver();
}

updateStatus();
