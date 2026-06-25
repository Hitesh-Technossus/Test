import express from 'express';
import cors from 'cors';
import notesRouter from './notesRouter';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
  })
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/notes', notesRouter);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
