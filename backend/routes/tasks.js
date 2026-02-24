const express = require('express'); 
const Task = require('../models/Task');
const authMiddleware = require('../middleware/auth');

const router = express.Router();


router.post('/', authMiddleware, async (req, res) => {

    try{
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: 'Title is required'
            });
        }

        const task = new Task({ 
            title,
            description,
            user: req.user._id
        });

        await task.save();

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});


router.get('/', authMiddleware, async (req, res) => {

    try {
        const { search, status } = req.query;

        let filter = { user: req.user._id };

        if (search) {
            filter.title = { $regex: search, $options: 'i' };
        }

        if (status) {
            filter.status = status;
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});



router.put('/:id', authMiddleware, async (req, res) => {

    try {
        const task = await Task.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });
        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;

        await task.save();

        res.status(200).json({
            message: "task updated",
            task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});


router.delete('/:id', authMiddleware, async (req, res) => {
    
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: "Task Deleted"
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});

module.exports = router;
       