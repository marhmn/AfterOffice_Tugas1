const input = require('prompt-sync')({sigint: true});
let jumlahAnak=0;
let jumlahRemaja=0;
let jumlahDewasa=0;
let jumlahLansia=0;



function kategoriUsia(usia) {
    if (usia >=0 && usia<=12) {
        return "Anak-anak";
    }else if (usia >=13 && usia<=17) {
       return "Remaja";
    }else if (usia >=18 && usia<=59) {
       return "Dewasa";
    }else if (usia >=60) {
        return "Lansia";
    }else {
        return "Usia Tidak Valid!!!";
    }
}

let jumlahOrang = input("Input Jumlah Orang : ");




for (let i = 1; i <= jumlahOrang; i++) {
    let usia=input("Masukkan Usia(Tahun) Orang ke-" + i + " : ");
    let kategori = kategoriUsia (usia);

    if (kategori === "Anak-anak") {
        jumlahAnak++;
    }else if (kategori === "Remaja") {
        jumlahRemaja++;
    }else if (kategori === "Dewasa") {
        jumlahDewasa++;
    }else if (kategori === "Lansia") {
        jumlahLansia++;
    }
}


console.log("--KLASIFIKASI USIA--");
console.log("Anak-anak : "+jumlahAnak);
console.log("Remaja :"+jumlahRemaja);
console.log("Dewasa :"+jumlahDewasa);
console.log("Lansia :"+jumlahLansia);
