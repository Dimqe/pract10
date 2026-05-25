const http = require('http');

const PORT = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const defaultHeaders = {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        'Access-Control-Allow-Origin': '*' 
    };

    try {
        if (req.method === 'OPTIONS') {
            res.writeHead(204, defaultHeaders);
            return res.end();
        }

        if (req.method === 'GET' && req.url === '/health') {
            res.writeHead(200, {
                ...defaultHeaders,
                'Content-Type': 'application/json'
            });
            return res.end(JSON.stringify({ ok: true }));
        }

        if (req.method === 'GET' && req.url === '/boom') {
            throw new Error('This is a simulated internal error.');
        }

        res.writeHead(404, { ...defaultHeaders, 'Content-Type': 'text/plain' });
        res.end('Not Found');

    } catch (error) {
        console.error('Error caught by global handler:', error.message);
        
        res.writeHead(500, {
            ...defaultHeaders,
            'Content-Type': 'text/plain'
        });
        res.end('Internal Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});