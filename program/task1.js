// 1) create promise object -initial state is pending
var promiseObj = new Promise(function (resolve, reject) {//This function runs immediately  - function (resolve, reject) 
                                                          //  The Promise constructor gives you two functions:     resolve() → success  reject() → error        
    resolve({             //3)Step Call resolve()
        name: "Sagar",
        gender: "Male"
    });                  //     Now the Promise state becomes: Fulfilled   //You are storing this object inside the Promise:{ name: "Sagar",gender: "Male"}
    reject("something went wrong");
});

// 3) Accessing Promise Data
promiseObj
    .then(function (data) {
        console.log("Success:", data);   //Success: { name: 'Sagar', gender: 'Male' }
    })                                                   //The object stored by resolve() is automatically sent to data. So:  data = { name: "Sagar",gender: "Male"}

    .catch(function (error) {
        console.log("Error:", error);
    });



/*
flow:
new Promise()
      ↓
State = Pending
      ↓
resolve({...})
      ↓
State = Fulfilled
      ↓
.then(function(data))
      ↓
console.log(data)
*/