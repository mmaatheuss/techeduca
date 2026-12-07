const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

// =========================================
// CONFIGURAÇÕES GERAIS
// =========================================

app.use((req, res, next) => {
    console.log(`Requested URL: ${req.url}`);

    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');

    next();
});


// =========================================
// PÁGINAS HTML
// =========================================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/sobre.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'sobre.html'));
});

app.get('/premios.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'premios.html'));
});

app.get('/cadastro.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'cadastro.html'));
});

app.get('/frequencia.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'frequencia.html'));
});


// =========================================
// ARQUIVO CSS
// =========================================

app.get('/estilogeral.css', (req, res) => {
    res.setHeader('Content-Type', 'text/css');
    res.setHeader('Cache-Control', 'no-store');

    res.sendFile(path.join(__dirname, 'estilogeral.css'));
});


// =========================================
// ARQUIVOS JAVASCRIPT
// =========================================

app.get('/j.js', (req, res) => {
    res.setHeader('Content-Type', 'text/javascript');

    res.sendFile(path.join(__dirname, 'j.js'));
});


// =========================================
// IMAGENS
// =========================================

app.use('/img', express.static(path.join(__dirname, 'img')));


// =========================================
// ARQUIVOS DA PASTA DW
// =========================================

app.use(express.static(path.join(__dirname, 'dw')));


// =========================================
// TRATAMENTO DE ROTAS NÃO ENCONTRADAS
// =========================================

app.use((req, res) => {
    res.status(404).send('Página ou arquivo não encontrado.');
});


// =========================================
// INICIALIZAÇÃO DO SERVIDOR
// =========================================

app.listen(PORT, () => {
    console.log('=================================');
    console.log('TECH EDUCA - SERVIDOR INICIADO');
    console.log(`Acesse: http://localhost:${PORT}`);
    console.log('=================================');
});
