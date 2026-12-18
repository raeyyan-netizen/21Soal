const prompt = require("prompt-sync")({ sigint: true });

let rpl1 = Number(prompt("Jumlah siswa X RPL 1:"));
let rpl2 = Number(prompt("Jumlah siswa X RPL 2:"));
let tkj1 = Number(prompt("Jumlah siswa X TKJ 1:"));
let tkj2 = Number(prompt("Jumlah siswa X TKJ 2:"));

let total = rpl1 + rpl2 + tkj1 + tkj2;

console.log("Total seluruh siswa = " + total);