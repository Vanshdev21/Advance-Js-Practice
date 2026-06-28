const pr = new Promise((resolve, reject) => {
    console.log('Promise is pending');
    setTimeout(() => {
        let randomNum = Math.floor(Math.random() * 100);
        console.log(`Generated random number: ${randomNum}`);
        if (randomNum % 2 === 0) {
            resolve(`Promise resolved with number: ${randomNum}`);
        } else {
            reject(`Promise rejected with number: ${randomNum}`);
        }
    }, 1000);
});

for (let i = 0; i < 1000000000; i++) {}

let pr2 = pr.then((message) => {
    console.log(message);
    return 'First then completed';
})
console.log(pr2);