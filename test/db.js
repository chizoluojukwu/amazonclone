let dbVersion = 1.0;
let db;
// const picture = document.getElementById("picture");
const request = indexedDB.open("userInfo");

const createObjectStore = (database) => {
    console.log('Creating ObjectStore');
    database.createObjectStore('user', {autoIncrement: true});
}


request.onerror = (event) => {
    console.log('Error creating/accessing IndexedDB database');
};

request.onsuccess = (event) => {
    console.log(`Success creating/accessing IndexedDB database`);
    db = request.result;

    db.onerror = (event) => {
        console.log(event, 'Error creating/accessing IndexedDB database');
    }

        
    console.log(db.version, dbVersion);    
    // createObjectStore(db)
    // getImageFile();
}

request.onupgradeneeded = (event) => {
    let db = event.target.result;
    
    // db.onerror = function(error) {
    //     console.log(error.stack)
    // };
    
    createObjectStore(db)
    
    // getImageFile()
    console.log("making new database?") 

    // createObjectStore(event.target.result)
}

export const storeUserInfo = (userInfo) => {
    console.log(userInfo)
    // Open a transaction
    const transaction = db.transaction(['user'], 'readwrite');
    const store = transaction.objectStore('user');

    store.add(userInfo, "user");
    
    store.oncomplete = function(event) { 
        console.log('Successfully stored user info')
    }

    store.onerror = (event) => {
        console.error('Error store user info ' + event.target.errorCode)
    }
    // userInfo
} 