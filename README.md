# Harshith Gowda YS – 3D Portfolio
React + Vite + Tailwind + Framer Motion + React Three Fiber/Drei + Lucide. Flask backend for the contact form.

## Run locally
```bash
npm install
npm run dev                      # http://localhost:5173

cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # fill SMTP details (Gmail needs an App Password)
export $(grep -v '^#' .env | xargs) && python app.py   # http://localhost:5000
```
Vite proxies `/api` to Flask in development.

## Customise
Everything is in `src/data.js`: email, GitHub, LinkedIn, photo, education, achievements, project screenshots, repo and demo links, tech stack for AI Health Assistant. Buttons without a URL stay disabled, so there are no broken links. Put your resume at `public/resume.pdf` and photos/screenshots in `public/`.

## Deploy
- Frontend: Vercel or Netlify. Build `npm run build`, output `dist`. Set `VITE_API_URL` to your backend URL.
- Backend: Render or Railway. Start command `gunicorn app:app` from `backend/`. Add the `.env` values as environment variables and set `ALLOWED_ORIGINS` to your frontend URL.
