// lab04.js
const fs = require('fs'); // Módulo nativo bônus para salvar arquivo JSON
const { buscarHTML, extrairLinks } = require('./lab01.js');
const { normalizarLinks } = require('./lab03.js');

const visitados = new Set();
const todosLinks = new Set();
const LIMITE_PAGINAS = 5;
const DOMINIO_ALVO = 'books.toscrape.com';

async function crawl(url, profundidade = 0) {
    // Critérios de parada
    if (visitados.size >= LIMITE_PAGINAS) return;
    if (visitados.has(url)) return;

    visitados.add(url);
    console.log(`[${visitados.size}/${LIMITE_PAGINAS}] Visitando: ${url}`);

    try {
        // TODO: buscar HTML, extrair links, normalizar
        const html = await buscarHTML(url);
        const linksBrutos = extrairLinks(html);
        const linksNormalizados = normalizarLinks(linksBrutos, url);

        // TODO: acumular todos os links em todosLinks
        linksNormalizados.forEach(link => todosLinks.add(link));

        // TODO: se profundidade < 1, chamar crawl para cada link interno
        if (profundidade < 1) {
            for (const link de linksNormalizados) {
                // Filtro para garantir que continuará navegando apenas dentro do mesmo domínio alvo
                if (link.includes(DOMINIO_ALVO) && visitados.size < LIMITE_PAGINAS) {
                    await crawl(link, profundidade + 1);
                }
            }
        }
    } catch (err) {
        console.error(`Falha ao processar a URL ${url}:`, err.message);
    }
}

// Inicialização do Crawler
crawl('https://books.toscrape.com').then(() => {
    console.log(`\nTotal de links únicos: ${todosLinks.size}`);
    console.log(`Páginas visitadas: ${visitados.size}`);

    // Desafio extra (bónus): Salvar tudo em links.json
    const arrayDeLinks = Array.from(todosLinks);
    const jsonOutput = JSON.stringify({ total: arrayDeLinks.length, links: arrayDeLinks }, null, 2);

    fs.writeFile('links.json', jsonOutput, 'utf8', (err) => {
        if (err) {
            console.error('Erro ao salvar o ficheiro links.json:', err.message);
        } else {
            console.log('✅ Desafio Bónus: Todos os links salvos com sucesso em "links.json"!');
        }
    });
});