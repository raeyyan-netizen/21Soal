const prompt = require("prompt-sync")();
let huruf = prompt("Masukkan satu huruf A-Z:");
huruf = huruf.toUpperCase();

if (!/^[A-Z]$/.test(huruf)) {
    console.log("Bukan berupa huruf");
} else if (
    huruf === "A" ||
    huruf === "I" ||
    huruf === "U" ||
    huruf === "E" ||
    huruf === "O"
) {
    console.log("Huruf Vokal");
} else {
    console.log("Huruf Konsonan");
}