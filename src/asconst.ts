
// enum UserRole{
//     Admin ="Admin",
//     Editor ="Editor",
//     Viwer ="Viwer"
// }

const UserRole ={
    Admin :"Admin",
    Editor : "Editor",
    Viwer : "Viwer"
} as const


 const editable=(role : keyof typeof UserRole) =>{
     if(role === UserRole.Admin || role === UserRole.Editor){
        return true
     }else{
        return false
     }
 }
 const iseditable=editable(UserRole.Admin)
 console.log(iseditable);