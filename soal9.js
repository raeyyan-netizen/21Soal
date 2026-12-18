const prompt = require("prompt-sync")({ sigint: true });

let panjang = Number(prompt("Masukkan panjang : "))
let lebar = Number(prompt("Masukkan lebar : "))

let luas = panjang * lebar
let keliling = 2 * (panjang + lebar)

console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)