import "dotenv/config";
import express from 'express';
import cors from 'cors';

import { healthRouter } from './health';
import usersRoutes from './routes/users.routes';
import codingRoutes from './routes/coding.routes';
import sessionsRoutes from './routes/sessions.routes';

const app = express();
const PORT = process.env.PORT || 3001;

/* -------------------- middleware -------------------- */
app.use(cors());
app.use(express.json());

/* -------------------- routes -------------------- */
app.use('/api/health', healthRouter);
app.use('/api/users', usersRoutes);
app.use('/api/sessions', sessionsRoutes);
app.use('/api/coding', codingRoutes);

/* -------------------- root -------------------- */
app.get('/', (_req, res) => {
  res.json({ status: 'InterviewOS backend running 🚀' });
});

/* -------------------- start server -------------------- */
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
