const workers = new Map();
const CLEANUP = 'close';

/**
 * Expose the internal worker map (read-only reference).
 *
 * @returns {Map<string, Worker>}
 */
export function getWorkers() {
    return workers;
}

/**
 * Return the worker for given `name`.
 *
 * @param {string} name - Given name.
 * @returns {Worker | undefined} The worker for the given name, or `undefined` if not found.
 */
export function getWorker(name) {
    return workers.get(name);
}

/**
 * Create a named worker for given url.
 *
 * @param {string} name - The worker name.
 * @param {string} url - URL of the worker script.
 * @returns {Worker} The created worker.
 */
export function createWorker(name, workerScript = new URL('./worker.js', import.meta.url)) {
    if (workers.has(name)) {
        throw new Error(`Worker for "${name}" already exists.`);
    }
    const worker = new Worker(workerScript, { type: 'module' });
    worker.addEventListener('message', message => {
        if (message.data === CLEANUP) {
            worker.terminate();
            workers.delete(name);
        }
    });
    workers.set(name, worker);
    return worker;
}

/**
 * Close the worker connection and terminate the worker.
 *
 * The OPFS file is kept. The worker entry is removed from the internal map.
 *
 * @param {string} name - The worker name.
 * @returns {Promise<void>}
 */
export async function closeWorker(name) {
    const worker = getWorker(name);
    if (!worker) return false;
    worker.postMessage(CLEANUP);
}