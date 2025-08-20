const { createServer } = require("node:http");
const hostname = "127.0.0.1";
const port = 8080;
const fs = require("fs");
const path = require("path");
const server = createServer( (req, res) => {

if( req.method === "GET" && req.url === "/"){
   const filePath = path.join(__dirname, "index.html")

   fs.readFile( filePath, (err, content) => {
    if( err ) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Server error");
    }
    else{
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(content)
    }
   })
}

else if( req.method === "GET" && req.url === "/about"){
    const filePath = path.join(__dirname, "about.html");

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Server error");
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(content);
      }
    });
}

else if(req.method === "GET" && req.url === "/contact-me" ){
   const filePath = path.join( __dirname, "contact-me.html")

   fs.readFile( filePath, (err, content) => {
    if( err ) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Server error")
    }
    else{
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(content);
    }
   })
}

else{
   const filePath = path.join(__dirname, "404.html")

   fs.readFile( filePath, (err, content) => {
    if( err ) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Server error");
    }
    else{
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(content)
    }
   })
}

})

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`)} )