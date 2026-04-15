# Style Aura – Your Personal AI Stylist 👗✨

Style Aura is an AI-powered fashion stylist mobile app that helps users choose outfits based on body type, occasion, weather, and personal style preference. It uses a React Native frontend and a Node.js + MongoDB backend.

## Architecture

*   **Frontend**: React Native, Expo, React Navigation, Axios
*   **Backend**: Node.js, Express
*   **Database**: MongoDB with Mongoose
*   **AI Integration**: OpenAI GPT-3.5
*   **Authentication**: JWT & bcrypt

## Project Structure

```text
style-aura/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB Connection Connection
│   ├── controllers/      
│   │   ├── authController.js     # User registration and login
│   │   ├── chatController.js     # Communicating with AI
│   │   ├── styleController.js    # Outfit recommendations via OpenAI
│   │   └── wardrobeController.js # Uploading wardrobe items
│   ├── middleware/        
│   │   └── authMiddleware.js     # JWT extraction and validation
│   ├── models/            
│   │   ├── ChatHistory.js        # Schemas
│   │   ├── OutfitRecommendation.js
│   │   ├── User.js
│   │   └── Wardrobe.js
│   ├── routes/            
│   │   ├── authRoutes.js         # API Endpoints
│   │   ├── chatRoutes.js
│   │   ├── styleRoutes.js
│   │   └── wardrobeRoutes.js
│   ├── .env               # Secrets
│   ├── package.json
│   └── server.js          # App Entry
└── frontend/
    ├── screens/           # React Native screens for layout
    ├── services/
    │   └── api.js         # Axios base queries
    ├── package.json
    └── App.js             # Client routing and init
```

## Setup & Installation Steps

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd style-aura/backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file with your real `OPENAI_API_KEY` and ensure `MONGODB_URI` points to a running MongoDB instance. Default `.env` keys include:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/style-aura
   JWT_SECRET=supersecretjwtkeyforcoding
   OPENAI_API_KEY=your_openai_api_key_here
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:5000`*.

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd style-aura/frontend
   ```
2. Install the dependencies for the Expo project:
   ```bash
   npm install
   ```
3. Update `services/api.js` if necessary:
   *   If you're using an **Android Emulator**, the base URL is properly set to `http://10.0.2.2:5000/api`.
   *   If you're using an **iOS Simulator** or **Expo Web**, change it to `http://localhost:5000/api`.
   *   If you're on a **physical device** scanning the QR code, use your computer's local IP address (e.g., `http://192.168.1.5:5000/api`).
4. Start the React Native development server:
   ```bash
   npm start
   ```
5. Use the Expo Go app to scan the generated QR code or run it in an emulator.

---

## Example API Requests and Responses

### 1️⃣ Register
**Request:**
`POST /api/auth/register`
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123",
  "gender": "Female",
  "age": 22,
  "bodyType": "Slim",
  "stylePreference": "Minimal"
}
```
**Response:**
```json
{
  "_id": "651f12...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "token": "eyJhbGciOiJIUzI1..."
}
```

### 2️⃣ Login
**Request:**
`POST /api/auth/login`
```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

### 3️⃣ Get AI Outfit Recommendation
**Request:**
`POST /api/style/recommend`
*(Requires Authorization: Bearer `<token>`)*
```json
{
  "occasion": "Party",
  "weather": "Hot",
  "styleType": "Streetwear"
}
```
**Response:**
```json
{
  "_id": "651f34...",
  "userId": "651f12...",
  "occasion": "Party",
  "weather": "Hot",
  "styleType": "Streetwear",
  "suggestedOutfit": "Oversized graphic t-shirt, black cargo pants, white sneakers, silver chain",
  "explanation": "Streetwear outfits are trendy and comfortable for college parties."
}
```

### 4️⃣ AI Stylist Chat
**Request:**
`POST /api/chat`
*(Requires Authorization: Bearer `<token>`)*
```json
{
  "message": "What should I wear for a college presentation?"
}
```
**Response:**
```json
{
  "_id": "651f56...",
  "userId": "651f12...",
  "userMessage": "What should I wear for a college presentation?",
  "aiResponse": "For a college presentation, stick to smart casual: a well-fitted blazer over a plain tee or button-down, paired with dark jeans or chinos and clean loafers."
}
```
