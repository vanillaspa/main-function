import { getHandler } from './map.js';

export function dispatch(message) {
    if (message.data) {
        handle(message.data);
    } else {
        handle(message);
    }
}

function handle(event) {
    const { type } = event;
    getHandler(type)(event);
}
