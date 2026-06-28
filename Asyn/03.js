// Download Function

function download(url, callback) {
    // Demo
    console.log(`Downloading ${url}`);
    setTimeout(() => {
        let data = `Content of ${url}`;
        callback(null, data);
    }, 1000);
}

function writeFile(filename, data, callback) {
    // Demo
    console.log(`Writing to ${filename}`);
    setTimeout(() => {
        callback(null, `Written to ${filename}`);
    }, 1000);
}

function upload(url, data, callback) {
    // Demo
    console.log(`Uploading to ${url}`);
    setTimeout(() => {
        callback(null, `Uploaded to ${url}`);
    }, 1000);
}

// Callback Hell
download('http://example.com/file.txt', (err, data) => {
    if (err) {
        console.error('Download error:', err);
        return;
    }
    writeFile('file.txt', data, (err, result) => {
        if (err) {
            console.error('Write error:', err);
            return;
        }
        console.log(result); 
        upload('http://example.com/upload', data, (err, result) => {
            if (err) {
                console.error('Upload error:', err);
                return;
            }
            console.log(result); 
        });
    });
});           