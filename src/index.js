const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
let notas = [];

function perguntarNota(numero){
    return new Promise((resolve) =>{
        rl.question(`Digite a nota ${numero}` , (resposta) => {
            resolve(parseFloat (resposta));
        })

    })
}