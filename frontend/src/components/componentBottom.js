"use client"
import axios from "axios"
import { useEffect, useState } from "react"
import { Button, Table } from "react-bootstrap"

export default function ComponentBottom() {
  const [openDelegationDiv, setOpenDelegationDiv] = useState(false)
  const [users, setUsers] = useState([])
  const [delegationInfo, setDelegationInfo] = useState({
    userID: 0,
    City: "",
    distance: 0,
    Data: "",
  })

  function displayDelegationDiv(id) {
    setDelegationInfo({ ...delegationInfo, userID: id })
    setOpenDelegationDiv(true)
  }

  async function addDelegation() {
    if (
      delegationInfo.City.trim() === "" ||
      delegationInfo.distance === 0 ||
      delegationInfo.Data.trim() === "" ||
      delegationInfo.userID === 0
    ) {
      console.log("Fill up delegation Data")
      return
    }
    try {
      const request = await axios.post("http://localhost:1234/addDelegation", delegationInfo)
      const response = await request.data
      const updatedUsers = users.map((existingUser) =>
        existingUser.ID === delegationInfo.userID ? { ...existingUser, delegation: delegationInfo } : existingUser,
      )
      setUsers(updatedUsers)
      setOpenDelegationDiv(false)
    } catch (err) {
      console.log("Error while adding delegation")
    }
  }

  async function fetchUsers() {
    const request = await axios.get("http://localhost:1234/getUsers")
    const response = await request.data
    setUsers(response)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  async function searchUsers(lastName) {
    try {
      const request = await axios.get(`http://localhost:1234/findUser/${lastName.toLowerCase()}`)
      const response = await request.data
      setUsers(response)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="table-container">
      <input
        type="text"
        onChange={(e) => {
          searchUsers(e.target.value)
        }}
        placeholder="Enter to search"
        className="input-field"
      />
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Income</th>
            <th>Department</th>
            <th>Delegation</th>
          </tr>
        </thead>
        <tbody>
          {users.map(({ ID, imie, nazwisko, paycheck, department, delegation }, index) => {
            return (
              <tr key={index}>
                <td>{ID}</td>
                <td>{imie}</td>
                <td>{nazwisko}</td>
                <td>{paycheck} zł</td>
                <td>{department}</td>
                <td>
                  {delegation ? (
                    <div className="delegation-info">
                      <p>City: {delegation.City}</p>
                      <p>Distance: {delegation.distance} km</p>
                      <p>Date: {delegation.Data}</p>
                    </div>
                  ) : (
                    <Button onClick={() => displayDelegationDiv(ID)}>Add delegation</Button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
      {openDelegationDiv ? (
        <div className="delegation-form">
          <input
            placeholder="Enter City"
            className="input-field"
            type="text"
            value={delegationInfo.City}
            onChange={(e) => {
              setDelegationInfo({ ...delegationInfo, City: e.target.value })
            }}
          />
          <input
            placeholder="Enter distance"
            className="input-field"
            type="number"
            min={0}
            value={delegationInfo.distance === 0 ? "" : delegationInfo.distance}
            onChange={(e) => {
              e.target.value.trim() === ""
                ? setDelegationInfo({ ...delegationInfo, distance: 0 })
                : setDelegationInfo({ ...delegationInfo, distance: Number.parseFloat(e.target.value) })
            }}
          />
          <input
            placeholder="Enter date"
            className="input-field"
            type="text"
            value={delegationInfo.Data}
            onChange={(e) => {
              setDelegationInfo({ ...delegationInfo, Data: e.target.value })
            }}
          />
          <Button onClick={addDelegation}>Confirm delegation</Button>
        </div>
      ) : (
        ""
      )}
    </div>
  )
}
