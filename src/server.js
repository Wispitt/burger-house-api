import 'dotenv/config';

import app from './app.js';
import './database/index.js';

const port = process.env.PORT || 3001;

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${port}`);
});