import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import petRoute from './routes/petRoute.js';
import servicoRoute from './routes/servicoRoute.js';
import agendamentoRoute from './routes/agendamentoRoute.js';
import usuarioRoute from './routes/usuarioRoute.js';
import contatoRoute from './routes/contatoRoute.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/pets', petRoute);
app.use('/servicos', servicoRoute);
app.use('/agendamentos', agendamentoRoute);
app.use('/usuarios', usuarioRoute);
app.use('/contato', contatoRoute);

app.listen(3000, () => {
    console.log('Executando na porta 3000');
});