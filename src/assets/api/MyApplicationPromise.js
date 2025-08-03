export const MyApplicationPromise =email=>{
return fetch(`http://localhost:3000/myapplications?email=${email}`).then(res=>res.json())
}