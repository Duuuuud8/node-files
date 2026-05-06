const fs = require("fs");
const axios = require("axios");


function handleOutput(text, outFile) {
    if (outFile) {
        fs.writeFile(outFile, text, "utf8", (err) => {
            if (err) {
                console.log(`Could not write ${outFile}:`);
                console.log(err);
                process.exit(1);
            }
        });
    } else {
        console.log(text);
    }
}


function cat(path) {
    fs.readFile(path, "utf8", (err, data) => {
        if(err) {
            console.error(`Error reading ${path}:`);
            console.error(err);
            process.exit(1);
        }
        handleOutput(data, outFile);
    });
}


async function webCat(url) {
    try {
        const resp = await axios.get(url);
        handleOutput(resp.data, outFile);
    } catch (err) {
        console.error(`Error fetching ${url}`);
        console.error(err.message);
        process.exit(1);
    }
}


let outFile;
let input;


if(process.argv[2] === "--out") {
    outFile = process.argv[3];
    input = process.argv[4];
} else {
    input = process.argv[2];
}


if(input.startsWith("http")) {
    webCat(input, outFile);
} else {
    cat(input, outFile);
}