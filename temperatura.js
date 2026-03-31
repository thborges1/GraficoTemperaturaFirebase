async function buscarDadosDoBanco() {
    try {
        const response = await fetch('http://localhost:3000/dados-temperatura');
        const dadosJson = await response.json();

        // Mapeia os dados do JSON para o formato do Chart.js
        const labels = dadosJson.map(item => item.hora);
        const temperaturas = dadosJson.map(item => item.temperatura);

        // Atualiza o gráfico com dados reais
        meuGrafico.data.labels = labels;
        meuGrafico.data.datasets[0].data = temperaturas;
        meuGrafico.update();

    } catch (error) {
        console.error("Erro ao buscar dados:", error);
    }
}

// Roda a cada 10 segundos
setInterval(buscarDadosDoBanco, 10000);
