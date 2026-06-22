const tipoBem = document.getElementById('tipo-bem');
const valorCredito = document.getElementById('valor-credito');
const prazo = document.getElementById('prazo');

const labelCredito = document.getElementById('label-credito');
const labelPrazo = document.getElementById('label-prazo');
const resultadoParcela = document.getElementById('resultado-parcela');

function calcularParcela() {
    const credito = parseFloat(valorCredito.value);
    const meses = parseInt(prazo.value);
    
    // Atualiza os textos na tela
    labelCredito.innerText = credito.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    labelPrazo.innerText = `${meses} meses`;

    // Regra de negócio fictícia (Fundo de reserva + Taxa de administração diluída)
    const taxaAdmin = tipoBem.value === 'imovel' ? 0.15 : 0.18; // 15% ou 18% total do plano
    const totalPagar = credito * (1 + taxaAdmin);
    const parcela = totalPagar / meses;

    resultadoParcela.innerText = parcela.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Ouvintes de eventos para recalcular ao arrastar os sliders
tipoBem.addEventListener('change', calcularParcela);
valorCredito.addEventListener('input', calcularParcela);
prazo.addEventListener('input', calcularParcela);

function enviarLead() {
    alert(`Obrigado pelo interesse! Redirecionando para o atendimento do consórcio de ${tipoBem.value}...`);
    // Aqui você pode integrar com a API do WhatsApp ou salvar no banco de dados.
}

// Executa o cálculo inicial
calcularParcela();
