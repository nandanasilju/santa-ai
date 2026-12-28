# 🎅 Santa AI – Your Magical Christmas Companion

A little Christmas magic, powered by AI! 🎄✨

Santa AI is a Christmas-themed AI chatbot built using Python, FastAPI, and Groq AI. It brings Santa to life through cheerful conversations, creative responses, and personalized Christmas gift recommendations.

## 🎄 Project Preview

### 🏠 Home Page

![Santa AI Home Page](screenshorts/santa-home.png)

### 💭 AI Thinking & Response

![Santa AI Thinking](screenshorts/thinking.png)

### 🎁 Christmas Gift Recommendations

![Gift Recommendations](screenshorts/gift_recomends.png)

## ✨ Features

- 🎅 **AI-Powered Chat:** Have interactive conversations with Santa.
- 🎁 **Gift Recommendations:** Get personalized Christmas gift suggestions.
- 🎄 **Festive Personality:** Enjoy cheerful and Christmas-themed responses.
- 💬 **Conversation Context:** Maintains context throughout a chat session.
- ⌨️ **Typing Indicator:** Visual feedback while Santa generates a response.
- 🌟 **Christmas-Themed Interface:** A festive dark UI with green, red, and golden accents.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend development |
| FastAPI | API development |
| Groq API | AI response generation |
| HTML | Frontend structure |
| CSS | Styling and UI design |
| JavaScript | Frontend functionality |
| Marked.js | Markdown rendering |
| DOMPurify | HTML sanitization |

## 📂 Project Structure

```text
santa-ai/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── screenshots/
│   ├── santa-home.png
│   ├── thinking.png
│   └── gift_recomends.png
│
├── main.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/nandanasilju/santa-ai.git
cd santa-ai
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.venv\Scripts\Activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Never upload your actual `.env` file or expose your API key.

### 5. Run the backend

```bash
uvicorn main:app --reload
```

The backend runs at:

`http://127.0.0.1:8000`

### 6. Launch the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

Keep the backend running in a separate terminal while using the application.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key required to access the Groq AI service |

## 🤖 AI Model

Santa AI uses the Groq API with the `openai/gpt-oss-20b` model to generate conversational responses.

## 🔮 Future Enhancements

- More interactive Christmas activities.
- Christmas-themed animations and sound effects.
- Improved conversational experiences.
- Public deployment for wider access.

## 👩‍💻 Author

**Nandana Silju**

- GitHub: [@nandanasilju](https://github.com/nandanasilju)
- LinkedIn: [nandana-silju](https://linkedin.com/in/nandana-silju)

---

Made with ❤️ and a little Christmas magic! 🎅🎄