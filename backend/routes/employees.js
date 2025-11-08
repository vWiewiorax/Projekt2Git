import {Router} from"express"
import{ addDelegation, checkDelegation, getUsers, checkUser, addUser, findUser, findUserByLastName } from"../controllers/employees.js"
const router = Router()


router.post("/addDelegation",checkDelegation,addDelegation)

router.get("/getUsers",getUsers)

router.post("/addUser",checkUser ,addUser)
router.get("/findUser",findUser)

router.get("/findUser/:lastName",findUserByLastName)
export default router