// import { useState } from "react"

// const Student = () =>
// {
//     const [studentName, setStudentName] = useState("") //"" is the default value
//     const updateStudentDetails = (name) =>
//     {
//         setStudentName(name)
//     }

//     return (
//         <div>
//             <h1>
//                 Student Details:
//             </h1>
//             <br/>
//             <label>
//                 Name:
//                 <input placeholder="Student name..." id="studentName"/>
//             </label>
//             <br/>
//             <button onClick={()=>
//                 updateStudentDetails(document.getElementById("studentName").value)}
//             >
//                 Update Details
//             </button>
//             <br/>
//             Student Name: {studentName}
//             <br/>
//             <button onClick={()=>console.log(studentName)}>Check State</button>
//         </div>
//     )
// }
// export default Student

import { useState } from "react"

const Student = () =>
{
    const [studentDetails, setStudentDetails] = useState({
        name: "",
        standard: "",
        dob: "",
        gender:"",
        address:"",
    }) //"" is the default value

    /*
    {
        name:
        standard:
        dob:
        gender:
        address:
    }
    */

    const updateStudentDetails = (name, standard, dob, gender, address) =>
    {
        let tempState = studentDetails
        if(name != studentDetails.name)
        {
            tempState = {...tempState, name: name}
        }
        if(standard != studentDetails.standard)
        {
            tempState = {...tempState, standard: standard}
        }
        if(dob != studentDetails.dob)
        {
            tempState = {...tempState, dob: dob}
        }
        if(gender != studentDetails.gender)
        {
            tempState = {...tempState, gender: gender}
        }
        if(address != studentDetails.address)
        {
            tempState = {...tempState, address: address}
        }

        setStudentDetails(tempState)
    }

    const updateStudentName = (name) =>
    {
        setStudentDetails({ 
            ...studentDetails,
            name: name
        })
    }

    return (
        <div>
            <h1>
                Student Details:
            </h1>
            <br/>
            <label>
                Name:
                <input placeholder="Student name..." id="studentName"/>
            </label>
            <br/>
            <label>
                Standard:
                <input placeholder="Student standard..." id="studentStandard"/>
            </label>
            <br/>
            <label>
                DOB:
                <input placeholder="Student dob..." id="studentDob"/>
            </label>
            <br/>
            <label>
                Gender:
                <input placeholder="Student gender..." id="studentGender"/>
            </label>
            <br/>
            <label>
                Address:
                <input placeholder="Student address..." id="studentAddress"/>
            </label>
            <br/>
            <button onClick={()=>
                    updateStudentDetails(
                        document.getElementById("studentName").value,
                        document.getElementById("studentStandard").value,
                        document.getElementById("studentDob").value,
                        document.getElementById("studentGender").value,
                        document.getElementById("studentAddress").value
                    )
                }
            >
                Update Details
            </button>
            <br/>
            <button onClick={()=>updateStudentName(document.getElementById("studentName").value)}>Update Name</button>
            <br/><br/><br/>
            Student Name: {studentDetails.name}
            <br/>
            Student Standard: {studentDetails.standard}
            <br/>
            Student DOB: {studentDetails.dob}
            <br/>
            Student Gender: {studentDetails.gender}
            <br/>
            Student Address: {studentDetails.address}
            <br/>
            <button onClick={()=>console.log(studentDetails)}>Check State</button>
        </div>
    )
}
export default Student