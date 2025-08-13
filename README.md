# Ollama & Flask Chat Application Setup Guide

This guide walks you through installing Ollama on Windows, Linux, or macOS, pulling specific large language models (LLMs), running the Ollama server, and launching a Python Flask chat application.

## Prerequisites
- A computer running Windows, Linux, or macOS.
- Python 3.6+ installed (for the Flask application).
- Basic familiarity with terminal/command line usage.
- Internet connection for downloading Ollama and models.

---

## Step 1: Install Ollama

### Windows
1. **Download Ollama**:
   - Visit [ollama.com/download](https://ollama.com/download).
   - Download the Windows executable (`ollama-windows.exe`).
2. **Install**:
   - Double-click the downloaded `.exe` file.
   - Follow the on-screen prompts to install Ollama.
3. **Verify Installation**:
   - Open Command Prompt or PowerShell.
   - Run `ollama --version` to check if it’s installed correctly.

### Linux
1. **Install via Terminal**:
   - Open a terminal.
   - Run the following command:
     ```bash
     curl -fsSL https://ollama.com/install.sh | sh
     ```
   - This script downloads and installs Ollama automatically.
2. **Verify Installation**:
   - Run `ollama --version` to confirm it’s installed.

### macOS
1. **Download Ollama**:
   - Visit [ollama.com/download](https://ollama.com/download).
   - Download the macOS application (`.dmg` file).
2. **Install**:
   - Open the `.dmg` file.
   - Drag the `Ollama.app` to your `Applications` folder.
3. **Verify Installation**:
   - Open Terminal.
   - Run `ollama --version` to check the installation.

**Note**: Ensure Ollama is added to your system PATH (usually automatic on Windows/macOS; on Linux, you may need to restart your terminal).

---

## Step 2: Pull LLM Models

Ollama allows you to download models from its library. We’ll pull the following models, which are used in this application:
- `huihui_ai/deepseek-r1-abliterated:latest`
- `llama3`
- `gemma3:12b`

1. **Open Terminal/Command Prompt**:
   - Ensure Ollama is installed (from Step 1).
2. **Pull Models**:
   - Run these commands one by one:
     ```bash
     ollama pull huihui_ai/deepseek-r1-abliterated:latest
     ollama pull llama3
     ollama pull gemma3:12b
     ```
   - Each command downloads the specified model. The first run may take time depending on your internet speed.
3. **Verify Models**:
   - List installed models with:
     ```bash
     ollama list
     ```
   - You should see the models you just pulled in the output.

---

## Step 3: Run Ollama Server

Ollama must be running as a server to serve the Flask application’s API requests.

1. **Start the Ollama Server**:
   - In a terminal or Command Prompt, run:
     ```bash
     ollama serve
     ```
   - This starts the Ollama server at `http://127.0.0.1:11434` (default).
   - Keep this terminal window open while using the Flask app.
2. **Test the Server** (Optional):
   - In a new terminal, run:
     ```bash
     ollama run llama3 "Hello, world!"
     ```
   - If it responds, the server is working.

**Note**: On Windows, if `ollama serve` doesn’t work directly, ensure the Ollama service is running (check the system tray or Task Manager).

---

## Step 4: Run the Python Flask Application

### Set Up Python Environment
- Ensure Python is installed:
  ```bash
  python --version
  ```

- (Optional but recommended) Create and activate a virtual environment:

  **Linux/macOS**:
  ```bash
  python -m venv venv
  source venv/bin/activate
  ```

  **Windows**:
  ```bash
  python -m venv venv
  venv\Scripts\activate
  ```

### Install Required Dependencies
- Run the following command inside the project directory:
  ```bash
  pip install -r requirements.txt
  ```

### Run the Flask App
- Start the Flask server:
  ```bash
  python app.py
  ```
- The app starts in debug mode on `http://127.0.0.1:5000` by default.

- You’ll see output like:
  ```
  * Running on http://127.0.0.1:5000/ (Press CTRL+C to quit)
  ```

### Access the Chat Interface
- Open a web browser and go to:
  `http://127.0.0.1:5000`

- Use the interface to send messages, switch models (via the dropdown), and export chat history.

---

## Troubleshooting
- **Ollama Not Found**: Verify it’s installed and in your PATH (`echo $PATH` on Linux/macOS; `PATH` in Windows Command Prompt).
- **Model Pull Fails**: Check your internet connection and Ollama server status (`ollama serve` running).
- **Flask Errors**: Ensure all dependencies are installed and `app.py` is not running with errors.
- **Port Conflicts**: If `11434` or `5000` are in use, stop conflicting processes or modify the Flask app’s port (e.g., `app.run(debug=True, port=5001)`).

---

## Additional Notes
- **Changing Models**: The Flask app uses `llama3` by default. Switch models via the dropdown in the chat interface.
- **Hardware**: Larger models may require more RAM/GPU. Check [ollama.com/library](https://ollama.com/library) for requirements.
- **Stopping the Server**: Press `Ctrl+C` in the terminal to stop `ollama serve` or the Flask app.

Enjoy your local LLM-powered chat application!
