var pesan = "halo dunia" 
// fungsi var bisa global, bisa redeclare, dan bisa reassignm
// var pesan adalah declare
// = "halo dunia" adalah assignm

let message = "halo mars" 
// fungsi let hanya scoped, tidak bisa redeclare, dan masih bisa reassignm
// let message = 321  error karena tidak bisa redeclare

const pi = 3.14 
// fungsi const scoped dan tidak bisa redeclare dan reassingnm
const x = 10

y=x*pi
console.log(y)