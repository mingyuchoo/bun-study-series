import Anthropic from "@anthropic-ai/sdk";

// Load environment variable
const apiKey = process.env.ANTHROPIC_API_KEY;

// Validate API key
if (!apiKey) {
    throw new Error("Missing ANTHROPIC_API_KEY environment variable. Please set it in your .env file.");
}

const client = new Anthropic({
    apiKey,
});

async function runChatApp() {
    console.log("Starting Claude Haiku Chat App...\n");
    console.log("=========================================");
    console.log("Claude Haiku 채팅 앱에 오신 것을 환영합니다!");
    console.log("=========================================\n");

    // Initialize conversation history
    const messages: Anthropic.MessageParam[] = [];

    // Define conversation turns
    const userMessages = [
        "안녕하세요! 당신은 누구인가요?",
        "TypeScript에 대해 간단히 설명해주세요.",
        "TypeScript의 주요 장점은 무엇인가요?",
        "Bun 런타임에 대해서도 알려주세요."
    ];

    // Process each turn
    for (let i = 0; i < userMessages.length; i++) {
        const userMessage = userMessages[i];

        // Add user message to history
        messages.push({
            role: "user",
            content: userMessage
        });

        console.log(`\n👤 사용자: ${userMessage}\n`);

        try {
            // Get streaming response from Claude Haiku
            const stream = await client.messages.stream({
                model: "claude-3-5-haiku-20241022",
                max_tokens: 1024,
                messages: messages,
                system: "당신은 친절하고 도움이 되는 AI 어시스턴트입니다. 한국어로 답변해주세요.",
            });

            process.stdout.write("🤖 Claude Haiku: ");
            let fullResponse = "";

            // Stream the response
            for await (const chunk of stream) {
                if (chunk.type === "content_block_delta" &&
                    chunk.delta.type === "text_delta") {
                    const text = chunk.delta.text;
                    fullResponse += text;
                    process.stdout.write(text);
                }
            }

            process.stdout.write("\n");

            // Add assistant's response to history
            if (fullResponse) {
                messages.push({
                    role: "assistant",
                    content: fullResponse
                });
            }

            // Add a separator between turns
            if (i < userMessages.length - 1) {
                console.log("\n" + "-".repeat(50));
            }

        } catch (error) {
            console.error("\n❌ 오류 발생:", error);
            break;
        }
    }

    console.log("\n\n=========================================");
    console.log("채팅 완료! 대화를 마칩니다.");
    console.log("=========================================");
}

// Main execution
runChatApp().catch(error => {
    console.error("치명적 오류:", error);
    process.exit(1);
});
