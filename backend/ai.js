const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.CEREBRAS_API_KEY,
  baseURL: process.env.CEREBRAS_BASE_URL,
});

async function askAI(userMessage) {
  const response = await client.chat.completions.create({
    model: "gpt-oss-120b",

    messages: [
      {
        role: "system",
        content: "You are a helpful assistant.",
      },
      {
        role: "user",
        content: userMessage,
      },
    ],

    temperature: 1,
    reasoning_effort: "high",
  });

  return response.choices[0].message.content;
}
async function streamAI(userMessage) {
  const stream = await client.chat.completions.create({
    model: "gpt-oss-120b",

    messages: [
      {
        role: "system",
        content: "You are a helpful assistant.",
      },
      {
        role: "user",
        content: userMessage,
      },
    ],

    stream: true,
  });

  return stream;
}

module.exports = {
  askAI,
  streamAI,
};