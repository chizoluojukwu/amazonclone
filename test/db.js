let dbVersion = 3;
let db;
const request = indexedDB.open("userInfo", dbVersion);

const createObjectStore = (database, { name, options}) => {
    console.log('Creating ObjectStore');
    database.createObjectStore(name, options);
}


request.onerror = (event) => {
    console.log(event.target.error, 'Error creating/accessing IndexedDB database');
};

request.onsuccess = (event) => {
    console.log(`Success creating/accessing IndexedDB database`);
    db = request.result;

    db.onerror = (event) => {
        console.error(event.target.error, 'Error creating/accessing IndexedDB database');
    }

    // db.onversionchange = (event) => {
    //     db.close();
    //     console.log('Database is outdated. Reload page');
    // }
        
    console.log(db.version, dbVersion);    
}

request.onupgradeneeded = (event) => {
    console.log("new database version?")
    let newDb = event.target.result;
    console.log(`Old version ${event.oldVersion} and New version ${event.newVersion}`)
    
    if(event.oldVersion < 3) { 
        let data = {
            name: 'hashPassword', 
            options: {
                keyPath: "userInfo", 
                autoIncrement: true
            }
        }
        createObjectStore(newDb, { name: data.name, ...data.options })
        console.log('needs to update to version 3')
    }

    // if(event.oldVersion < 2) {
    //     let data = {
    //         name: 'password', 
    //         options: {
    //             keyPath: "userPass", 
    //             autoIncrement: true
    //         }
    //     }
    //     createObjectStore(newDb, data)
    //     console.log('needs to update to version 3') 
    //     // createObjectStore(newDb)
    // }

    // if(event.oldVersion < 3) {
    //     let data = {
    //         name: 'hashPassword', 
    //         options: {
    //             keyPath: "userPass", 
    //             autoIncrement: true
    //         }
    //     }
    //     createObjectStore(newDb, data)
    //     console.log('needs to update to version 4') 
    // }

    // newDb.onversionchange = (event) => {
    //     newDb.close();
    //     console.log('Database is outdated. Reload page');
    // }
    console.log("making new database?") 
}

export const storeUserInfo = (userInfo) => {
    console.log(userInfo)
    // Open a transaction
    const transaction = db.transaction(['user'], 'readwrite');
    const store = transaction.objectStore('user');
    store.add(userInfo);
    // store.add('test')
    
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

const upgrade = (newDb, oldVersion, newVersion) => {
    console.log(`Upgrading from version ${oldVersion} to version ${newVersion}`);
    if(oldVersion < 1) {        
        console.log(`Upgrading from version ${oldVersion} to version ${newVersion}`);
        createObjectStore(newDb);
    } 
    else if(oldVersion < 4) {
        console.log(`Upgrading from version ${oldVersion} to version ${newVersion}`);

        console.log('upgrade to version 4?');

        createObjectStore(newDb)
    }
    else if(oldVersion < 6){
        console.log(`Upgrading from version ${oldVersion} to version ${newVersion}`);

        createObjectStore(newDb)
    }
    
}

const getUserInfo = () => {
    const transaction = db.transaction(['user'], 'readwrite');
    const store = transaction.objectStore('user');
}