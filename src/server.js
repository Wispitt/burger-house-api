import 'dotenv/config';

import app from './app.js';
import database from './database/index.js';

const port = process.env.PORT || 3001;

async function startServer() {
    try {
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