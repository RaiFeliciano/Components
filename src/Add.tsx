import React, { useState, Dispatch, SetStateAction } from 'react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './components/Alert-dialog'
import Input from './components/Input'
import Button from './components/Button'
import { Calendar, CheckCheck, Plus, User } from 'lucide-react'
import type { User as U } from './User'
import axios from 'axios'
import { Alert, AlertDescription, AlertTitle } from './components/Alert'
import { createPortal } from 'react-dom'

type AddProps = {
  user: U[]
  setUsers: Dispatch<SetStateAction<U[]>>
}

const Add: React.FC<AddProps> = ({ setUsers, user }) => {
  const [name, setName] = useState('')
  const [age, setAge] = useState<number | ''>('')
  const [alert, setAlert] = useState(false)

  const handleAdd = async () => {
    if (!name || !age) return alert('Please fill in all fields')

    try {
      const lastId = user.at(-1)?.id ?? 0;
      const id = lastId + 1
      const res = await axios.post('http://localhost:3000/users', {id, name, age })
      setUsers([...user, res.data]) // add new user to state
      setName('')
      setAge('')
      setAlert(true)

      setTimeout(() => {
        setAlert(false);
      }, 2000)
    } catch (error) {
      console.log(error)
    }
  }

  return (<>
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={'icon-lg'}><Plus /></Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add new User</AlertDialogTitle>
          <AlertDialogDescription>
            <div className='relative my-2'>
              <User className='absolute top-2.5 left-2.5 w-4 h-4'/>
              <Input
                variant='withIcon'
                placeholder='Input your name here'
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div className='relative my-2'>
              <Calendar className='absolute top-2.5 left-2.5 w-4 h-4'/>
              <Input
                type="number"
                variant='withIcon'
                placeholder='Input your age here'
                value={age}
                onChange={e => setAge(Number(e.target.value))}
              />
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            <Button>Cancel</Button>
          </AlertDialogCancel>

          <AlertDialogAction>
            <Button variant='warning' onClick={handleAdd}>Add</Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    
    {alert &&
    createPortal(
    <div className='fixed w-5/6 bottom-5 right-5 place-items-end animation-pop-in'>
    <Alert variant={'success'}>
        <CheckCheck />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Successfully added!</AlertDescription>
    </Alert>
    </div>,
    document.body    
    )
    }
    
    </>
  )
}

export default Add