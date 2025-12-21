const express = require('express');
const tasksController = require('../controllers/tasksController');
const { validateCreateTask, validateUpdateTask } = require('../middleware/validateTask');

const router = express.Router();

router.get('/', tasksController.getTasks);
router.get('/:id', tasksController.getTask);
router.post('/', validateCreateTask, tasksController.createTask);
router.put('/:id', validateUpdateTask, tasksController.updateTask);
router.delete('/:id', tasksController.deleteTask);

module.exports = router;
