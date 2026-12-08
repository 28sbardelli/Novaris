import express from 'express';
import os from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const projectDirectory = dirname(fileURLToPath(import.meta.url));
const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const networkInterfaces = os.networkInterfaces();
const localIp = Object.values(networkInterfaces)
    .flat()
    .find(address => address && address.family === 'IPv4' && !address.internal)?.address;

app.set('view engine', 'ejs');
app.set('views', join(projectDirectory, 'views'));
app.use(express.static(join(projectDirectory, 'public')));

app.get('/', (request, response) => {
    response.render('index', { title: 'Build a Website' });
});

app.get('/index.html', (request, response) => {
    response.redirect('/');
});

app.use((request, response) => {
    response.status(404).send('Page not found');
});

app.listen(port, '0.0.0.0', () => {
    const host = localIp ?? '127.0.0.1';
    console.log(`Novaris Website Builder is running at http://${host}:${port}`);
});

export default app;