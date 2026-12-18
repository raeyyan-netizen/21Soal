const prompt = require("prompt-sync")();
let x = Number(prompt("Masukkan angka pertama:"));
let y = Number(prompt("Masukkan angka kedua:"));
let z = Number(prompt("Masukkan angka ketiga:"));

let terbesar = Math.max(x, y, z);
let terkecil = Math.min(x, y, z);

console.log("Nilai Terbesar = " + terbesar);
console.log("Nilai Terkecil = " + terkecil);