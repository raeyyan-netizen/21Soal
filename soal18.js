const prompt = require("prompt-sync")();
let angka = Number(prompt("Masukkan bilangan bulat:"));

if (angka % 7 === 0) {
    console.log("Angka kelipatan 7");
} else {
    console.log("Anda belum beruntung");
}