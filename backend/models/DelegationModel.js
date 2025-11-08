
import mongoose from "mongoose";
// lowercase / uppercase : true/false
// inmutable - brak możliwości zmiany wartosci po zapisaniu
// select :false przy wpisywaniu select * nie wybiera go
// enum : ["Finanse","HR"]
const DelegationSchema = new mongoose.Schema(
    {
        userID:{type:Number,required:true},
        City:{type:String,required:true,trim:true,minLength:3},
        distance:{type:Number,required:true},
        Data:{type:String,required:true},
    },
    {
        timestamps:{
            createdAt:"created_at",
            updatedAt:"updated_at"
        },
        collation:'Delegacje'
    }
)
const Delegation = mongoose.model("Delegation",DelegationSchema,"Delegacje");

export default Delegation