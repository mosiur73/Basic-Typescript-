

// type UserRole ="Admin" | "Editor" |"Viwer"
enum UserRole{
    Admin ="Admin",
    Editor ="Editor",
    Viwer ="Viwer"
}
 const editable=(role : UserRole) =>{
     if(role === UserRole.Admin || role === UserRole.Editor){
        return true
     }else{
        return false
     }
 }
 const iseditable=editable(UserRole.Admin)
 console.log(iseditable);