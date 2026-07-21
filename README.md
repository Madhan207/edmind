# EduMind AI

EduMind AI is an AI-powered academic assistant platform built with Next.js (Frontend) and Node.js/Express (Backend).

## Transferring to a New System

To ensure this project runs smoothly in any new environment, follow the steps below.

### Prerequisites
Before running the project on a new system, ensure you have the following installed:
1. **Node.js**: (v18 or higher recommended)
2. **MongoDB**: You can run a local instance of MongoDB (e.g., using MongoDB Compass) or use MongoDB Atlas (cloud).
3. **Git**: (Optional, but recommended for version control)

### Step 1: Set up the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd edumind-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment variables file:
   - Copy the `.env.example` file and rename it to `.env`.
   - Update the values inside `.env` to match your new system:
     - `PORT`: (default is 5000)
     - `MONGO_URI`: Your MongoDB connection string. If using a local DB, `mongodb://localhost:27017/edumind` works perfectly.
     - `JWT_SECRET`: A secure random string for authenticating users.
     - `GEMINI_API_KEY`: Your Google Gemini API Key. *(Yes, your existing API key will work perfectly on any new system!)*
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### Step 2: Set up the Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd edumind-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* If your backend is hosted on a different URL/Port than `http://localhost:5000`, create a `.env` file in the frontend folder with:
   ```
   NEXT_PUBLIC_API_URL=http://your-new-backend-url/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

### Step 3: Access the Application
- Open your browser and go to: `http://localhost:3000`

## Important Security Notes
- The `.gitignore` files ensure that `node_modules` and `.env` files are **not** copied if you transfer this project via Git/GitHub. 
- You should never commit your `.env` file containing the `GEMINI_API_KEY` to a public repository to keep it unharmed and secure.
