import { Course } from "./types";

export const coursesData: Course[] = [
  {
    id: "python-basics",
    title: "Python Systems Automation",
    description: "Master modern scripting, procedural automation, and data pipeline fundamentals.",
    iconName: "Terminal",
    difficulty: "Beginner",
    lessons: [
      {
        id: "py-01",
        title: "Introduction to Dynamic Typing & Lists",
        difficulty: "Beginner",
        duration: "15 mins",
        concepts: ["Dynamic vs Static typing", "List Comprehension", "Slice syntax"],
        markdownContent: `### Understanding Python Typing & Lists

Python is a **dynamically-typed** language. You do not declare variable types explicitly; instead, the interpreter determines them at runtime.

A powerful feature of Python arrays is the **List Comprehension**, which offers a shorter, highly readable syntax for creating arrays based on existing lists.

#### Core Syntax: List Comprehension
\`\`\`python
# Inline list builder style
squares = [x**2 for x in range(10) if x % 2 == 0]
print(squares) # Output: [0, 4, 16, 36, 64]
\`\`\`

Let's examine how index slicing works:
- \`arr[start:stop:step]\` lets you query subranges very elegantly.
`,
        codeExample: `# Test slice manipulation in Python
cities = ["Tokyo", "San Francisco", "Austin", "Berlin", "London"]

# Slice from index 1 to 4 with a step of 2
sub_cities = cities[1:4:2]
print("Sliced:", sub_cities)

# List Comprehension example
upper_cities = [c.upper() for c in cities if len(c) > 5]
print("Filtered long names:", upper_cities)
`,
        codeLanguage: "python",
        quiz: {
          question: "What is the output of the list comprehension: [x * 2 for x in [1, 2, 3] if x > 1]?",
          options: ["[2, 4, 6]", "[4, 6]", "[2, 4]", "[6]"],
          answerIndex: 1,
          explanation: "The filter 'if x > 1' only passes values 2 and 3. Then, multiplying them by 2 yields 4 and 6 respectively."
        },
        miniProject: {
          title: "URL Slug Generator",
          description: "Write a script that parses a human title, strips non-alphabetic characters, and joins them with hyphens.",
          starterCode: `def slugify(title):
    # Todo: Convert to lowercase, remove spaces, return hyphen joined string
    tokens = title.lower().split()
    return "-".join(tokens)

print(slugify("ETech AI Platform Launch 2026"))
`,
          language: "python"
        }
      },
      {
        id: "py-02",
        title: "Object Oriented Design & Decorators",
        difficulty: "Intermediate",
        duration: "25 mins",
        concepts: ["Class definitions", "dunder methods", "Python Decorator design"],
        markdownContent: `### Object-Oriented Design & Decorators

Decorators allow you to **wrap function execution** to modify behavior dynamically without altering the core function.

#### Decorator Structure:
\`\`\`python
def log_execution(func):
    def wrapper(*args, **kwargs):
        print(f"Executing {func.__name__}...")
        return func(*args, **kwargs)
    return wrapper
\`\`\`
`,
        codeExample: `def log_execution(func):
    def wrapper(*args, **kwargs):
        print("[System Info] Triggering security check...")
        return func(*args, **kwargs)
    return wrapper

class RobotCore:
    def __init__(self, name):
        self.name = name

    @log_execution
    def boot_sequence(self):
        print(f"System loaded. Core {self.name} is now online.")

core = RobotCore("Artemis-3")
core.boot_sequence()
`,
        codeLanguage: "python",
        quiz: {
          question: "What does are decorator fundamentally do in Python?",
          options: [
            "It turns a class into a dictionary",
            "It wraps a function or class to intercept and modify its runtime behavior",
            "It optimizes garbage collection memory limits",
            "It compiles Python to assembly C code"
          ],
          answerIndex: 1,
          explanation: "Decorators are wrapper functions that execute custom outer tasks before or after invoking the wrapped callable."
        }
      }
    ]
  },
  {
    id: "cpp-systems",
    title: "C++ High Performance Systems",
    description: "Deep dive into memory allocation, pointers, references, templates, and STL libraries.",
    iconName: "Cpu",
    difficulty: "Advanced",
    lessons: [
      {
        id: "cpp-01",
        title: "Pointers, References & Heap Management",
        difficulty: "Advanced",
        duration: "30 mins",
        concepts: ["Memory Addresses", "Pointer Dereferencing", "Heap vs Stack allocation"],
        markdownContent: `### Memory Model of C++

C++ gives you exact control over hardware memory layout.

#### Stack vs Heap
- **Stack**: Automatically allocated and cleared when out of scope. Extremely fast access.
- **Heap**: Explicitly allocated using \`new\` and must be manually cleared using \`delete\` to prevent costly memory leaks.

\`\`\`cpp
int* ptr = new int(42); // allocated on heap
std::cout << *ptr;      // outputs value 42
delete ptr;             // free memory!
\`\`\`
`,
        codeExample: `#include <iostream>

int main() {
    int value = 403;
    int* ptr = &value; // Storing memory address of value

    std::cout << "Original Value: " << value << std::endl;
    std::cout << "Memory Address: " << ptr << std::endl;
    std::cout << "Dereferenced Pointer: " << *ptr << std::endl;

    // Direct modification via pointer
    *ptr = 2026;
    std::cout << "Modified Value: " << value << std::endl;
    return 0;
}
`,
        codeLanguage: "cpp",
        quiz: {
          question: "What operator is used to extract the memory address of an existing variable in C++?",
          options: ["*", "->", "&", "&&"],
          answerIndex: 2,
          explanation: "The address-of operator (&) extracts the memory address of a stack variable, whereas pointer (*) dereferences memory."
        }
      }
    ]
  },
  {
    id: "ai-ml-science",
    title: "AI & Deep Learning Mastery",
    description: "Build neural network layers, formulate loss equations, and master transformer pipelines.",
    iconName: "BrainCircuits",
    difficulty: "Advanced",
    lessons: [
      {
        id: "ai-01",
        title: "Understanding Self-Attention in Transformers",
        difficulty: "Advanced",
        duration: "40 mins",
        concepts: ["Attention formula", "Key Value Matrix", "Softmax scoring"],
        markdownContent: `### Transformer Self-Attention mechanism

The core engine of modern Large Language Models (LLMs) like Gemini and GPT is the **Self-Attention Mechanism**.

Attention determines how much focus a token places on every other token when calculating representations.

#### Core Mathematical Formula:
$$Attention(Q, K, V) = softmax(\\frac{QK^T}{\\sqrt{d_k}})V$$

Where:
- $Q$ = Query Matrix
- $K$ = Key Matrix
- $V$ = Value Matrix
- $d_k$ = Dimensionality of the keys
`,
        codeExample: `# Simple demonstration of vector similarity as a precursor to multi-head self-attention
import numpy as np

# Mock query and keys vectors for word "ETech"
query = np.array([0.1, 0.9, 0.4])
keys = np.array([
    [0.1, 0.8, 0.3],     # Similar token
    [0.9, 0.1, 0.2],     # Dissimilar token
    [0.2, 0.85, 0.4]     # Very similar token
])

# Compute dot product scores
scores = np.dot(keys, query)

# Apply softmax mapping to build probabilities
prob_weights = np.exp(scores) / np.sum(np.exp(scores))

print("Similarity Scores:", scores)
print("Attention Weights (%):", np.round(prob_weights * 100, 2))
`,
        codeLanguage: "python",
        quiz: {
          question: "Why is the dot-product scaled by the square-root of key dimension (d_k) in transformers?",
          options: [
            "To prevent the dot product values from swelling, which would cause softmax gradients to vanish",
            "To speed up matrix multiplication loops",
            "To compress the dataset size",
            "To match the number of output neuron weights"
          ],
          answerIndex: 0,
          explanation: "For large dimensionality, dot products grow large in magnitude, pushing softmax functions into areas with extremely small gradients. Dividing by the sqrt(d_k) preserves clean gradient backpropagation dynamics."
        }
      }
    ]
  },
  {
    id: "robotics-iot",
    title: "IoT & Robotics Systems",
    description: "Interface ESP32 microcontrollers, program autonomous robotics logic, and read sensor pins.",
    iconName: "Cpu",
    difficulty: "Intermediate",
    lessons: [
      {
        id: "rob-01",
        title: "ESP32 Real-time GPIO & WebServer Setup",
        difficulty: "Intermediate",
        duration: "20 mins",
        concepts: ["GPIO Pins", "Web Server protocols", "Pulse Width Modulation"],
        markdownContent: `### Prototyping on the ESP32

The **ESP32** is a highly capable dual-core microcontroller equipped with built-in Wi-Fi and Bluetooth, making it perfect for custom IoT, robotics control, and home automation.

In this lesson, we build a **local REST WebServer** that triggers an active motor or buzzer when we send HTTP requests.

#### HW Connections needed:
- Led Pin: Connected to Pin D2 (utilizes built-in LED) with a 220-ohm resistor.
- Power: USB connected or 5V rail.
`,
        codeExample: `// ESP32 Web Server Controller
#include <WiFi.h>
#include <WebServer.h>

const char* ssid = "ETech-Lab-Network";
const char* password = "AutomationCoreAlpha";

WebServer server(80);
const int motorPin = 2; // Connected to LED / Transistor on Pin D2

void handleRoot() {
  server.send(200, "text/plain", "ETech ESP32 Operational Command Node!");
}

void triggerActuator() {
  digitalWrite(motorPin, HIGH);
  server.send(200, "text/plain", "Actuator Core Status: ENGAGED");
}

void haltActuator() {
  digitalWrite(motorPin, LOW);
  server.send(200, "text/plain", "Actuator Core Status: HALTED");
}

void setup() {
  pinMode(motorPin, OUTPUT);
  Serial.begin(115200);
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.print("Access Granted. IP: ");
  Serial.println(WiFi.localIP());
  
  server.on("/", handleRoot);
  server.on("/engage", triggerActuator);
  server.on("/halt", haltActuator);
  server.begin();
}

void loop() {
  server.handleClient();
}
`,
        codeLanguage: "cpp",
        quiz: {
          question: "What is the utility of calling server.handleClient() inside the loop() function?",
          options: [
            "It configures a new serial communication channel",
            "It listens for and processes active client web requests in a non-blocking loop",
            "It deletes dead client sockets from flash memory",
            "It forces a hardware restart every 5 seconds"
          ],
          answerIndex: 1,
          explanation: "handleClient() serves as the polling trigger for the ESP32 WebServer library, picking up active incoming browser connections and launching matching handlers."
        }
      }
    ]
  }
];
