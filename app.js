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

app.get('/', (request, response) => {
    response.render('index', { title: 'Build a Website' });
});

app.get('/index.html', (request, response) => {
    response.redirect('/');
});

const assetFiles = {
    '/pa.css': 'pa.css',
    '/pa.js': 'pa.js',
    '/herta.png': 'herta.png',
    '/logo.png': 'logo.png'
};

for (const [url, filename] of Object.entries(assetFiles)) {
    app.get(url, (request, response, next) => {
        response.sendFile(join(projectDirectory, filename), error => {
            if (error) next(error);
        });
    });
}

app.use((request, response) => {
    response.status(404).send('Page not found');
});

app.listen(port, '0.0.0.0', () => {
    const host = localIp ?? '127.0.0.1';
    console.log(`Novaris Website Builder is running at http://${host}:${port}`);
});

export default app;