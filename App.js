
/*          Task 1      

1- The user enters the data of 10 people (id , fname , lname , age , city) Done

2- The user can view the data of all people or a specific person.          Done

3- The user can delete all people or a specific person.                    Done

4- The user can view full name (fname + lname) & city of each person.      Done

*/

//  ///////////////////////////////////////////////////////////////


/* Initializing required NPM packages */
const yargs = require("yargs")

//  ///////////////////////////////////////////////////////////////



/* Handle user commands */


// Initializing required file 

const data1 = require("./data1.js")

yargs.command({
    command: "add",
    describe: "To add a person",
    builder:{
        fname:{
        describe : "this is the first name desc in add command",
        demandOption : true,
        type : "string"
       },

       lname:{
        describe : "this is the last name desc in add command",
        demandOption : false,
        type : "string"
       },
    },
    handler: (x)=>{
        data1.appPerson(x.id , x.fname , x.lname , x.age , x.city)
    }
})


// Read Data

yargs.command({
    command: "view",
    describe: "To view data",
    builder:{
        id:{
        describe : "this is the id desc in view command",
        demandOption : false,
        type : "string"
       },
    },
    handler: (x)=>{
        data1.viewData(x.id)
    }
})


// Delete Data

yargs.command({
    command: "delete",
    describe: "To delete an item",
    // builder:{
    //     id:{
    //     describe : "this is the id desc in delete command",
    //     demandOption : false,
    //     type : "string"
    //    },
    // },
    handler: (x)=>{
        data1.deleteData(x.id)
    }
})

//  List data

yargs.command({
    command : "list",
    describe: "to list data",
    handler : ()=> {
        console.log("Data retrived successfully!");
        data1.listData()
    }
})


yargs.parse()
