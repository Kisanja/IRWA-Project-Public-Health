# 🏥 Public Health Info AI

> A Multi-Agent AI Platform for Public Health Information Retrieval, Intelligent Report Generation, and Secure Health Data Assistance.

![Python](https://img.shields.io/badge/Python-3.11+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Framework-green)
![React](https://img.shields.io/badge/React-Vite-61DAFB)
![Ollama](https://img.shields.io/badge/Ollama-LLM-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

# 📖 Overview

Public Health Info AI is an intelligent multi-agent platform designed to help users retrieve trustworthy public health information, generate analytical health reports, and interact with an AI-powered assistant using natural language.

The platform combines **Artificial Intelligence**, **Natural Language Processing (NLP)**, **Local Large Language Models (LLMs)**, **Data Visualization**, and **Real-Time Public Health APIs** into a unified system.

Unlike traditional health information systems, this project separates responsibilities among multiple AI agents, allowing each agent to perform a specialized task while the Orchestrator coordinates communication between them.

---

# 🚀 Key Features

### 🔍 Intelligent Health Search
- Search public health information using natural language
- Smart search suggestions
- Trusted health resource links
- Real-world public health sources

### 📊 Report Generation
- Generate reports from free-text prompts
- Structured report generation
- Automatic chart creation
- HTML report generation
- PDF report generation

### 🤖 AI Chat Assistant
- Local LLM powered by Ollama
- Natural language conversations
- Health-related question answering
- Intelligent response generation

### 🔒 Security Agent
- User authentication
- Input validation
- Responsible AI filtering
- Sensitive data masking
- Data encryption
- Trusted URL allowlist validation

### 🧠 NLP-Based Query Understanding
- Disease extraction
- Country detection
- Date extraction
- Intent detection
- Query normalization
- Smart search suggestions

---

# 🏗 System Architecture

The system follows a **Multi-Agent Architecture**.

```
                React Frontend
                       │
                       ▼
             Orchestrator Agent
                       │
 ┌──────────────┬─────────────┬─────────────┬──────────────┐
 ▼              ▼             ▼             ▼
Security     Retrieval     Report        Chat
 Agent         Agent       Generator      Agent
                                   │
                                   ▼
                             Ollama LLM
                                   │
                                   ▼
                       External Public APIs
```

---

# 🤖 Multi-Agent System

## 1. Orchestrator Agent

Acts as the central controller.

Responsibilities

- Routes user requests
- Coordinates communication
- Calls appropriate agents
- Performs security pre/post checks
- Returns standardized responses

---

## 2. Security Agent

Provides security for the entire platform.

Responsibilities

- User Authentication
- Input Validation
- Responsible AI Filtering
- Sensitive Data Masking
- Data Encryption
- URL Allowlist Validation

---

## 3. Retrieval Agent

Responsible for retrieving trustworthy health information.

Responsibilities

- NLP Query Parsing
- Keyword Extraction
- Disease Detection
- Country Detection
- Date Extraction
- Search Suggestions
- Trusted Resource Retrieval

---

## 4. Report Generator Agent

Creates analytical reports.

Responsibilities

- Extract report parameters
- Retrieve public health data
- Generate charts
- Produce HTML reports
- Produce PDF reports

---

## 5. Chat Agent

Provides conversational AI.

Responsibilities

- Natural Language Conversation
- Local LLM Response Generation
- General Health Assistance
- Contextual Responses

---

# 🧠 Natural Language Processing (NLP)

The Retrieval Agent integrates NLP techniques to understand natural language queries.

Implemented NLP Features

- Query Parsing
- Keyword Extraction
- Intent Detection
- Disease Recognition
- Country Recognition
- Date Parsing
- Query Normalization
- Smart Suggestions

Example

Input

```
Generate a dengue report for Sri Lanka from January 2024 to March 2024
```

Extracted Information

```
Disease:
Dengue

Country:
Sri Lanka

Date Range:
2024-01-01
2024-03-31

Intent:
Report Generation
```

---

# 🤖 AI Integration

The system integrates a locally hosted Large Language Model using **Ollama**.

Current Model

```
llama3:instruct
```

Used For

- Natural language conversations
- Intelligent health assistance
- Context-aware responses

---

# 📊 Data Visualization

The Report Generator automatically creates

- Trend Charts
- Time-Series Graphs
- HTML Reports
- PDF Reports

---

# 🌍 External Data Sources

The platform retrieves information from trusted public health organizations.

- WHO
- disease.sh
- Our World in Data
- World Bank
- CDC
- ECDC
- PAHO

---

# 🛠 Technology Stack

## Frontend

- React
- Vite
- CSS
- JavaScript

## Backend

- FastAPI
- Python

## AI

- Ollama
- Llama 3
- NLP

## Visualization

- Matplotlib

## Report Generation

- HTML
- PDF

## Security

- Fernet Encryption
- Input Validation
- URL Allowlists

---

# 📂 Project Structure

```
backend/
│
├── orchestrator/
├── retrieval_agent/
├── report_generator/
├── security_agent/
├── chat_agent/
│
frontend/
│
├── src/
├── components/
├── pages/
├── styles/
│
README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/Kisanja/IRWA-Project-Public-Health.git
```

---

## Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate

pip install -r requirements.txt
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Run Ollama

```bash
ollama serve
```

Download the model

```bash
ollama pull llama3:instruct
```

---

## Start Agents

Run each service separately.

```
Security Agent

Retrieval Agent

Report Generator Agent

Chat Agent

Orchestrator
```

---

# 🔒 Security Features

✔ User Authentication

✔ Input Validation

✔ Responsible AI Filtering

✔ Sensitive Data Masking

✔ Encryption

✔ Trusted URL Validation

---

# 🎯 Future Improvements

- Fine-tuned Health LLM
- Medical Knowledge Graph
- Disease Forecasting
- Personalized Health Dashboard
- Voice Assistant
- Real-Time GIS Mapping
- Additional Public Health APIs

---

# 👨‍💻 Contributors

Public Health Info AI Development Team

---

# 📄 License

This project is developed for educational and research purposes.
