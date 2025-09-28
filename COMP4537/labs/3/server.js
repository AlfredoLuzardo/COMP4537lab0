let { getDate } = require("./modules/utils.js");
let { 
    USER_MESSAGE, 
    FALLBACK_NAME, 
    TO_BE_REPLACED_NAME, 
    INVALID_REQUEST_MSG, 
    ERROR_WRITING_MSG, 
    ERROR_READING_MSG, 
    APPENDED_MSG, 
    CREATED_MSG, 
    WROTE_MSG
} = require("./lang/en/en.js");
let http = require("http");
let url  = require("url");
let fs   = require("fs");

const DATE_END_POINT       = "/getDate/";
const WRITE_FILE_END_POINT = "/writeFile/";
const READ_FILE_END_POINT  = "/readFile/";
const DEFAULT_WRITE_FILE   = "file.txt";
const FILE_NAME_DELIMITER  = "/";
const DATE_STYLE_START     = "<p style='color: blue;'>";
const DATE_STYLE_END       = "</p>";
const SPACE                = " ";
const FILE_PARENT_FOLDER   = "./data/";
const LISTENING_MSG        = "listening ...";
const BREAK                = "<br>";
const PORT                 = 8000;

http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path      = parsedUrl.pathname;

    if (path === DATE_END_POINT)
    {
        res.writeHead(200, { "Content-Type": "text/html" });
            const name    = parsedUrl.query.name || FALLBACK_NAME;
            const message = DATE_STYLE_START
                + USER_MESSAGE.replace(TO_BE_REPLACED_NAME, name) 
                + SPACE
                + getDate()
                + DATE_STYLE_END;

            res.write(message);
    }
    else if (path === WRITE_FILE_END_POINT)
    {
        const textToWrite    = parsedUrl.query.text;
        const targetFile     = DEFAULT_WRITE_FILE;
        const targetFilePath = FILE_PARENT_FOLDER + targetFile;

        if(fs.existsSync(targetFilePath)) {
            fs.appendFile(targetFilePath, textToWrite + "\n", (err) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/html' });
                    return res.end(ERROR_WRITING_MSG);
                }

                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(APPENDED_MSG + targetFile + ": " + textToWrite);
                return res.end();
            });
        }
        else {
            fs.writeFile(targetFilePath, textToWrite + "\n", (err) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/html' });
                    return res.end(ERROR_WRITING_MSG);
                }

                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(CREATED_MSG + targetFile + WROTE_MSG + textToWrite);
                return res.end();
            });
        }
    }
    else if (path.startsWith(READ_FILE_END_POINT))
    {
        const fileName = path.split(FILE_NAME_DELIMITER).pop();
        const filePath = FILE_PARENT_FOLDER + fileName;
        
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                return res.end(fileName + ERROR_READING_MSG);
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data.toString().replace(/\n/g, BREAK));
            return res.end();
        });     
    }
    else
    {
        res.write(INVALID_REQUEST_MSG);
        res.end();
    }
}).listen(PORT);

console.log(LISTENING_MSG);
