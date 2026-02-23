import React from 'react';
import { useCommon } from '../../hooks/UseCommon';

const Timer = () => {
  const { timeLeft } = useCommon();

  /**
   * Optional: Format seconds into MM:SS
   * If you prefer just raw seconds as per your screenshot, 
   * you can use {timeLeft} directly.
   */


  return (
    <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
      <span>Your Session will expire in</span>
      <span className="text-red-600 min-w-2 text-center tabular-nums">{timeLeft}
      </span>
      <span>seconds.</span>
    </div>
  );
};

export default Timer;

//its a pr commit