/**
 * @fileoverview Main - BroadcastChannel.
 *
 * The main tab runs the mainFunction, others send it to the main tab via the BroadcastChannel.
 * The main tab only listens for messages on the BroadcastChannel.
 * The main tab keeps the lock until the tab closes, then the next tab gets the lock and becomes the new main.
 * See: https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request
 * 
 * @module main-function
 */

const main = new BroadcastChannel('main');
let isMain = false;
navigator.locks.request('main', function onLockGranted() { 
    isMain = true;
    main.addEventListener('message', sentToMain);
    return new Promise(() => { });
});

export function sentToMain(message) { // Yes, it's perfect.
    isMain ? mainFunction(message) : main.postMessage(message);
}

function mainFunction(message) {
    console.log({ message });
}
