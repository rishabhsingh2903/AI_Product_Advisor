
# AI Product Advisor

A full stack react native application that suggests product based on user Query.

## Technologies
- Frontend: React native
- Backend: node.js + express.js
- GenAI: Google Gemini
- Database: Json file(skus.json)




## Table of Contents
- [Installation](#Installation)
- [API Endpoints](#Api-endpoints)
- [Architecture](#Architecture)
- [Approach](#Approach)




# Installation
## Installation Steps for epik_backend_server
- Navigate to backend directory and install dependencies.
```bash
cd epik_backend_server
npm install
```
- create a .env file
```bash
touch .env
```
- Add required environment variables.
```bash
GEMINI_API_KEY=your_google_genai_api_key
PORT=3000
DATABASE_PATH=absolute_path_to_json_file_{skus.json}
```
- Run the server
```bash
#Development mode (with auto-restart using nodemon):
npm run devStart
                        OR
#Production mode (without nodemon):
node server.js
```
- Your server and API endpoints should now be accessible.


## Installation Steps for React Native application
- Navigate to Frontend folder and install dependencies
```bash
cd Frontend
npm install
```

- Install Expo CLI (if not already installed)
```bash
npm install -g expo-cli
```


- configuration
The app uses a backend server defined in app.json under 
extra.BACKEND_URL

```bash
"extra": {
  "BACKEND_URL": "http://localhost:3000/Products"
}
```
- Start the development server:
```bash
npm start
```
# Api-endpoints
## Endpoint

```bash
GET http://localhost:3000/Products
```
### Description
- Retrieves a list of products filtered based on the user’s input query.
- The query is a natural language query (e.g., "I need a lightweight laptop for travel with a long battery life").

#### Headers
```bash
Key	               Value
-----------------------------
Content-Type	application/json
```

#### Body
```bash
{
  "userInput": `${user_query}`
}
```
#### Response
Returns an array of product objects that match the query.
 

# Architecture

## 📐 React Native App Architecture Overview
### App.js
- Root Component of the app.
- Wraps UI inside PaperProvider (for theming).
- Handles:

        1. User input (search query).

        2. Calling fetchData from useFetch.

- Rendering stateful UI:

        1. Loading state → ActivityIndicator

        2. Success state → FlatList with Item components

        3. Error state → Error message / fallback UI

### Item.js
- UI Card Component to display each product.

- Props:

        1. item → product details

        2. onPress → handles expansion

        3. backgroundColor, color, expand → styling and state control

- Renders:

        1. Product Name (prominent)

        2. Brand + Category (metadata)

        3. Price (highlighted)

        4. Description (visible when expanded)

### useFetch.js (Custom Hook)

- Encapsulates data fetching logic.

- Returns:

        1. data → API response (product list)

        2. err → error messages

        3. loading → fetch state

        4. fetchData(query) → function to call API

# Approach

In designing this system, the goal was to enable users to query products using **natural language** and receive structured results powered by an **AI backend**. The following key design decisions were made:

## 1. Frontend with React Native
- Built a mobile application using React Native to capture user queries.  
- Implemented input validation to ensure:
  - Queries are **non-empty**.  
  - Queries are limited to **≤100 characters** to avoid malformed or overly complex requests.  

## 2. Backend with Node.js (API layer)
- The frontend communicates with a backend server hosted on `localhost`.  
- Requests are made using a **POST API call**, with the body containing:
  ```bash
  {
    "userInput": "Show me Healthtech products"
  }

- This ensures structured communication and simplifies query forwarding to the AI model.


## 3. Integration with Google Gemini AI

- Used a **Google Gemini API key** for content generation and query interpretation.  
- Designed a **prompt** that includes:
  - The **user’s query**.  
  - An **array of product objects (JSON format)** to ground the AI in actual available products.  
- Since the product file size was under **20 MB**, the dataset was **passed directly in the prompt**.  
  - ✅ If the file size exceeds **20 MB**, the plan is to switch to **file upload** for efficiency.  
- Specified structured response requirements:
  - `responseMimeType: "application/json"` → Ensures the AI returns machine-readable JSON.  
  - `responseSchema` → Defines the **format of the JSON object**, so the AI output is predictable and directly usable by the frontend/backend.  

---

## 4. AI Reasoning Controls

- Set **thinking budget = -1**, allowing the model to dynamically allocate reasoning depth depending on query complexity.  
- Enabled **includeThoughts = true**, returning a **thought summary** for debugging:
  - Helps verify whether the model deduces context correctly.  
  - Ensures transparency in the model’s reasoning process.  
- ⚠️ *Note*: Thinking budgets apply to **raw thoughts**, not to **thought summaries**.  

---

## 5. Error Handling & Validation

- Backend checks for **invalid input** and returns **structured error responses**.  
- Prevents unnecessary calls to the AI model when inputs are malformed.  


# ✅ Test Cases for `POST /Products`

This endpoint accepts a **userInput** string in the request body and returns a list of matching products in **JSON format**.

---

## 1. Valid Input (Happy Path)

**Request**
```http
POST http://localhost:3000/Products
Content-Type: application/json

{
  "userInput": "I have pain in Neck, suggest me something"
}
```
**Returned Response**
```json
[
  {
    "brand": "REMAXX",
    "product_name": "Neck Massager",
    "price": 1500,
    "category": "Healthtech and Wellness",
    "description": "Relieve tension in your neck and shoulders with this ergonomic massager, featuring multiple modes and heat therapy for ultimate relaxation."
  }
]
```

## 2 Empty Input
**Request**
```http
POST http://localhost:3000/Products
Content-Type: application/json

{
  "userInput": ""
}
```
**Returned Response**

```json
{
    "error": "userInput is required and must be a non-empty string."
}
```


## 3 Query with No Matching Products

**Request**
```http
POST http://localhost:3000/Products
Content-Type: application/json

{
  "userInput": "i want to buy a gaming console,suggest me one"
}
```
**Returned Response**
```json
[]
```
