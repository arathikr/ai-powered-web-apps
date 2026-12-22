import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

// const client = new OpenAI({
//    apiKey: process.env.OPENAI_API_KEY,
//    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
// });

const client = new OpenAI({
   apiKey: process.env.GROQ_API_KEY,
   baseURL: 'https://api.groq.com/openai/v1',
});

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

// app.get('/', (req: Request, res: Response) => {
//    res.send(process.env.OPENAI_API_KEY);
// });

app.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello World!' });
});

app.post('/app/chat', async (req: Request, res: Response) => {
   //  const { prompt } = req.body;
   //  const response = await client.responses.create({

   //     model: 'gemini-3.8-flash',
   //     input: prompt,
   //     temperature: 0.2,
   //     max_output_tokens: 100,
   //  });
   //  res.json({ message: response.output_text });

   const { prompt } = req.body;

   const response = await client.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages: [
         {
            role: 'user',
            content: prompt,
         },
      ],
      temperature: 0.2,
      max_completion_tokens: 100,
   });

   res.json({
      message: response.choices[0]?.message?.content,
   });
});

app.listen(port, () => {
   console.log(`Server is running on http://localhost:${port}`);
});
