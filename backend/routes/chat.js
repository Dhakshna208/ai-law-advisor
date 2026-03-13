/**
 * Chat Routes
 * Handles all chat-related API endpoints
 */

const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const { getLegalAdvice } = require('../services/groqService');
const { v4: uuidv4 } = require('uuid');

/**
 * POST /api/chat/message
 * Send a message and get AI legal advice
 */
router.post('/message', async (req, res) => {
    try {
        const { sessionId, message } = req.body;

        if (!message || message.trim() === '') {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Find or create chat session
        let chat = await Chat.findOne({ sessionId });

        if (!chat) {
            // Create new chat session
            chat = new Chat({
                sessionId: sessionId || uuidv4(),
                title: message.substring(0, 50) + '...', // First message as title
                messages: []
            });
        }

        // Add user message
        chat.messages.push({
            role: 'user',
            content: message
        });

        // Get AI response
        const aiResponse = await getLegalAdvice(chat.messages);

        // Add assistant message
        chat.messages.push({
            role: 'assistant',
            content: aiResponse.content
        });

        // Update law category
        if (aiResponse.category !== 'Unknown') {
            chat.lawCategory = aiResponse.category;
        }

        // Save to database
        await chat.save();

        res.json({
            sessionId: chat.sessionId,
            message: aiResponse.content,
            category: aiResponse.category
        });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ error: 'Failed to process message' });
    }
});

/**
 * GET /api/chat/history
 * Get all chat sessions (for sidebar)
 */
router.get('/history', async (req, res) => {
    try {
        const chats = await Chat.find()
            .select('sessionId title lawCategory createdAt updatedAt')
            .sort({ updatedAt: -1 })
            .limit(50);

        res.json(chats);
    } catch (error) {
        console.error('History error:', error);
        res.status(500).json({ error: 'Failed to fetch chat history' });
    }
});

/**
 * GET /api/chat/:sessionId
 * Get a specific chat session with all messages
 */
router.get('/:sessionId', async (req, res) => {
    try {
        const chat = await Chat.findOne({ sessionId: req.params.sessionId });

        if (!chat) {
            return res.status(404).json({ error: 'Chat not found' });
        }

        res.json(chat);
    } catch (error) {
        console.error('Get chat error:', error);
        res.status(500).json({ error: 'Failed to fetch chat' });
    }
});

/**
 * DELETE /api/chat/:sessionId
 * Delete a chat session
 */
router.delete('/:sessionId', async (req, res) => {
    try {
        await Chat.findOneAndDelete({ sessionId: req.params.sessionId });
        res.json({ message: 'Chat deleted successfully' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ error: 'Failed to delete chat' });
    }
});

module.exports = router;
