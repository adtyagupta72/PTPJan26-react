import { useState } from "react"

const StudentTest = () => {
    const [studentDetail, setstudentDetail] = useState({})
    const updateStudentDetail = (name, standard, grade) => {
        setstudentDetail({
            Name: name,
            Standard: standard,
            Grade: grade
        })
    }
    return (
        <div>
            <h1>
                Student details
            </h1>
            <br />
            <label>Name:
                <input type="text" placeholder="Enter the Name" id="name" />
            </label>
            <br />
            <label>Standard:
                <input type="text" placeholder="Enter the standard" id="stndrd" />
            </label>
            <br />
            <label>Grade:
                <input type="text" placeholder="Enter the Grades" id="grd" />
            </label>
            <br />
            <button onClick={() => {updateStudentDetail(document.getElementById("name").value, document.getElementById("stndrd").value, document.getElementById("grd").value) }}>Set</button>
            <p>studentDetails:{JSON.stringify(studentDetail)}</p>
        </div>
    )
}
export default StudentTest