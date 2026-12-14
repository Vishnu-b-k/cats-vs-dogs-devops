const http = require("http");

const PORT = process.env.PORT || 3000;

function createServer() {
    return http.createServer((req, res) => {
        if (req.url === "/health") {
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ status: "healthy" }));
        }

        if (req.url === "/") {
            res.writeHead(200, { "Content-Type": "text/html" });
            return res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Cats vs Dogs</title>
          <style>
            body {
              font-family: Arial;
              text-align: center;
              background: #f2f4f8;
              padding: 80px;
            }
            h1 { color: #243b64; }
            .container {
              background: white;
              padding: 35px;
              border-radius: 12px;
              max-width: 500px;
              margin: auto;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>Cats vs Dogs</h1>
            <h2>Welcome to the Demo Application!</h2>
            <p>Node.js application deployed using DevOps CI/CD.</p>
            <p>Build, Test, Deploy and Monitor.</p>
          </div>
        </body>
        </html>
      `);
        } else {
            res.writeHead(404);
            res.end("Not Found");
        }
    });
}

if (require.main === module) {
    createServer().listen(PORT, "0.0.0.0", () => {
        console.log(`Cats vs Dogs application running on port ${PORT}`);
    });
}

module.exports = { createServer };