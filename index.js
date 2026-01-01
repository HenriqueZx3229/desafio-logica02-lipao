let saldoFinal = saldo(100, 0) //chama a função de saldo entre vitorias e derrotas da rankeada

    function saldo(vitoria, derrota) {
        return vitoria - derrota
 } 


let nivelFinal;

    if (saldoFinal <= 10) {
         nivelFinal = "Ferro"
    }
    else if (saldoFinal >=11 && saldoFinal <=20) {
         nivelFinal = "Bronze"
    }
    else if (saldoFinal >=21 && saldoFinal <=50) {
         nivelFinal = "Prata"
    }
    else if (saldoFinal >=51 && saldoFinal <=80) {
         nivelFinal = "Ouro"
    }
    else if (saldoFinal >=81 && saldoFinal <=90) {
         nivelFinal = "Diamante"
    }
    else if (saldoFinal >=91 && saldoFinal <=100) {
         nivelFinal = "Lendário"
    }
    else if (saldoFinal >=101) {
         nivelFinal = "Imortal"
    } //comparação entre os níveis
    
    


    console.log(`O Herói de saldo de ${saldoFinal} está no nivel de ${nivelFinal}`) //mensagem de saída
