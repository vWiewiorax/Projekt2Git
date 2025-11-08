import mongoose from "mongoose";
// lowercase / uppercase : true/false
// inmutable - brak możliwości zmiany wartosci po zapisaniu
// select :false przy wpisywaniu select * nie wybiera go
// enum : ["Finanse","HR"]
// find({paycheck:{$gt:2}})
const PracownikSchema = new mongoose.Schema(
    {
        ID:{type:Number,required:true},
        imie:{type:String,required:true,trim:true,minLength:3},
        nazwisko:{type:String,required:true,trim:true},
        paycheck:{type:Number,required:true,min:3500},
        department:{type:String,required:true,trim:true},
        delegation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Delegation",
            default: null,
          },
    },
    {
        timestamps:{
            createdAt:"created_at",
            updatedAt:"updated_at"
        },
        collation:'Pracownicy'
    }
)
const Pracownik = mongoose.model("Pracownik",PracownikSchema,"Pracownicy");

export default Pracownik