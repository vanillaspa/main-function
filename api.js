import { getHandler } from './map.js';

const map = new Map();

let worker = null;

map.set('sqlite:create', createWorker);

export function dispatch(data) {
    const { type } = data;
    getHandler(type)(data);
}
