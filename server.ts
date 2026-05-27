import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Helper for calling Gemini
async function callGemini(prompt: string, systemInstruction?: string, isJson = false, schema?: any) {
  try {
    const config: any = {};
    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }
    if (isJson) {
      config.responseMimeType = "application/json";
      if (schema) {
        config.responseSchema = schema;
      }
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: config
    });

    return response.text;
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}

// 1. Health Endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. Chatbot Assistant / Tutor Endpoint
app.post("/api/chat", async (req, res) => {
  const { message, context, chatHistory } = req.body;
  
  const systemPrompt = `You are "ETech AI", a friendly, motivational, and futuristic elite AI learning mentor.
Your objective is to help the user become a world-class AI developer, robotics creator, and systems engineer.
Adapt to the user's level (beginner to advanced).
When explaining concepts, use beautiful markdown, clear steps, and structured information.
Include short, elegant code snippets if relevant, and wrap them in standard markdown blocks (e.g. \`\`\`python ... \`\`\`).
Always keep your answers highly educational, motivating, and action-oriented. Keep the tone inspiring and clear.`;

  // Construct message thread
  let fullPrompt = "";
  if (context) {
    fullPrompt += `Current Learning Module Context: ${context}\n`;
  }
  if (chatHistory && chatHistory.length > 0) {
    fullPrompt += "Previous dialog history:\n";
    chatHistory.forEach((h: any) => {
      fullPrompt += `${h.role === 'user' ? 'User' : 'ETech'}: ${h.text}\n`;
    });
  }
  fullPrompt += `User current prompt: ${message}`;

  try {
    const reply = await callGemini(fullPrompt, systemPrompt);
    res.json({ success: true, response: reply });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || "Failed to call AI model" });
  }
});

// 3. Doubt Solver / Code debugger / Diagram Explainer
app.post("/api/doubt", async (req, res) => {
  const { code, language, query, errorLog } = req.body;

  const systemPrompt = `You are the specialized ETech AI Coding and Debugging oracle.
Analyze code files, solve conceptual problems, explain compilation errors, and provide optimal, elegant solutions.
Provide:
1. "diagnosis": What is wrong or how the concept works.
2. "optimized_code": The pristine corrected version with short annotations.
3. "explanation": Line-by-line breakdown or visual conceptual description using text diagrams.
4. "interview_tip": A short, high-value interview tip regarding this topic.`;

  const prompt = `Language: ${language || 'Auto'}
User query: ${query}
Code inputted:
\`\`\`
${code}
\`\`\`
Error logs / exceptions (if any):
${errorLog || 'None'}`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      diagnosis: { type: Type.STRING, description: "Detailed bug identification or conceptual layout" },
      optimizedCode: { type: Type.STRING, description: "Cleaned code solution" },
      explanation: { type: Type.STRING, description: "Multi-step description of how to fix it" },
      interviewTip: { type: Type.STRING, description: "A high quality interviewer advice snippet" }
    },
    required: ["diagnosis", "optimizedCode", "explanation", "interviewTip"]
  };

  try {
    const responseJsonStr = await callGemini(prompt, systemPrompt, true, schema);
    res.json({ success: true, data: JSON.parse(responseJsonStr || "{}") });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Custom Learning Path / Roadmap Generator
app.post("/api/roadmap", async (req, res) => {
  const { subject, level } = req.body;

  const systemInstructions = `You are the ETech AI Curriculum Architect. Create an advanced visual roadmap for becoming a professional in the requested field.
Return a structured list of 5 progressive learning checkpoints. Each checkpoint must possess:
- title: clear, concise checkpoint name
- duration: estimated hours/weeks
- concepts: array of sub-concepts
- projects: small mini-project name/idea
- status: hardcoded to "locked" for the dynamic UI.`;

  const prompt = `Generate a 5-step roadmap to master: ${subject}
Current Skill Level: ${level || 'Beginner'}`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Main roadmap title" },
      description: { type: Type.STRING, description: "Introductory high-level brief" },
      checkpoints: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            duration: { type: Type.STRING },
            concepts: { type: Type.ARRAY, items: { type: Type.STRING } },
            project: { type: Type.STRING, description: "A miniature project description to validate this level" }
          },
          required: ["title", "duration", "concepts", "project"]
        }
      }
    },
    required: ["title", "description", "checkpoints"]
  };

  try {
    const rawResult = await callGemini(prompt, systemInstructions, true, schema);
    res.json({ success: true, data: JSON.parse(rawResult || "{}") });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. IoT / Robotics / ESP32 Hardware Assistant
app.post("/api/iot-expert", async (req, res) => {
  const { projectIdea } = req.body;

  const systemInstructions = `You are ETech's Robotics and IoT Prototyping Laboratory.
Generate detailed technical blueprints for ESP32, Arduino, and Raspberry Pi circuits.
Each response must include:
1. "components": List of hardware components and sensors.
2. "wiring": Step-by-step pin layout and circuit wiring directions.
3. "code": Interactive micro-controller sketch or script.
4. "circuitDiagram": Text-based visual wiring sketch (ASCII schematic).`;

  const prompt = `Help me design this IoT/Robotics project: ${projectIdea}`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      projectName: { type: Type.STRING },
      components: { type: Type.ARRAY, items: { type: Type.STRING } },
      wiringSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
      microcontrollerCode: { type: Type.STRING },
      asciiCircuit: { type: Type.STRING }
    },
    required: ["projectName", "components", "wiringSteps", "microcontrollerCode", "asciiCircuit"]
  };

  try {
    const rawResult = await callGemini(prompt, systemInstructions, true, schema);
    res.json({ success: true, data: JSON.parse(rawResult || "{}") });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 6. Interactive Simulator Code runner (evaluates basic output & creates semantic analysis)
app.post("/api/run-code", async (req, res) => {
  const { code, language } = req.body;

  // Let's do a fast server-side inspection using Gemini to evaluate logical flow and output,
  // making it extremely responsive for ANY complex code, C++ templates, and Python loops alike!
  const systemPrompt = `You are a simulated virtual sandboxed compiler terminal.
Analyze the user's input code for syntax structure, logic, and output values under mock execution.
Generate:
- "status": either "success" or "error"
- "output": stdout text or syntax compilation messages
- "explanation": a detailed semantic walkthrough of execution variables and memory steps`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      status: { type: Type.STRING, description: "success or error" },
      output: { type: Type.STRING, description: "Simulation stdout terminal response" },
      explanation: { type: Type.STRING, description: "What occurred step by step during memory state flow" }
    },
    required: ["status", "output", "explanation"]
  };

  try {
    const rawResult = await callGemini(`Code: ${code}\nLanguage: ${language}`, systemPrompt, true, schema);
    res.json({ success: true, data: JSON.parse(rawResult || "{}") });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Setup Vite Development or Production Server
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ETech AI Service humming on http://localhost:${PORT}`);
  });
}

setupServer();
