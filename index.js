const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const calcularSaldo = (vitorias, derrotas) => {
    return vitorias - derrotas;
};


rl.question('Digite a quantidade de vitórias: ', (vitorias) => {
    rl.question('Digite a quantidade de derrotas: ', (derrotas) => {
        let saldo = calcularSaldo(vitorias, derrotas);

        function obterNivel(saldo) {
            for (let niv in nivel) {
                if (saldo >= nivel[niv][0] && saldo <= nivel[niv][1]) {
                    return niv;
                }
            }
            return 'Desconhecido';
        }

        const nivel = {
            'Ferro': [0, 10],
            'Bronze': [11, 20],
            'Prata': [21, 50],
            'Ouro': [51, 80],
            'Diamante': [81, 90],
            'Lendário': [91, 100],
            'Imortal': [101, Infinity]
        };

        console.log(`O herói tem de saldo de ${saldo} está no nível de ${obterNivel(saldo)}`);
        rl.close();
    });
});