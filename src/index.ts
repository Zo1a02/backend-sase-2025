import 'reflect-metadata'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { AppDataSource } from './db'
import { UserRoute } from './routes/user.route'
import "reflect-metadata";
import https from 'https'
import fs from 'fs'
import { User } from './entities/User'
import { Task } from './entities/Task'
import { UserService } from './services/user.service'

const app = express()
app.use(express.json())
app.use(cors())
app.use(morgan('tiny'))
app.use(UserService.verifyToken)
app.use('/api/user', UserRoute)

const ssl = {
//   key: fs.readFileSync('path/to/yourdomain.key'),
//   cert: fs.readFileSync('path/to/yourdomain.crt')
};

app.get('/', (req, res) => {
  res.send('Hello from the secure server!');
});

https.createServer(ssl, app).listen(443, () => {
  console.log('HTTPS server listening on port 443');
});

AppDataSource.initialize()
  .then(() => console.log("Connected to MySQL"))
  .catch((err) => console.error("DB connection error:", err));

// Example route
app.get("/api/users", async (req, res) => {
  const users = await AppDataSource.getRepository(User).find();
  res.json(users);
});

app.post("/api/tasks", async (req, res) => {
  const task = AppDataSource.getRepository(Task).create(req.body);
  const result = await AppDataSource.getRepository(Task).save(task);
  res.json(result);
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));