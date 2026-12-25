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
const workerUrl = new URL('./worker.js', import.meta.url);
let isMain = false;
let worker = null;

navigator.locks.request('main-lock', async function onLockGranted() {
    isMain = true;
    if (worker) {
        throw new Error('Worker already exists');
    }
    worker = new Worker(workerUrl, { type: 'module' });
    worker.addEventListener('message', function onWorkerMessage({ data }) {
        console.log(`Main tab received: ${data}`);
    });

    allRoutes.addEventListener('message', function onMessage({ data }) {
        console.log(`BroadcastChannel received: ${data}`);
        if (!isMain || !worker) return;
        worker.postMessage(data); // pass the message to the worker
    });
    return new Promise(() => { });
});

export function fire(data) {
    isMain && worker ? worker.postMessage(data) : allRoutes.postMessage(data);
}
