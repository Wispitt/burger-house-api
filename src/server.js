import './config/dns.js';
import 'dotenv/config';

import app from './app.js';
import database from './database/index.js';

const port = process.env.PORT || 3001;

async function startServer() {
    try {
        console.log('Conectando ao MongoDB...');
        await database.mongo();

        console.log('Conectando ao PostgreSQL...');
        await database.connection.authenticate();

        app.listen(port, '0.0.0.0', () => {
            console.log(`Servidor rodando na porta ${port}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
        process.exit(1);
    }
}

startServer();