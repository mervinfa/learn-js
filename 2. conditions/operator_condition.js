//menentukan bisa buat SIM apa ngga

let age = 15
let bisanyetir = false
let nembak = true

//ketentuan bisa  membuat SIM
//1. umur 17 tahun
//2. haru bisa nyetir
 
if(age >= 17 && bisanyetir ){
    console.log("anda bisa Membuat SIM")
}else{
    console.log("anda belum bisa membuat SIM")
}

//DAN
//TRUE && TRUE = TRUE
//TRUE && FALSE = FALSE
//FALSE && TRUE = FALSE

if(age >= 17 || bisanyetir ){
    console.log("anda bisa Membuat SIM")
}else{
    console.log("anda belum bisa membuat SIM")
}

//ATAU
//TRUE || TRUE = TRUE
//TRUE || FALSE = TRUE
//FALSE || TRUE = TRUE
//FALSE || FALSE = FALSE


//CAMPURAN 

if((age >= 17 && bisanyetir)||nembak ){
    console.log("anda bisa Membuat SIM")
}else{
    console.log("anda belum bisa membuat SIM")
}


//EXERCISE
const nilai = 101

if(nilai >= 90 && nilai <= 100){
    console.log("A")
}else if(nilai >= 80&& nilai <= 89){
    console.log("B")
}else if(nilai >= 70&& nilai <= 79){
    console.log("C")
}else if(nilai >= 60&& nilai <= 69){
    console.log("D")
}else if (nilai >= 0 && nilai <= 59){
    console.log("E")
}else{
    console.log("Nilai Invalid!")
}

