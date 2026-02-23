import React, { useEffect } from 'react'
import Timer from './Timer'
import { useCommon } from '../../hooks/UseCommon'

function PageTitleAndTimer({title}) {
    const {resetTimer} =useCommon()
    useEffect(()=>{
        resetTimer()
    },[])
  return (
     <div className="flex justify-between items-center mb-6 border-b-2 border-mdl-navy/20 pb-4">
        <div>
          <h2 className="text-2xl font-black text-mdl-navy uppercase tracking-tight">
    {title}
          </h2>
        </div>
        <div className="flex flex-col items-end">
          <Timer />
        </div>
      </div>
  )
}

export default PageTitleAndTimer
