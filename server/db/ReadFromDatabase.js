const ReadFromDatabase = (callback, fs) => {
    fs.readFile(new URL('./DUMMY_DATA.json', import.meta.url), (err, data) => {
       if(err) return callback(err, null)
        
       let DUMMY_DATA = JSON.parse(data)
       return callback(null, DUMMY_DATA)
    })
}

export default ReadFromDatabase;