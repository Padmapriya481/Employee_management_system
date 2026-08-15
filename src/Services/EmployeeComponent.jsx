import React,{useState,useEffect} from 'react'
import {useNavigate,useParams} from 'react-router-dom';
import { createEmployees, updateEmployee } from './listemployees';
import { getEmployee } from './listemployees';
const EmployeeComponent =()=>{

    const [empname,setEmpName]=useState('')
    const [dept,setDept]=useState('')
    const [salary,setSalary]=useState('')
    const {id}=useParams();

    const[error,setError]=useState({
        empname:'',
        dept:'',
        salary:''


    })
    const navigator=useNavigate();
    useEffect(()=>{
        if(id){
            getEmployee(id).then((response)=>{
                setEmpName(response.data.empname);
                setDept(response.data.dept);
                setSalary(response.data.salary);
            }).catch(error=>{
                console.error(error);
            })
        }
    },[id])


    function saveOrUpdateEmployee(e){
        e.preventDefault();
        if(validateForm()){
            const employee = {
        empname: empname,
        dept: dept,
        salary: salary
    };
        if(id){
            updateEmployee(id,employee).then((response)=>{
                console.log(response.data);
                navigator('/employee')
            }).catch(error=>{console.log(error);})
        }
        else{
            createEmployees(employee).then((response)=>{console.log(response.data);
            navigator('/employee')
        }).catch(error=>{
            console.error(error);
        })
        }
        
        }
        
    }
    function validateForm() {

    let valid = true;

    const errorCopy = { ...error };

    if (empname.trim()) {
        errorCopy.empname = '';
    } else {
        errorCopy.empname = 'Employee name is required';
        valid = false;
    }

    if (dept.trim()) {
        errorCopy.dept = '';
    } else {
        errorCopy.dept = 'Employee department is required';
        valid = false;
    }

    if (salary !== null && salary !== undefined && salary !== '') {
        errorCopy.salary = '';
    } else {
        errorCopy.salary = 'Employee salary is required';
        valid = false;
    }

    setError(errorCopy);

    return valid;
}

    function pageTitle(){
        if(id){
            return <h2 className='text-center'>Update Employee</h2>
        }
        else{
            return <h2 className='text-center'>Add Employee</h2>
        }
    }
    return(
        <div>
            <div className='container'>
                <br></br>
                <div className='row'>
                    <div className='card col-md-6 offset-md-3 offset-md-3'>
                        {pageTitle()}
                        <div className='card-body'>
                            <form>
                                <div className='form-group mb-2'>
                                    <label className='form-label'>Name:</label>
                                    <input type='text' placeholder='Enter Employee name' name='name' value={empname} className={`form-control ${error.empname ?'is-invalid':''}`} onChange={(e)=>setEmpName(e.target.value)}></input>
                                     {error.empname && <div className='invalid-feedback'>{error.empname}</div>}
                                </div>
                                <div className='form-group mb-2'>
                                    <label className='form-label'>Department:</label>
                                    <input type='text' placeholder='Enter Department name' name='Dept' value={dept} className={`form-control ${error.dept ?'is-invalid':''}`} onChange={(e)=>setDept(e.target.value)}></input>
                                    {error.dept && <div className='invalid-feedback'>{error.dept}</div>}
                                </div>
                                <div className='form-group mb-2'>
                                    <label className='form-label'>Salary:</label>
                                    <input type='text' placeholder='Enter the Salary' name='Salary' value={salary} className={`form-control ${error.salary ?'is-invalid':''}`} onChange={(e)=>setSalary(e.target.value)}></input>
                                    {error.salary && <div className='invalid-feedback'>{error.salary}</div>}
                                </div>
                                <button className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default EmployeeComponent;