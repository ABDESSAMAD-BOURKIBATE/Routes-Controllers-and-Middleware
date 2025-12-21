import { Router } from 'express';
import { createProject, listProjects, getProject, updateProject, deleteProject } from './services/index.js';
import { auth } from '#@/middlewares/auth.js';

const router = Router();

// All project routes require authentication
router.use(auth);

router.post('/projects', async (req, res, next) => {
  try {
    const result = await createProject(req.body || {}, req.user.id);
    res.status(201).json({ message: 'Project created', project: result });
  } catch (err) {
    err.status = 400;
    next(err);
  }
});

router.get('/projects', async (req, res, next) => {
  try {
    const result = await listProjects(req.user.id, req.user.role);
    res.json({ projects: result });
  } catch (err) {
    next(err);
  }
});

router.get('/projects/:id', async (req, res, next) => {
  try {
    const result = await getProject(req.params.id, req.user.id, req.user.role);
    if (!result) return res.status(404).json({ message: 'Project not found' });
    res.json({ project: result });
  } catch (err) {
    next(err);
  }
});

router.put('/projects/:id', async (req, res, next) => {
  try {
    const result = await updateProject(req.params.id, req.user.id, req.user.role, req.body || {});
    if (!result) return res.status(404).json({ message: 'Project not found or not allowed' });
    res.json({ message: 'Project updated', project: result });
  } catch (err) {
    err.status = 400;
    next(err);
  }
});

router.delete('/projects/:id', async (req, res, next) => {
  try {
    const ok = await deleteProject(req.params.id, req.user.id, req.user.role);
    if (!ok) return res.status(404).json({ message: 'Project not found or not allowed' });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
