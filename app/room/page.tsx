'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Button, Icon, Text, TextArea } from '@/components'
import { FaArrowUp, FaArrowDown} from 'react-icons/fa6'
import { IoTrashBinOutline } from "react-icons/io5";
import decodeToken from '../components/decodeToken'
import { useSocket } from './useSocketio'
import { getCookie } from '../components/cookieMgment'
import { useInfoMsg } from '../components/infoMsgHandler'
import io from 'socket.io-client'
type User = {
  id: number
  name: string
  email: string
}
let defaultColumns = [
  //   {
  //     id: 'id',
  //     name: 'id',
  //     meta: {
  //       sort: true
  //     },
  //     isSearch: false,
  //     colourIndicator: []
  //   },
  {
    id: 'name',
    name: 'name',
    meta: {
      sort: true
    },
    isSearch: false,
    colourIndicator: []
  },
  {
    id: 'email',
    name: 'email',
    meta: {
      sort: true
    },
    isSearch: false,
    colourIndicator: []
  }
]

const initialData: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice.johnson@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com' },
  { id: 3, name: 'Charlie Brown', email: 'charlie.brown@example.com' },
  { id: 4, name: 'Diana Prince', email: 'diana.prince@example.com' },
  { id: 5, name: 'Ethan Hunt', email: 'ethan.hunt@example.com' },
  { id: 6, name: 'Fiona Gallagher', email: 'fiona.gallagher@example.com' },
  { id: 7, name: 'George Miller', email: 'george.miller@example.com' },
  { id: 8, name: 'Hannah Davis', email: 'hannah.davis@example.com' },
  { id: 9, name: 'Ian Wright', email: 'ian.wright@example.com' },
  { id: 10, name: 'Julia Roberts', email: 'julia.roberts@example.com' }
]

let socket: any

