import sqlite3InitModule from '@sqlite.org/sqlite-wasm';

const FILE_NAME = '/engine.sqlite3';
const SQLITE_MAGIC = 'SQLite format 3\0';

let sqlite3 = sqlite3InitModule();

let db = null;

self.onmessage = function onMessage({ data }) {
    console.log(`Worker received: ${data}`);
    const { type } = data;
    getHandler(type)(data);
}

/** Open/create `/engine.sqlite3` - OPFS if available, otherwise in-memory. */
(async function init() {
    if (sqlite3.capi.sqlite3_vfs_find('opfs')) {
        db = new sqlite3.oo1.OpfsDb(FILE_NAME);
        console.log(`OPFS is available, created persisted database at ${FILE_NAME}`);
        return;
    }
    db = new sqlite3.oo1.DB(FILE_NAME, 'ct');
    console.log(`OPFS is not available, created in-memory database ${FILE_NAME}`);
    return;
})()