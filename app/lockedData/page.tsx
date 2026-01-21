'use client'
import { Table } from '@/components/Table'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
let defaultColumns = [
  {
    id: 'id',
    nodeid: 'c6643a677c024e869f58e38c68c2c392',
    name: 'id',
    meta: {
      sort: true
    },
    className: '',
    hide: false,
    isSearch: true,
    isColourIndicator: true,
    ColourIndicatorType: '',
    colourIndicator: [
      {
        key: 'name',
        colorCode: '',
        icon: 'Md1xMobiledata'
      }
    ]
  },
  {
    id: 'lockedby',
    nodeid: 'c6643a677c024e869f58e38c68c2c392',
    name: 'lockedby',
    meta: {
      sort: true
    },
    className: '',
    hide: false,
    isSearch: true,
    isColourIndicator: true,
    ColourIndicatorType: '',
    colourIndicator: [
      {
        key: 'name',
        colorCode: '',
        icon: 'Md1xMobiledata'
      }
    ]
  },
  {
    id: 'mode',
    nodeid: '46e91cedc7564471adc3855fa720c3b9',
    name: 'mode',
    meta: {
      sort: true
    },
    className: '',
    hide: false,
    isSearch: true,
    isColourIndicator: true,
    ColourIndicatorType: 'rounded',
    colourIndicator: [
      {
        key: 'hari',
        colorCode: '#e66b6b',
        icon: ''
      },
      {
        key: 'amar',
        colorCode: '#e5f047',
        icon: 'Md123'
      }
    ]
  },
  {
    id: 'status',
    nodeid: '46e91cedc7564471adc3855fa720c3b9',
    name: 'status',
    meta: {
      sort: true
    },
    className: '',
    hide: false,
    isSearch: true,
    isColourIndicator: true,
    ColourIndicatorType: 'rounded',
    colourIndicator: [
      {
        key: 'hari',
        colorCode: '#e66b6b',
        icon: ''
      },
      {
        key: 'amar',
        colorCode: '#e5f047',
        icon: 'Md123'
      }
    ]
  },
  {
    id: 'expires',
    nodeid: '46e91cedc7564471adc3855fa720c3b9',
    name: 'expires',
    meta: {
      sort: true
    },
    className: '',
    hide: false,
    isSearch: true,
    isColourIndicator: true,
    ColourIndicatorType: 'rounded',
    colourIndicator: [
      {
        key: 'hari',
        colorCode: '#e66b6b',
        icon: ''
      },
      {
        key: 'amar',
        colorCode: '#e5f047',
        icon: 'Md123'
      }
    ]
  }
]
const page = () => {
  const [allDataObject, setallDataObject] = useState([])
  const getData = async () => {
    const res: any = await axios.get('http://192.168.2.86:3108/lockdetails')
    if (res.data) {
      setallDataObject(res.data)
    }
  }

  useEffect(() => {
    getData()
  }, [])
  return (
    <div className='h-[100vh] w-[100vw] '>
        <button onClick={()=>getData()}>getData</button>
      <Table
        className=''
        data={allDataObject}
        columns={defaultColumns}
        edgePadding={true}
        wordWrap={true}
      />
    </div>
  )
}

export default page
