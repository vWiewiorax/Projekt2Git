import Delegation from "../models/DelegationModel.js"
import Pracownik from "../models/EmployeeModel.js"


export const checkDelegation=(req,res,next)=>{
    const delegationInfo = req.body
    if(!delegationInfo.userID||!delegationInfo.City||!delegationInfo.distance||!delegationInfo.Data){
        return res.status(400).send("Invalid delegation data")
    }
    next()
}

export const addDelegation=async(req,res)=>{
    const delegationInfo = req.body
    try {
        
        const delegacja = await Delegation.create(delegationInfo)
        const updatedPracownik =await Pracownik.findOneAndUpdate(
            { ID: delegationInfo.userID }, // find worker by ID
            { delegation: delegacja }, // set reference
            { new: true } // return updated document
          ).populate("delegation")
          console.log(updatedPracownik)

        return res.status(200).json(delegationInfo)
    } catch (error) {
        console.error(error)
        res.status(500).send("Error while adding delegation to db")
    }
}

export const checkUser=(req,res,next)=>{
    const user=req.body
    if(!user.imie||!user.nazwisko||!user.paycheck||!user.department){
        return res.status(400).send("Invalid user data")
    }
    next()
}

export const addUser=async(req,res)=>{
    const pracownicy = await Pracownik.find()
    const user = { ...req.body, ID: pracownicy.length+1,delegation:null}
    try {
        await Pracownik.create(user)
        console.log("dodano pracownika");
        return res.status(200).json(user)
    } catch (error) {
        console.log(error);
        return res.status(500).send("Error while adding user to db");
    }
}

export const findUserByLastName = async (req, res) => {
    try {
      const { lastName } = req.params;
  
      // Use a case-insensitive regex to match partial last names
      const pracownicy = await Pracownik.find({
        nazwisko: { $regex: lastName, $options: "i" } // "i" = ignore case $regex - includes
      });
  
      if (pracownicy.length === 0) {
        return res.status(200).json([]);
      }
  
      return res.json(pracownicy);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  };
  

export const getUsers=async(req,res)=>{
    const users = await Pracownik.find().populate("delegation");
    
    return res.json(users)
}

export const findUser=async(req,res)=>{
    const pracownik = await Pracownik.find() // find({},"pensja ID").sort({pensja:1}) - 1- rosnaca -1 malejacao
    return res.status(200).json(pracownik)
    // $or:[ {wydzial:""},{pensja:100}]
}

