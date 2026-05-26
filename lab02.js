// lab02.js
// Reutilizando buscarHTML e extrairLinks do Exercicio 1
const { buscarHTML, extrairLinks } = require('./lab01.js');

const DOMINIO_BASE = 'books.toscrape.com';
const URL_ALVO = 'https://books.toscrape.com';

function classificarLinks(links, dominio) {
    // TODO: separar links em internos e externos
    const internos = [];
    const externos = [];

    links.forEach(link => {
        // Dica: use link.startsWith('/') || link.includes (dominio)
        if (link.startsWith('/') || link.includes(dominio)) {
            internos.push(link);
        } else {
            externos.push(link);
        }
    });

    return { internos, externos };
}

// Execução integrando os passos anteriores
buscarHTML(URL_ALVO)
    .then(html => {
        const links = extrairLinks(html);
        const resultado = classificarLinks(links, DOMINIO_BASE);

        // Imprime os dois grupos com os totais
        console.log(`\n=== Links Internos: ${resultado.internos.length} ===`);
        resultado.internos.forEach(link => console.log(link));

        console.log(`\n=== Links Externos: ${resultado.externos.length} ===`);
        resultado.externos.forEach(link => console.log(link));
    })
    .catch(err => console.error('Erro:', err.message));