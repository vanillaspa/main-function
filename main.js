/**
 * @fileoverview Main - BroadcastChannel.
 *
 * Each database runs in its own `Worker` (`sqliteWorker.js`). Communication
 * uses `BroadcastChannel`.
 *
 * Exposed on `window.Main` (frozen) by `main.js` after import.
 *
 * Components should **not** call these functions directly - instead dispatch
 * `sqlite:*` events via the event contract and let the bridge component
 * (`<sqlite-notes>` / `<sqlite-workers>`) translate.
 *
 * @module sqlite-database
 */

const main = new BroadcastChannel('main');
let isMain = false;
navigator.locks.request('main', function onLockGranted() { // https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request
    isMain = true;
    main.addEventListener('message', sentToMain); // The main tab listens for messages on the BroadcastChannel.
    return new Promise(() => { }); // Keep the lock until this tab closes
}); // then the next tab will get the lock and become the new master.

export function sentToMain(event) {
    isMain ? mainFunction(event.data) : main.postMessage(event); // The main tab runs the mainFunction, others send it to the main via the BroadcastChannel.
}

function mainFunction(event) {
    console.log({ event });
}
