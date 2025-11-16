import { Router } from 'express';
import Todo from '../models/Todo';
import { requireAuth } from '../middlewares/auth';

const router = Router();
router.use(requireAuth);


router.post('/', async (req:any, res) => {
  const todo = await Todo.create({ ...req.body, user: req.user._id });
  res.json(todo);
});


router.get('/', async (req:any, res) => {
  const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(todos);
});


router.put('/:id', async (req:any, res) => {
  const todo = await Todo.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
  if (!todo) return res.status(404).json({ message: 'Not found' });
  res.json(todo);
});


router.delete('/:id', async (req:any, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!todo) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

export default router;
