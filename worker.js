import sqlite3InitModule from '@sqlite.org/sqlite-wasm';

const FILE_NAME = '/engine.sqlite3';
const SQLITE_MAGIC = 'SQLite format 3\0';

/** Open/create `/engine.sqlite3` - OPFS if available, otherwise in-memory. */
async function init() {
    const sqlite3 = await sqlite3InitModule();

    if (sqlite3.capi.sqlite3_vfs_find('opfs')) {
        console.log(`OPFS is available, created persisted database at ${FILE_NAME}`);
        return new sqlite3.oo1.OpfsDb(FILE_NAME);
    }
    console.log(`OPFS is not available, created in-memory database ${FILE_NAME}`);
    return new sqlite3.oo1.DB(FILE_NAME, 'ct');
}

const dbReady = init();
const sqliteAPI = new Map();

sqliteAPI.set('sqlite:get', async function (data) {
    const db = await dbReady;
    console.log(`Executing ${JSON.stringify(data)} on`, db);
});

self.onmessage = async function onMessage({ data }) {
    const handler = sqliteAPI.get(data?.type);
    if (!handler) {
        console.warn('Unknown message type: ', data);
        return;
    }
    handler(data);
}
