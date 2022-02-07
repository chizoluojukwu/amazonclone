let dbVersion = 1.0;
let db;
const request = indexedDB.open("userInfo");

const createObjectStore = (database) => {
    console.log('Creating ObjectStore');
    database.createObjectStore('user', {keyPath: "userInfo", autoIncrement: true});
}


request.onerror = (event) => {
    console.log('Error creating/accessing IndexedDB database');
};

request.onsuccess = (event) => {
    console.log(`Success creating/accessing IndexedDB database`);
    db = request.result;

    db.onerror = (event) => {
        console.error(event.target.error, 'Error creating/accessing IndexedDB database');
    }

        
    console.log(db.version, dbVersion);    
}

request.onupgradeneeded = (event) => {
    let db = event.target.result;
    
    createObjectStore(db)
    
    console.log("making new database?") 
}

export const storeUserInfo = (userInfo) => {
    console.log(userInfo)
    // Open a transaction
    const transaction = db.transaction(['user'], 'readwrite');
    const store = transaction.objectStore('user');
    store.add(userInfo);
    
    store.oncomplete = function(event) { 
        console.log('Successfully stored user info')
    }

    store.onerror = (event) => {
        console.error('Error store user info ' + event.target.errorCode)
    }
    // userInfo
};

export const randomId = () => {
    const uint32 = window.crypto.getRandomValues(new Uint32Array(1))[0];
    return uint32.toString(16);
}