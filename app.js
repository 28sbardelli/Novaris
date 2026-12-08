import express from 'express';
import os from 'node:os';
import http from 'node:http'
import { Server } from 'socket.io'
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

app.get('/rmmz', (request, response) => {
    response.render('rmmz')
})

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

/*app.listen(port, '0.0.0.0', () => {
    const host = localIp ?? '127.0.0.1';
    console.log(`Novaris Website Builder is running at http://${host}:${port}`);
});*/

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*'
    }
});

const games = new Map();
const ALLOWED_COMMANDS = new Set([
    'OPEN_DOOR',
    'CLOSE_DOOR',
    'SEND_ID'
]);

io.on('connection', socket => {
    socket.on('registerGame', data => {
        const name =
            typeof data?.name === 'string'
                ? data.name.substring(0, 64)
                : 'RPG Maker Game';

        socket.data.type = 'game';
        socket.data.gameName = name;

        games.set(socket.id, {
            id: socket.id,
            name,
            socket
        });

        socket.emit('registered', {
            id: socket.id,
            name
        });

        io.emit('gameList', getGameList());
    });

    socket.on('gameCommand', data => {
        if (socket.data.type === 'game') {
            return;
        }

        if (!data || !ALLOWED_COMMANDS.has(data.command)) {
            socket.emit('commandError', 'Command not allowed');
            return;
        }

        const payload = {
            command: data.command,
            args: data.args || {},
            timestamp: Date.now()
        };

        if (data.target && games.has(data.target)) {
            games.get(data.target).socket.emit('gameCommand', payload);
        } else {
            for (const game of games.values()) {
                game.socket.emit('gameCommand', payload);
            }
        }
    });

    socket.on('getGames', () => {
        socket.emit('gameList', getGameList());
    });

    socket.on('disconnect', () => {
        games.delete(socket.id);
        io.emit('gameList', getGameList());
    });
});

function getGameList() {
    return [...games.values()].map(game => ({
        id: game.id,
        name: game.name
    }));
}

server.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}`);
});

export default app;