import 'dotenv/config';

import app from './app.js';
import database from './database/index.js';

const port = process.env.PORT || 3001;

async function startServer() {
    try {
        console.log('Iniciando conexão com MongoDB...');

        await database.mongo();

        console.log('MongoDB conectado com sucesso!');
        console.log('Iniciando conexão com PostgreSQL...');

        await database.connection.authenticate();

        console.log('PostgreSQL conectado com sucesso!');
        await database.mongo();

        app.listen(port, '0.0.0.0', () => {
            console.log(`Servidor rodando na porta ${port}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error.message);
        process.exit(1);
    }
}

startServer();