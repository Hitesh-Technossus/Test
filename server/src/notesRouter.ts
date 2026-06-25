import { Router, Request, Response } from 'express';
import * as store from './store';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.status(200).json(store.getAllNotes());
});

router.get('/:id', (req: Request, res: Response) => {
  const note = store.getNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(200).json(note);
});

router.post('/', (req: Request, res: Response) => {
  const { title, content } = req.body;
  const note = store.createNote(title, content);
  res.status(201).json(note);
});

router.put('/:id', (req: Request, res: Response) => {
  const { title, content } = req.body;
  const note = store.updateNote(req.params.id, title, content);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(200).json(note);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = store.deleteNote(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(204).send();
});

export default router;
