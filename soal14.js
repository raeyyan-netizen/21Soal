const prompt = require("prompt-sync")();

let angka = Number(prompt("Masukkan angka:"));

if (angka > 100) {
    console.log("Nilai kamu sempurna!");
}