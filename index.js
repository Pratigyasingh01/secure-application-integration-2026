import 'dotenv/config';
import { createApp } from './app.js';
import { createDatabase } from './db.js';

const db = createDatabase(process.env.DATABASE_FILE || './data.sqlite');
const app = createApp({ db });
const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
