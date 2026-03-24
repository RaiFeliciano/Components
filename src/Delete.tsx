
import { Trash } from 'lucide-react'
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from './components/Alert-dialog'
import Button from './components/Button'
import axios from 'axios'
import type { User } from './User'
import type { Dispatch, SetStateAction } from 'react'

interface DeleteProps {
  id: number
  setUsers: Dispatch<SetStateAction<User[]>>;
}

const Delete: React.FC<DeleteProps>= ({id, setUsers}) => {
  const handleDelete = async (id:number) => {
    try {
      const res = await axios.delete(`http://localhost:3000/users/${id}`)
      console.log(id)
      setUsers(res.data)
    } catch (error) {
        console.log(error)
    }
  }
  return (
    <AlertDialog>
          <AlertDialogTrigger>
                <Button>Delete</Button>
          </AlertDialogTrigger>
        <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete User
          </AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to delete 
          </AlertDialogDescription>
      </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            <Button>Cancel</Button>
          </AlertDialogCancel>
            <AlertDialogAction>
              <Button variant={'destructive'} onClick={()=>handleDelete(id)}><Trash/>Delete</Button>
            </AlertDialogAction>
        </AlertDialogFooter>

      </AlertDialogContent>

        </AlertDialog> 
  )
}

export default Delete