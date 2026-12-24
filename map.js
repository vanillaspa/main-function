const map = new Map();

map.set('worker:create', async function createWorker(event) {
    console.log('worker:create', event);
});

export function getHandler(type) {
    return map.get(type);
}