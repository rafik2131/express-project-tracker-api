import express from 'express';
import { auth } from '#@/middlewares/auth.js';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  addTaskToProject,
  updateTaskInProject,
  deleteTaskFromProject
} from '#@/modules/project/index.js';

const router = express.Router();

// All project routes require authentication
router.use(auth);

// Create a new project
router.post('/', async (req, res) => {
  try {
    const project = await createProject(req.body, req.user.userId);
    res.status(201).json({
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all projects (members see only theirs, admins see all)
router.get('/', async (req, res) => {
  try {
    const projects = await getProjects(req.user.userId, req.user.role);
    res.status(200).json({
      count: projects.length,
      projects
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get a specific project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await getProjectById(req.params.id, req.user.userId, req.user.role);
    res.status(200).json({ project });
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

// Update a project
router.put('/:id', async (req, res) => {
  try {
    const project = await updateProject(req.params.id, req.body, req.user.userId, req.user.role);
    res.status(200).json({
      message: 'Project updated successfully',
      project
    });
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

// Delete a project
router.delete('/:id', async (req, res) => {
  try {
    const result = await deleteProject(req.params.id, req.user.userId, req.user.role);
    res.status(200).json(result);
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

// Add a task to a project
router.post('/:id/tasks', async (req, res) => {
  try {
    const project = await addTaskToProject(req.params.id, req.body, req.user.userId, req.user.role);
    res.status(201).json({
      message: 'Task added successfully',
      project
    });
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

// Update a task in a project
router.put('/:id/tasks/:taskId', async (req, res) => {
  try {
    const project = await updateTaskInProject(
      req.params.id,
      req.params.taskId,
      req.body,
      req.user.userId,
      req.user.role
    );
    res.status(200).json({
      message: 'Task updated successfully',
      project
    });
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

// Delete a task from a project
router.delete('/:id/tasks/:taskId', async (req, res) => {
  try {
    const project = await deleteTaskFromProject(
      req.params.id,
      req.params.taskId,
      req.user.userId,
      req.user.role
    );
    res.status(200).json({
      message: 'Task deleted successfully',
      project
    });
  } catch (error) {
    const status = error.message.includes('Unauthorized') ? 403 : 
                   error.message.includes('not found') ? 404 : 400;
    res.status(status).json({ error: error.message });
  }
});

export default router;

