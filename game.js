function pemain(nama, energi) {
    return {
        nama,
        energi,
        senjata: [],
        makanan: [],

        tambahSenjata(nama, bonus) {
            this.senjata.push({ nama, bonus });
        },

        tambahMakanan(nama, bonus) {
            this.makanan.push({ nama, bonus });
        },

        gunakanSenjata(i) {
            return this.senjata[i]?.bonus || 0;
        },

        gunakanMakanan(i) {
            if (this.makanan[i]) {
                this.energi += this.makanan[i].bonus;
                this.makanan.splice(i, 1);
            }
        }
    };
}

// Buat pemain
let p1 = pemain("Asep", 100);
let p2 = pemain("Budi", 100);

// Isi inventori awal
p1.tambahSenjata("⚔️ Pedang Baja", 10);
p1.tambahSenjata("🔪 Pisau", 5);

p1.tambahMakanan("🍞 Roti", 20);
p1.tambahMakanan("🍖 Daging", 30);

p2.tambahSenjata("🪓 Kapak", 8);
p2.tambahSenjata("🏹 Panah", 6);

p2.tambahMakanan("🥐 Donat", 15);
p2.tambahMakanan("🍗 Ayam", 25);

// Render inventori
function renderInventori() {
    document.getElementById("p1senjata").innerHTML =
        p1.senjata.map((s, i) =>
            `<button onclick="pilihSenjata(1,${i})">${s.nama} (+${s.bonus})</button>`
        ).join("");

    document.getElementById("p1makanan").innerHTML =
        p1.makanan.map((m, i) =>
            `<button onclick="makan(1,${i})">${m.nama} (+${m.bonus})</button>`
        ).join("");

    document.getElementById("p2senjata").innerHTML =
        p2.senjata.map((s, i) =>
            `<button onclick="pilihSenjata(2,${i})">${s.nama} (+${s.bonus})</button>`
        ).join("");

    document.getElementById("p2makanan").innerHTML =
        p2.makanan.map((m, i) =>
            `<button onclick="makan(2,${i})">${m.nama} (+${m.bonus})</button>`
        ).join("");
}
renderInventori();

let p1select = 0;
let p2select = 0;

function pilihSenjata(player, i) {
    if (player === 1) p1select = i;
    else p2select = i;
}

function makan(player, i) {
    if (player === 1) p1.gunakanMakanan(i);
    else p2.gunakanMakanan(i);
    updateHP();
    renderInventori();
}

function serang(attacker, target) {
    let penyerang = attacker === 1 ? p1 : p2;
    let korban = target === 1 ? p1 : p2;

    let bonus = attacker === 1 ? p1.gunakanSenjata(p1select) : p2.gunakanSenjata(p2select);

    korban.energi -= (10 + bonus);
    if (korban.energi < 0) korban.energi = 0;

    updateHP();
}

function updateHP() {
    // Update HP Bar
    let hp1 = document.getElementById("p1hp");
    let hp2 = document.getElementById("p2hp");

    hp1.style.width = p1.energi + "%";
    hp2.style.width = p2.energi + "%";

    hp1.classList.toggle("low-hp", p1.energi <= 30);
    hp2.classList.toggle("low-hp", p2.energi <= 30);

    document.getElementById("p1energi").innerHTML = "Energi: " + p1.energi;
    document.getElementById("p2energi").innerHTML = "Energi: " + p2.energi;
}

function resetGame() {
    location.reload();
}
