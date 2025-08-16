import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/ping', (_req, res) => {
  res.send('PONG!');
});

export default app;