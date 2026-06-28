function download(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`Downloading: ${url}`);
            resolve("This is the content of the file");
        }, 1000);
    });
}

download('https://example.com/file1')
    .then((content) => {
        console.log(`Content: ${content}`);
        return "Updated content after processing";
    }).then((updatedContent) => {
        console.log(`Updated Content: ${updatedContent}`);
        console.log('Download completed');
    });