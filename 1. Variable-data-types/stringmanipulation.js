// let nama = "Mervin"
// let umur = 19
// //template literal

// console.log(`halo nama saya ${nama.toUpperCase()} umur saya ${umur}`)

//exersice #1
let nama = "Mervin Fauzhan Atkly"

console.log(`
    -Nama                : ${nama}
    -Jumlah Karakter^2   : ${nama.length**2}
    -Huruf Pertama       : ${nama.charAt(0)}
    -Huruf Terakhir      : ${nama.toUpperCase().slice(-1)}
    `)

//exersice #2
let nomer = "081354985075"
let slicenomer = nomer.slice(0,-4)
console.log(nomer.length)
console.log(`Nomer Telfon = ${nomer} -> ${slicenomer.padEnd(nomer.length,"X")}`)