import{useState,useEffect} from 'react'
import {getEmployee, listEmployees,deleteEmployee} from './listemployees'
import{useNavigate} from 'react-router-dom'



const ListOfEmployees=()=>{
    const[employees,setEmployees]=useState([])

    const navigator=useNavigate();
    useEffect(()=>{
        getAllEmployees();
    }, {})

    function getAllEmployees(){
        listEmployees().then((response)=>{
            setEmployees(response.data);
        }).catch(err => {console.log(err);
        })
    }

    function addEmployee(){
        navigator('/add-employees')
    }
    function updateEmployee(id){
        navigator(`/update-employee/${id}`)

    }
    function removeEmployee(id)
{
    console.log(id);
    deleteEmployee(id).then((response)=>{
        getAllEmployees();
    }).catch(error=>{
        console.error(error);
    })
}    

    return(
        <div className="container">
            <h1>List of Employees</h1>
            <button className='btn btn-primary mb-2' onClick={addEmployee}>Add button</button>
    
            <table className="table table-striped table-bordered">
<thead>
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Department</th>
        <th>Salary</th>
        <th colSpan={2}>Action</th>
    </tr>
</thead>
<tbody>
    {employees.map(employees=>
        <tr keys={employees.id}>
            <td>{employees.id}</td>
            <td>{employees.empname}</td>
            <td>{employees.dept}</td>
            <td>{employees.salary}</td>
            <td><button className='btn btn-info' onClick={()=>updateEmployee(employees.id)}>Update</button></td>
            <td><button className='btn btn-danger' onClick={()=>removeEmployee(employees.id)} style={{marginLefft:'10px'}}>Delete</button></td>

        </tr>
    )
        
}
</tbody>
            </table>
            
            
            </div>
    )
}

export default ListOfEmployees;