# AI Career Platform Backend Implementation

This plan outlines the architecture and implementation details for the backend of the AI Career Platform inside the `/server` directory, adhering strictly to the required tech stack and features.

## User Review Required
> [!IMPORTANT]
> - I have chosen **MongoDB** (via `mongoose`) as the database. Is this acceptable, or would you prefer PostgreSQL?
> - For file uploads, I will store the uploaded PDFs temporarily in memory (using `multer`), extract the text, and then save the extracted text to MongoDB. Is extracting and storing just the text sufficient for the MVP?

## Proposed Changes

### Dependencies
I will install the following necessary dependencies using `npm install` inside the `server` directory:
- `mongoose` (MongoDB ORM)
- `bcrypt` (password hashing)
- `jsonwebtoken` (JWT generation and verification)
- `multer` (handling multipart/form-data for file uploads)
- `pdf-parse` (extracting text from PDFs)
- `axios` (making HTTP requests to the AI service)
- `dotenv` (environment variables)
- `cors` (Cross-Origin Resource Sharing for frontend communication)

---

### App Entry & Config
#### [NEW] [server.js](file:///e:/final%20project/monorep/server/server.js)
The entry point of the Express application. It will configure middleware (`express.json()`, `cors()`), connect to MongoDB, and mount all the route handlers.

#### [NEW] [.env](file:///e:/final%20project/monorep/server/.env)
Environment variables including `PORT`, `MONGODB_URI`, `JWT_SECRET`, and `AI_SERVICE_URL`.

---

### Database Models
#### [NEW] [user.model.js](file:///e:/final%20project/monorep/server/models/user.model.js)
Mongoose schema for `User` containing fields for name, email, and hashed password.

#### [NEW] [cv.model.js](file:///e:/final%20project/monorep/server/models/cv.model.js)
Mongoose schema for `CV` containing fields for `userId` (reference), `originalFilename`, and the `extractedText`.

---

### Middlewares
#### [NEW] [auth.middleware.js](file:///e:/final%20project/monorep/server/middlewares/auth.middleware.js)
Middleware to verify JWT tokens from the `Authorization` header and attach the user to the request object.

#### [NEW] [upload.middleware.js](file:///e:/final%20project/monorep/server/middlewares/upload.middleware.js)
Configures `multer` for accepting single PDF file uploads in memory for easy parsing.

---

### Controllers
#### [NEW] [auth.controller.js](file:///e:/final%20project/monorep/server/controllers/auth.controller.js)
Handles `register` and `login` logic, user creation, password comparison, and JWT token issuance.

#### [NEW] [cv.controller.js](file:///e:/final%20project/monorep/server/controllers/cv.controller.js)
- `uploadCV`: Handles PDF upload, parses the file using `pdf-parse`, and saves the text to the database.
- `analyzeCV`: Accepts CV text, calls the mock AI service, and returns score, suggestions, and missing keywords.

#### [NEW] [job.controller.js](file:///e:/final%20project/monorep/server/controllers/job.controller.js)
- `matchJob`: Accepts CV text and Job Description, calls the mock AI service, and returns a similarity score and explanation.

---

### Routes
#### [NEW] [auth.routes.js](file:///e:/final%20project/monorep/server/routes/auth.routes.js)
- `POST /api/auth/register`
- `POST /api/auth/login`

#### [NEW] [cv.routes.js](file:///e:/final%20project/monorep/server/routes/cv.routes.js)
- `POST /api/cv/upload` (protected by auth)
- `POST /api/cv/analyze`

#### [NEW] [job.routes.js](file:///e:/final%20project/monorep/server/routes/job.routes.js)
- `POST /api/jobs/match`

---

### Services
#### [NEW] [ai.service.js](file:///e:/final%20project/monorep/server/services/ai.service.js)
Contains functions that wrap `axios` calls to the (mocked) AI service endpoints for CV analysis and Job matching.

---

### Utils
#### [NEW] [response.util.js](file:///e:/final%20project/monorep/server/utils/response.util.js)
A utility wrapper to ensure all API responses follow the strict format:
```json
{
  "success": true,
  "data": {}
}
```

## Verification Plan

### Automated Tests
I will use the `run_command` tool to start the server and test the endpoints locally using `curl`:
- Test user registration and login to get a JWT token.
- Test PDF upload endpoint with a sample PDF.
- Test `/api/cv/analyze` with sample text.
- Test `/api/jobs/match` with sample CV and job description text.
