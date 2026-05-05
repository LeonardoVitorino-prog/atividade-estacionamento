class Estacionamento {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        if (this.valor < 1.00) {
            return "Valor insuficiente";
        }

        let tempo = 0;
        let troco = 0;

        if (this.valor >= 3.00) {
            return "Tempo máximo permitido: 120 minutos";
        } else if (this.valor >= 1.75) {
            tempo = 60;
            troco = this.valor - 1.75;
        } else if (this.valor >= 1.00) {
            tempo = 30;
            troco = this.valor - 1.00;
        }

        return `Tempo: ${tempo} minutos | Troco: R$ ${troco.toFixed(2)}`;
    }
}

function calcular() {
    const valorInput = document.getElementById("valor").value;
    const valor = parseFloat(valorInput);

    const estacionamento = new Estacionamento(valor);
    const resultado = estacionamento.calcularTempo();

    document.getElementById("resultado").innerText = resultado;
}