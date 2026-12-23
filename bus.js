// import * as Workers from './workers.js';

export function dispatch(message) {
    if (message.data) {
        runMain(message.data);
    } else {
        runMain(message);
    }
}

function runMain(message) {
    let json = JSON.parse(message);
    console.log(json);
}
