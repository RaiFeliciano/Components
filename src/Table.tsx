import React, { type Dispatch, type SetStateAction } from 'react'
import Delete from './Delete'
import type { User } from './User'
import {Table, Row, Body, Cell, HeadCell, Header} from './components/Table'

interface TableListProps {
    users:User[],
    setUsers:  Dispatch<SetStateAction<User[]>>,
}
const TableList:React.FC<TableListProps> = ({users, setUsers}) => {
  return (
    <Table>
        <Header>
          <Row>
            <HeadCell className='w-1/6'>Id</HeadCell>
            <HeadCell className='w-3/6'>Name</HeadCell>
            <HeadCell className='w-1/6'>Age</HeadCell>
            <HeadCell className='w-1/6'>Action</HeadCell>
          </Row>
        </Header>
        <Body>
          {users.map((u, i) => {
            return ( 
              <Row key={i}>
                <Cell>{u.id}</Cell>
                <Cell>{u.name}</Cell>
                <Cell>{u.age}</Cell>
                <Cell><Delete id={i} setUsers={setUsers}/></Cell>
              </Row>
            )
          })}
        </Body>
      </Table>
  )
}

export default TableList