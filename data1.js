
/* Initializing required core modules */

const fs = require("fs")


/* Declare the function to add person */

const appPerson = (id, fname, lname, age, city) => {
    const allPersonData = loadInfo()

    //  Check for duplicated data first.

    const duplicatedData = allPersonData.filter((obj) => {
        return obj.id === id
    })

    if (duplicatedData.length == 0) {
        allPersonData.push({
            id,
            fname,
            lname,
            age,
            city,
        })
        saveData(allPersonData)
    }else{
        console.log(Error("duplicated data"));
    }  
}



/* loadinfo function to download the data & then transform it to obj */
const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("person1.json").toString()
        return JSON.parse(dataJson)
    }
    catch {
        return []
    }
}

/* saveData function to transform the data & then store it */
const saveData = (allPersonData) => {
    const allDataJson = JSON.stringify(allPersonData)
    fs.writeFileSync("person1.json", allDataJson)
}


/*Giving the user option to view other person data */

const viewData = (id) =>{
    const allPersonData = loadInfo()

    const itemNeeded = allPersonData.find((obj) =>{
        return obj.id == id
    })
    if(itemNeeded){
        console.log(itemNeeded);
    }else{
        console.log(allPersonData);
    }

}


/*Giving the user option to delete other person data */


const deleteData = (id) =>{
    const allPersonData = loadInfo()

    const dataToKeep = allPersonData.filter((obj) =>{
        return obj.id !== id
    })

    if(id === undefined){
        saveData([])
        console.log("All data deleted successfully");
        return 
    }else if(dataToKeep.length == 0){
        console.log("All data have already been deleted");
    }
        
    console.log(dataToKeep);
    saveData(dataToKeep)
}

//  List data:

const listData = ()=>{
    const allPersonData = loadInfo()
     allPersonData.forEach((obj) => {
        return console.log(obj.fname , obj.lname , obj.city);
    });
}

module.exports={
    appPerson,
    viewData,
    deleteData,
    listData
}