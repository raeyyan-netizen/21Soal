const prompt = require("prompt-sync")();
let siswa = prompt("Masukkan nama siswa:");
let nilai = Number(prompt("Masukkan nilai siswa:"));

let grade;

if (nilai < 0 || nilai > 100) {
    grade = "Nilai tidak valid";
} else if (nilai >= 90) {
    grade = "A";
} else if (nilai >= 80) {
    grade = "B";
} else if (nilai >= 70) {
    grade = "C";
} else if (nilai >= 60) {
    grade = "D";
} else {
    grade = "E";
}

console.log("Nama Siswa : " + siswa);
console.log("Nilai : " + nilai);
console.log("Grade : " + grade);