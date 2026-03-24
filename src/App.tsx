import { useEffect, useState } from 'react'
import axios from 'axios'
import TableList from './Table'
import type { User } from './User'
import Button from './components/Button'
import Input from './components/Input'
import { Search } from 'lucide-react'
import Add from './Add'
// import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from './components/Alert-dialog'

const App = () => {
  const [user, setUser] = useState <User[]>([]);
  const [search, setSearch] = useState('');
  useEffect(() => {
    const fetchData = async () => {
        const result = await axios.get('http://localhost:3000/users');
        setUser(result.data);
    };
    fetchData()
  },[])

  useEffect(() => {
    const fetchFilteredUsers = async () => {
      try {
        const query = search ? `?name=${search}` : '';
        const result = await axios.get(`http://localhost:3000/users${query}`, {
          headers: { 'Cache-Control': 'no-cache' } // prevents 304 caching issues
        });
        setUser(result.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchFilteredUsers();
  }, [search]);
  console.log(user)
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Since we already have live search, this can just prevent default
  };
  return (
    <div className='w-5/6 m-auto h-full flex flex-col'>
      <div className='w-full relative my-10'>
        <Search className='size-4 absolute left-2.5 top-3 stroke-primary'/>
        <form onSubmit={handleSearch} className='w-full flex justify-center gap-3'>
          <Input variant={'withIcon'} inputWidth={'twoThird'} type="text" value={search} placeholder='Search here....' onChange={(e) => setSearch(e.target.value)} className='flex-1'/>
          <Button type="submit">Search</Button>
          <Add setUsers={setUser} user={user}/>
        </form>
      </div>
      
      <TableList users={user} setUsers={setUser}/>
    </div>
  )
}

export default App