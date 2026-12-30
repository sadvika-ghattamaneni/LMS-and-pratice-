const enrollments = [
    { studentName: "Surya", rollNumber: "30014", courseName: "Java", department: "CSE", status: "Enrolled" },

    { studentName: "Babu", rollNumber: "30156", courseName: "Html", department: "CSE", status: "Enrolled" },

    { studentName: "Tarak", rollNumber: "30382", courseName: "Java", department: "EEE", status: "Pending" },

    { studentName: "Sowmya", rollNumber: "40427", courseName: "Python", department: "EEE", status: "pending" },

    { studentName: "Tej", rollNumber: "31405", courseName: "Python", department: "EEE", status: "Enrolled"}
];
function displayStudents() {

    const dept = document.getElementById("department").value;
    const filteredStudents = enrollments.filter(
        student => student.department === dept
    );

    const jsStudents = enrollments
        .filter(student => student.courseName === "Java")
        .map(student => student.studentName);

        const PStudents = enrollments
        .filter(student => student.courseName === "Python")
        .map(student => student.studentName);

    const totalEnrolled = enrollments.reduce(
        (count, student) => {
            if (student.courseName === "Java" &&
                student.status === "Enrolled") {
                return count + 1;
            }
            return count;
        }, 0
    );

 const total = enrollments.reduce(
        (count, student) => {
            if (student.courseName === "Python" &&
                student.status === "Enrolled") {
                return count + 1;
            }
            return count;
        }, 0
    );

    document.getElementById("students").innerHTML =
        filteredStudents.map(student =>
            `<p>${student.studentName} - ${student.rollNumber} -
            ${student.courseName} - ${student.status}</p>`
        ).join("");

        

    document.getElementById("courseStudents").innerHTML =
        jsStudents.join(", ");

    document.getElementById("total").innerHTML =
        totalEnrolled;
}
displayStudents();