export default function CustomTable() {
  const [data, setData] = useState(initialData)
  const [sortField, setSortField] = useState<keyof User | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [selectedIds, setSelectedIds] = useState<any[]>([])

  /////////////
  const toast = useInfoMsg()
  const [mytabled34a7Props, setmytabled34a7Props] = useState<any>({
    selectedIds: []
  })
  const token: string | any = getCookie('token')
  const allLockedData = useRef<any>([])
  const decodedTokenObj: any = decodeToken(token)
  const [loginId, setloginId] = useState(decodedTokenObj?.loginId || '')
  const [userLockedData, setUserLockedData] = useState<any>([])
  const [allUserLockedData, setAllUserLockedData] = useState<any>([])
  const [useSelectedRecord,setUseSelectedRecord] = useState<any>([])
  const socketRef = useSocket((history: any[]) => {
    // console.log( )
    // allLockedData.current = history
    handleDataLOck(history)
  })

  function handleDataLOck(history: any) {
    setUseSelectedRecord(history.filter((ele:any)=>(ele?.lockedBy==loginId))||[])
    setSelectedIds(history)
  }
  useEffect(() => {
    if (!loginId) return
    socket = io('http://192.168.2.86:3108', {
      transports: ['websocket']
    })
    socket.on('connect', () => {
      console.log('Connected:', socket.id)
      socket.emit('join', loginId)
    })

    socket.on('receive_message', ({ from, message }: any) => {
      toast(`💬 ${from}: ${message}`, 'warning')
    })
    return () => {
      socket.disconnect()
    }
  }, [loginId])

  useEffect(() => {
    const socket = socketRef.current
    if (!socket) return
    socket.on('chat', msg => {
      allLockedData.current = msg
      setVal(msg)
    })
    return () => {
      socket.off('chat')
    }
  }, [socketRef])

  const sendchat = (value: string) => {
    const socket = socketRef.current
    if (!socket) return
    const lockData: any = value
    socket.emit('chat', lockData)
  }
  const [val, setVal] = useState('')
  const handleChange = (val: string) => {
    sendchat(val)
    setVal(val)
  }

  const sendRequestToUnlock = (toUser: string,uniqueData:any) => {
    if (!toUser) return
    socket.emit('send_message', { to: toUser, message: 'can you unlock record '+ uniqueData })
  }
  useEffect(() => {
    const socket = socketRef.current
    if (!socket) return
    socket.on('message', msg => {
      allLockedData.current = msg
      handleDataLOck(msg)
    })
    return () => {
      socket.off('message')
    }
  }, [socketRef])

  const sendMessage = (ids: any, status: string) => {
    const socket = socketRef.current
    if (!socket) return
    const lockData: any = {
      lockedBy: loginId || '',
      id: ids,
      mode: 'single',
      status: status
    }
    socket.emit('message', lockData)
  }

  // 🔁 Sorting
  const handleSort = (field: keyof User) => {
    const newOrder = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc'
    setSortField(field)
    setSortOrder(newOrder)
    setData(prev =>
      [...prev].sort((a, b) => {
        const valA = a[field].toString().toLowerCase()
        const valB = b[field].toString().toLowerCase()
        return newOrder === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA)
      })
    )
  }

  // 🗑️ Delete single row
  const handleDelete = (id: number) => {
    setData(prev => prev.filter(item => item.id !== id))
    setSelectedIds(prev => prev.filter(sid => sid !== id))
  }

  // ✅ Selection logic
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      let temp = []
      setSelectedIds(data.map(user => user.id))
    } else {
      setSelectedIds([])
    }
  }

  const lockedByCurrentUser=(id:any)=>{
    if(useSelectedRecord.find((ele:any)=>ele?.id==id))
      return true
    return false

  }

  const thisRecordSelectedOrNot = (index: number) => {
    console.log("selectedIds",selectedIds);
    
    let temp = false
    selectedIds.map(ele => {
      if (ele?.id == index) {
        temp = true
      }
    })
    return temp
  }

  const handleSelectRow = (id: number, checked: boolean, uniqueData:any) => {
    if (checked) {
      setSelectedIds(prev => [...prev, { id, lockedBy: loginId }])
      sendMessage(id, 'lock')
      setUseSelectedRecord((prev:any) => [...prev, { id, lockedBy: loginId }])



    } else {
      let isAlreadyLocked = {
        flag: false,
        lockedBy: ''
      }
      selectedIds.map(ele => {
        if (ele?.id == id && ele?.lockedBy != loginId) {
          isAlreadyLocked.flag = true
          isAlreadyLocked.lockedBy = ele?.lockedBy
        }
      })

      if (isAlreadyLocked?.flag == false) {

        let temp :any = useSelectedRecord

        temp=temp.filter((ele:any)=>ele?.id!=id)
        setSelectedIds(prev => prev.filter(sid => sid.id !== id))
        sendMessage(id, 'unlock')
        setUseSelectedRecord(temp)
      } else {
        toast(
          toastButton(
            `Record is already locked by ${isAlreadyLocked.lockedBy}`,
            isAlreadyLocked.lockedBy,uniqueData
          ),
          'warning'
        )
      }
    }
  }

  function toastButton(content: string, lockedBy: string,uniqueData:any) {
    return (
      <div>
        <h2>{content+ " "}</h2>
        <button  onClick={() => sendRequestToUnlock(lockedBy,uniqueData)}>
          ask to unlock
        </button>
      </div>
    )
  }

  const handleDeleteSelected = () => {
    sendMessage('asd', 'empty')
    setSelectedIds([])
    return
    setData(prev => prev.filter(user => !selectedIds.includes(user.id)))
    setSelectedIds([])
  }

  const allSelected = selectedIds.length === data.length && data.length > 0
  const partiallySelected =
    selectedIds.length > 0 && selectedIds.length < data.length

  return (
    <div style={{ padding: 20 }}>
      <TextArea
        onChange={(e: any) => handleChange(e.target.value)}
        value={val}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10
        }}
      >
        <Text variant='header-2'>User Table {loginId}</Text>

        {useSelectedRecord.length > 0 && (
          <div>

          <Button
            view='outlined-success'

            onClick={() => {}}
          >
            Approve ({useSelectedRecord.length})
          </Button>


          <Button
            view='outlined-danger'

            onClick={() => handleDeleteSelected()}
          >
            De-Selected ({useSelectedRecord.length})
          </Button>
          </div>
        )}
      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: 16,
          border: '1px solid #ddd',
          borderRadius: 8,
          overflow: 'hidden'
        }}
      >
        <thead style={{ backgroundColor: '#f5f5f5' }}>
          <tr>
            <th style={{ width: 40, textAlign: 'center', padding: '8px' }}>
              <input
                type='checkbox'
                // checked={allSelected}
                ref={el => {
                  if (el) el.indeterminate = partiallySelected
                }}
                onChange={e => handleSelectAll(e.target.checked)}
              />
            </th>
            {defaultColumns?.map((cols: any) => {
              return (
                <th
                  style={{
                    textAlign: 'left',
                    padding: '12px 16px',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleSort('name')}
                >
                  {cols?.name}{' '}
                  {cols?.meta?.sort && (
                    // <Icon
                    //   data={sortOrder === 'asc' ? "FaArrowUp" : "FaArrowDown"}
                    //   size={12}
                    // />
                    <div>
                      icon
                    </div>
                  )}
                </th>
              )
            })}
            <th style={{ width: 60, textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map(user => (
              <tr
                key={user.id}
                style={{
                  borderTop: '1px solid #e5e5e5',
                  borderColor: thisRecordSelectedOrNot(user.id)
                    ? lockedByCurrentUser(user.id)?'#72E943':'#F11F21'
                    : 'white'
                  // backgroundColor: thisRecordSelectedOrNot(user.id)
                  //   ? lockedByCurrentUser(user.id)?'#72E943':'#F11F21'
                  //   : 'white'
                }}
              >
                <td style={{ textAlign: 'center', padding: '8px' }}>
                  <input
                    type='checkbox'
                    checked={thisRecordSelectedOrNot(user.id)}
                    onChange={e => handleSelectRow(user.id, e.target.checked,user?.name)}
                  />
                </td>
                <td style={{ padding: '12px 16px' }}>{user.name}</td>
                <td style={{ padding: '12px 16px' }}>{user.email}</td>
                <td style={{ textAlign: 'center' }}>
                  <Button
             
                    view='flat'
                    onClick={() => handleDelete(user.id)}
                  >
                    <Icon data={"IoTrashBinOutline"} />
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: 16 }}>
                <Text color='secondary'>No users found</Text>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
