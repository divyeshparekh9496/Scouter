# AZURE AR Interface

**AZURE** is a high-performance Augmented Reality (AR) interface simulator designed for object analysis, rarity scoring, and valuation. It mimics a futuristic "Neural Link" HUD powered by Google's Gemini Vision AI.

![AZURE Interface](https://images.unsplash.com/photo-1535378437327-10f279ad06e1?q=80&w=2670&auto=format&fit=crop)
*(Concept Art)*

## 🚀 Features

*   **Gemini Vision Integration**: Uses `gemini-2.0-flash-exp` to analyze images via camera or upload.
*   **Real-time Grounding**: Fetches real-world market values and data using Google Search Grounding.
*   **Neural Link Chat**: A conversational AI agent that remembers the context of the scanned object, featuring **Text-to-Speech (TTS)** output.
*   **Immersive HUD**:
    *   Sci-fi glassmorphism UI with drift/parallax effects.
    *   Dynamic rarity color coding (Common to Mythical).
    *   Scan logs (History) to review previous findings.
*   **Audio Feedback**: System status updates and AI voice responses.

## 🛠️ Tech Stack

*   **Frontend**: React 19, Tailwind CSS
*   **AI**: Google GenAI SDK (`@google/genai`)
*   **Icons**: Lucide React
*   **Build**: ESM (ES Modules) via Import Maps (No bundler required for dev)

## 📦 Setup & Usage

1.  **Clone the repository**
    ```bash
    git clone https://github.com/YOUR_USERNAME/azure-ar-interface.git
    cd azure-ar-interface
    ```

2.  **Environment Variable**
    This project requires a Google Gemini API Key.
    *   Get a key from [Google AI Studio](https://aistudio.google.com/).
    *   *Note: Since this is a client-side demo using ESM, the API key is expected to be injected into the environment or replaced in the code for local testing.*

3.  **Run Locally**
    Because this project uses ES Modules via `index.html`, you need a simple static server to run it (you cannot just open the HTML file directly due to CORS policies on modules).

    If you have Python installed:
    ```bash
    python3 -m http.server 8000
    ```
    Then open `http://localhost:8000` in your browser.

    Or using Node.js `http-server`:
    ```bash
    npx http-server .
    ```

## 🎮 Controls

*   **Top Left (+)**: Open the system menu (Camera / Upload).
*   **Bottom Left (Clock)**: View scan history.
*   **Bottom Right (Brain)**: Open the Neural Link chat assistant.
*   **Center**: Drag the HUD window to reposition it.

## 📄 License

MIT
