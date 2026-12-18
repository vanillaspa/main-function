/**
 * @fileoverview RoMe - BroadcastChannel.
 *
 * The main tab runs the main-function, others send it to the main tab via the BroadcastChannel 'to-main'.
 * The main tab only listens for messages on the BroadcastChannel.
 * The main tab keeps the lock until the tab closes, then the next tab gets the lock and becomes the new main.
 * See: https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request
 * 
 * @module main-function
 */
const allRoutes = new BroadcastChannel('all-roads-lead-to-rome');
let main = null;
navigator.locks.request('main-lock', async function onLockGranted() { 
    const router = await import('./router.js'); // <-- Look here
    main = router.main;
    allRoutes.addEventListener('message', runMain); 
    return new Promise(() => { });
});

export function runMain(message) {
    main ? main(message) : allRoutes.postMessage(message);
}
