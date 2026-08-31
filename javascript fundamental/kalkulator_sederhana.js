const input = require('prompt-sync')({sigint: true});


function penjumlahan(x,y) {
    return x+y;
}

function pengurangan(x,y) {
    return x-y;
}

function perkalian(x,y) {
    return x*y;
}

function pembagian(x,y) {
    return x/y;
}



console.log("Pilih Operasi : ");
console.log("1.Penjumlahan");
console.log("2.Pengurangan");
console.log("3.Perkalian");
console.log("4.Pembagian");

let pilih = parseInt(input("Masukkan Pilihan [1-4] : "));

let a1 = parseFloat(input("Angka 1 : "));
let a2 = parseFloat(input("Angka 2 : "));
let hasil;
let operasi;
let operator;

switch (pilih) {
    case 1:
        operasi = "Penjumlahan"
        operator ="+"
        hasil = penjumlahan(a1,a2);
        break;
    case 2:
        operasi = "Pengurangan"
        operator ="-"
        hasil = pengurangan(a1,a2);
        break;
    case 3:
        operasi = "Perkalian"
        operator ="*"
        hasil = perkalian(a1,a2);
        break;
    case 4:
        operasi = "Pembagian"
        operator ="/"
        hasil = pembagian(a1,a2);
        break;

    default:
        operasi = "Pilihan Tidak Valid!"
        break;
}

console.log("Operasi : [" + operasi + "]");
console.log("Angka 1: " + a1);
console.log("Angka 2: " + a2);
console.log("Hasil: " + hasil);

