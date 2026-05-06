const fs = require("fs");
// imports node's file system module and let's node interact with the computer


function cat(path) {
    fs.readFile(path, "utf8", (err, data) => {
    // read the file, give it to me in plain text not 0/1s, arrow fx callback
        if(err) {
            console.error(`Error reading ${path}:`);
            console.error(err);
            process.exit(1);
            // kills program, 1 is standard for error exit code
        }
        console.log(data);
    });
}

const path = process.argv[2];
// console.log(process.argv); will put the paths before the output

cat(path);