// lab03.js
const { URL } = require('url'); // módulo nativo
const { buscarHTML, extrairLinks } = require('./lab01.js');

const URL_BASE = 'https://books.toscrape.com';

/**
 * Recebe um array de links (mistos) e a URL base.
 * Retorna um array de URLs absolutas únicas.
 * Links que não sejam http/https devem ser ignorados.
 */
function normalizarLinks(links, urlBase) {
    const urlsAbsolutas = new Set(); // TODO 3: remover duplicatas com Set

    links.forEach(link => {
        try {
            // TODO 1: usar new URL(link, urlBase) para resolver links relativos
            const urlFormatada = new URL(link, urlBase);

            // TODO 2: filtrar apenas protocolos http e https
            if (urlFormatada.protocol === 'http:' || urlFormatada.protocol === 'https:') {
                urlsAbsolutas.add(urlFormatada.href);
            }
        } catch (e) {
            // Ignora valores inválidos (ex: mailto:, javascript:) capturados pela regex
        }
    });

    return Array.from(urlsAbsolutas);
}

// TODO: integrar com Exercicios anteriores e imprimir resultado
buscarHTML(URL_BASE)
    .then(html => {
        const linksBrutos = extrairLinks(html);
        const linksNormalizados = normalizarLinks(linksBrutos, URL_BASE);

        console.log(`\nTotal de links normalizados e únicos: ${linksNormalizados.length}`);
        linksNormalizados.forEach(link => console.log(link));
    })
    .catch(err => console.error('Erro:', err.message));

// Exportando para o Crawler no Exercício 4
module.exports = { normalizarLinks };