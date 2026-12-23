/**
 * @fileoverview RoMe - BroadcastChannel.
 *
 * The main tab runs the dispatch-function, others send it to the main tab via the BroadcastChannel 'to-main'.
 * The main tab only listens for messages on the BroadcastChannel.
 * The main tab keeps the lock until the tab closes, then the next tab gets the lock and becomes the new main.
 * See: https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request
 * 
 * @module main-function
 */
const allRoutes = new BroadcastChannel('all-roads-lead-to-rome');
let dispatch = null;
navigator.locks.request('main-lock', async function onLockGranted() { 
    const bus = await import('./bus.js'); // <-- Look here
    dispatch = bus.dispatch;
    allRoutes.addEventListener('message', fire); 
    return new Promise(() => { });
});

export function fire(e) {
    dispatch ? dispatch(e) : allRoutes.postMessage(e);
}
