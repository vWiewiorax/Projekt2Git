"use client"
import axios from "axios"
import { useState } from "react"
import { Button } from "react-bootstrap"

export default function ComponentTop() {
  const [user, setUser] = useState({
    imie: "",
    nazwisko: "",
    paycheck: 0,
    department: "",
  })

  async function fetchUser() {
    if (user.imie.trim() === "" || user.nazwisko.trim() === "" || user.department.trim() === "") {
      console.log("Fill up user Data")
      return
    }
    try {
      const request = await axios.post("http://localhost:1234/addUser", user)
      console.log(request.data)
      window.location.reload()
    } catch (err) {
      console.log(err)
      console.log("Error while adding user")
    }
  }

  return (
    <div className="component-wrapper">
      <input
        placeholder="Enter name"
        className="input-field"
        type="text"
        value={user.imie}
        onChange={(e) => {
          setUser({ ...user, imie: e.target.value })
        }}
      />
      <input
        placeholder="Enter surname"
        className="input-field"
        type="text"
        value={user.nazwisko}
        onChange={(e) => {
          setUser({ ...user, nazwisko: e.target.value })
        }}
      />
      <input
        placeholder="Enter income"
        className="input-field"
        type="number"
        min={0}
        value={user.paycheck === 0 ? "" : user.paycheck}
        onChange={(e) => {
          e.target.value.trim() === ""
            ? setUser({ ...user, paycheck: 0 })
            : setUser({ ...user, paycheck: Number.parseFloat(e.target.value) })
        }}
      />
      <input
        placeholder="Enter department"
        className="input-field"
        type="text"
        value={user.department}
        onChange={(e) => {
          setUser({ ...user, department: e.target.value })
        }}
      />
      <Button onClick={fetchUser}>Dodaj pracownika</Button>
    </div>
  )
}
