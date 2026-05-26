// lab01.js
const https = require('https');

const URL_ALVO = 'https://books.toscrape.com';

/**
 * REFLEXÃO:
 * 1. O que acontece se a URL usar HTTP em vez de HTTPS? O mesmo módulo funciona?
 * Resposta: Não, o mesmo módulo não funciona diretamente. O módulo 'https' é específico para conexões seguras (SSL/TLS). 
 * Se a URL for 'http://...', ocorrerá um erro de protocolo ou uma falha de conexão. Para funcionar com HTTP, 
 * seria necessário usar o módulo nativo 'http' ou fazer uma verificação dinâmica para instanciar o módulo correto.
 * * 2. Por que o evento 'data' pode ser disparado múltiplas vezes?
 * Resposta: O Node.js processa streams de redes de forma assíncrona. O HTML não é baixado de uma só vez; 
 * ele é fragmentado em "chunks" (pedaços de dados/buffers) à medida que chegam pela rede. O evento 'data' 
 * é disparado cada vez que um novo pedaço de dados chega ao buffer do cliente.
 */

function buscarHTML(url) {
    return new Promise((resolve, reject) => {
        // TODO 1: usar https.get para buscar a URL
        https.get(url, (res) => {
            let html = '';

            // TODO 2: acumular os chunks em uma variável html
            res.on('data', chunk => {
                html += chunk;
            });

            // TODO 3: ao finalizar (evento 'end'), chamar resolve (html)
            res.on('end', () => {
                resolve(html);
            });

        }).on('error', (err) => {
            // TODO 4: em caso de erro, chamar reject(err)
            reject(err);
        });
    });
}

function extrairLinks(html) {
    // TODO 5: criar uma Regex com a flag 'g' para capturar href="..."
    const regex = /href="([^"]+)"/g;
    
    // TODO 6: retornar um array com todas as URLs encontradas
    const matches = [...html.matchAll(regex)];
    return matches.map(m => m[1]); // m[1] representa o grupo de captura da URL
}

// Execução do script
buscarHTML(URL_ALVO)
    .then(html => {
        const links = extrairLinks(html);
        console.log(`Total de links encontrados: ${links.length}`);
        links.forEach(link => console.log(link));
    })
    .catch(err => console.error('Erro:', err.message));

// Exportando as funções para reutilização nos próximos exercícios
module.exports = { buscarHTML, extrairLinks };