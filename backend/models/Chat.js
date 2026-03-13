/**
 * Chat Model - Stores conversation history
 * Each document contains a full conversation with messages
 */

const mongoose = require('mongoose');

// Single message schema (user or assistant)
const messageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Chat session schema (contains multiple messages)
const chatSchema = new mongoose.Schema({
    sessionId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        default: 'New Legal Query'
    },
    messages: [messageSchema],
    lawCategory: {
        type: String,
        enum: [
            'Criminal Law',
            'Civil Law',
            'Cyber Law',
            'Family Law',
            'Labour Law',
            'Consumer Law',
            'Property Law',
            'Constitutional Law',
            'Unknown'
        ],
        default: 'Unknown'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
chatSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

module.exports = mongoose.model('Chat', chatSchema);
