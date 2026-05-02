  function calculateTip() {
            const valorConta = parseFloat(document.getElementById("billAmount").value);
            const porcentagem = parseFloat(document.getElementById("tipPercentage").value);
            const numeroPessoas = parseFloat(document.getElementById("numPeople").value);

            if (isNaN(valorConta) || isNaN(porcentagem) || isNaN(numeroPessoas)
                || valorConta <= 0 || porcentagem < 0 || numeroPessoas <= 0) {
                document.getElementById("tipAmount").innerText = "Insira valores válidos!";
                return;
            }

            const gorjeta = valorConta * (porcentagem / 100);
            const total = valorConta + gorjeta;
            const porPessoa = total / numeroPessoas;

            document.getElementById("tipAmount").innerText =
                `Gorjeta: R$ ${gorjeta.toFixed(2)} | Total: R$ ${total.toFixed(2)} | Por pessoa: R$ ${porPessoa.toFixed(2)}`;
        }