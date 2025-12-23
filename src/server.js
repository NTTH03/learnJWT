import express from 'express';
const dovtenv = require('dotenv');
dovtenv.config();

import configureViewsEngine from './configs/viewsEngine.js';
import initWebRoutes from './routes/web.js';

const app = express();
configureViewsEngine(app);
initWebRoutes(app);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log('JWT Backend is running on the port: ' + PORT);
});