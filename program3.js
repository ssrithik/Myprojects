const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

function displayFileContent(filePath) {
    const ext = path.extname(filePath).toLowerCase();

    if (ext === '.txt' || ext === '.csv') {
        // Read .txt or .csv file
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                console.error(`Error reading file: ${err.message}`);
                return;
            }
            console.log(`Contents of ${filePath}:\n`);
            console.log(data);
        });
    } else if (ext === '.doc') {
        // Read .doc file using mammoth
        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.error(`Error reading file: ${err.message}`);
                return;
            }
            mammoth.extractRawText({ buffer: data })
                .then(result => {
                    console.log(`Contents of ${filePath}:\n`);
                    console.log(result.value);
                })
                .catch(err => console.error(`Error extracting text from Word document: ${err.message}`));
        });
    } else {
        console.error(`Unsupported file type: ${ext}`);
    }
}

// Example usage:
const filePath = './p3.csv'; // Replace with your file path
displayFileContent(filePath);
