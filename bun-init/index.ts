import { AzureOpenAI } from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

// Load environment variables
const apiKey = process.env.AZURE_OPENAI_API_KEY;
const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;
const apiVersion = process.env.AZURE_OPENAI_API_VERSION;

// Validate required environment variables
if (!apiKey || !endpoint || !deployment || !apiVersion) {
    throw new Error("Missing required environment variables. Please check your .env file.");
}

const client = new AzureOpenAI({
    endpoint,
    apiKey,
    apiVersion
});

async function runMultiTurnConversation() {
    console.log("Starting multi-turn conversation...\n");

    // Initialize conversation history with system message
    const messages: ChatCompletionMessageParam[] = [
        { role: "system", content: "You are a helpful assistant named Agent37." }
    ];

    // Define conversation turns
    const userMessages = [
        "Hi Agent37, what's your name?",
        "Can you help me understand what TypeScript is?",
        "What are the main benefits of using it?"
    ];

    // Process each turn
    for (const userMessage of userMessages) {
        // Add user message to history
        messages.push({ role: "user", content: userMessage });
        console.log(`User: ${userMessage}`);

        // Get streaming response from Azure OpenAI
        const response = await client.chat.completions.create({
            messages,
            model: deployment as string,
            stream: true,
            max_tokens: 4096,
            temperature: 1,
            top_p: 1
        });

        // Stream and collect assistant's response
        process.stdout.write("Assistant: ");
        let fullResponse = "";

        for await (const part of response) {
            const content = part.choices[0]?.delta?.content || "";
            fullResponse += content;
            process.stdout.write(content);
        }

        process.stdout.write("\n\n");

        // Add complete assistant response to history
        if (fullResponse) {
            messages.push({ role: "assistant", content: fullResponse });
        }
    }

    console.log("Conversation completed!");
}

// Main execution
runMultiTurnConversation().catch(error => {
    console.error("An error occurred:", error);
});
