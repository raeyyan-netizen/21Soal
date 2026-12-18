const prompt = require("prompt-sync")();

let harga = Number(prompt("Masukkan total harga barang:"));

let diskon = 0;

if (harga >= 200000) {
    diskon = harga * 7.5 / 100;
}

let total = harga - diskon;

console.log("Harga Barang : " + harga);
console.log("Diskon : " + diskon);
console.log("Total Bayar : " + total);