import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByValue, reset } from './redux/counterSlice'

function App() {

  const [amount,setAmount]=useState(0)
  const {count}=useSelector(state=>state.counterReduce)
  const dispatch = useDispatch()

  const handleSetAmount=()=>{
    if (amount){
      // dispatch
      dispatch(incrementByValue(+amount))
    }
    else{
      alert("Please enter an amount...")
    }
  }

  return (
    <>
      <div className=' mt-5 d-flex flex-column align-items-center justify-content-center'>
        <h1>Counter App</h1>
        <div className=' mt-5 p-5 text-center border border-white rounded'>
          <h1 style={{fontSize:"100px"}}>{count}</h1>
          <div className=' d-flex justify-content-evenly mt-5'>
            <button onClick={()=>dispatch(decrement())} className=' btn btn-warning'>Decrement</button>
            <button onClick={()=>dispatch(reset())} className=' btn btn-danger'>Reset</button>
            <button onClick={()=>dispatch(increment())} className=' btn btn-success'>Increment</button>
          </div>
          <div className=' d-flex mt-5'>
            <input onChange={(e)=>setAmount(e.target.value)} className='form-control' type="text" />
            <button onClick={handleSetAmount} className=' ms-2 btn btn-primary'>Increment by amount</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
