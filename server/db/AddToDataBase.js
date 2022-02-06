import fs from "fs";

const AddToDataBase = ({ user }, cb) => {
    fs.readFile(new URL('./DUMMY_DATA.json', import.meta.url), (err, data) => {
        if (err) cb(err)
        var userData = JSON.parse(data)
        userData.push(user)
        fs.writeFile(new URL('./DUMMY_DATA.json', import.meta.url), JSON.stringify(userData, null, 2), (err) => {
            if (err) {
                console.log(err)
                return
            }
        })
        return cb(null, userData)

        // console.log(`1: { ${JSON.stringify(user)} } 2: { ${data} }`)
    })
}

export default AddToDataBase;