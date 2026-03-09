
function StudentList(props){
    return(
       <ol>
        {props.students.map((s, index)=>(
            <li key={index}>{s}</li>
        ))}
       </ol>
    )
}

export default StudentList