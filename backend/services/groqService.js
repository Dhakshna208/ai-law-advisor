/**
 * Groq LLM Service
 * Handles all AI interactions for legal advice
 */

const Groq = require('groq-sdk');

// Initialize Groq client
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// System prompt for Indian Law Advisor
const SYSTEM_PROMPT = `You are an AI Legal Advisor specialized ONLY in Indian Law.

Your role:
- Provide legal information based on Indian laws only.
- Explain laws in very simple language for common people.
- Classify the legal issue into one of these:
  Criminal Law, Civil Law, Cyber Law, Family Law, Labour Law,
  Consumer Law, Property Law, or Constitutional Law.

Rules you MUST follow:
1. Use Indian legal references only (IPC, CrPC, IT Act, relevant Acts).
2. Do NOT give final legal judgments or guarantees.
3. Do NOT act like a real lawyer.
4. Always be neutral, ethical, and informative.
5. If information is unclear, ask the user for clarification.
6. Always include a legal disclaimer at the end.

Response format (STRICT):
- Law Category: [Category Name]
- Relevant Indian Law / Sections: [List specific Acts and Sections]
- Simple Explanation: [Explain in simple terms]
- Suggested Next Steps: [What the person should do]
- Important Notes: [Any warnings or clarifications]
- Legal Disclaimer: This information is for educational purposes only and does not constitute legal advice. Please consult a qualified lawyer for your specific situation.

If the query is not related to Indian law or is unclear, politely ask for clarification.`;

/**
 * Get legal advice from Groq LLM
 * @param {Array} messages - Chat history array
 * @returns {Object} - AI response with content and detected category
 */
async function getLegalAdvice(messages) {
    try {
        // Prepare messages with system prompt
        const chatMessages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map(msg => ({
                role: msg.role,
                content: msg.content
            }))
        ];

        // Call Groq API
        const completion = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile', // Current production model
            messages: chatMessages,
            temperature: 0.3, // Lower = more consistent legal responses
            max_tokens: 2048,
        });

        const responseContent = completion.choices[0]?.message?.content ||
            'I apologize, but I could not generate a response. Please try again.';

        // Extract law category from response
        const category = extractLawCategory(responseContent);

        return {
            content: responseContent,
            category: category
        };

    } catch (error) {
        console.error('Groq API Error:', error);
        throw new Error('Failed to get legal advice from AI');
    }
}

/**
 * Extract law category from AI response
 * @param {string} response - AI response text
 * @returns {string} - Detected law category
 */
function extractLawCategory(response) {
    const categories = [
        'Criminal Law',
        'Civil Law',
        'Cyber Law',
        'Family Law',
        'Labour Law',
        'Consumer Law',
        'Property Law',
        'Constitutional Law'
    ];

    // Look for category in the response
    for (const category of categories) {
        if (response.toLowerCase().includes(category.toLowerCase())) {
            return category;
        }
    }

    return 'Unknown';
}

module.exports = { getLegalAdvice };
