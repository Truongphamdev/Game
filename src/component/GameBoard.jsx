import React,{useEffect, useState} from 'react'
import { Score } from './Score';

export const GameBoard = () => {
    const [points,setPoints] = useState([]);
    const [time,setTime] = useState(0);
    const [running,setRunning] = useState(false);
    const [currentPoint,setCurrentPoint] = useState(1);
    const [score,setScore] = useState(0);
    const [restart,setRestart] = useState(false);
    const [wrongId, setWrongId] = useState(null);
    const [allCleared, setAllCleared] = useState(false);
    const [stop, setStopGame] = useState(false);
    const containerWidth = window.innerWidth * 0.98;
    const containerHeight = window.innerHeight * 0.8;
    // hàm để tạo điểm ngẫu nhiên trong vùng chơi
    useEffect(() => {
        const points = []
        for(let i=1;i<=10;i++){
            points.push({id:i,x:Math.random()*(containerWidth-80)+10,y:Math.random()*(containerHeight-80)+10});}
            setPoints(points);
        } 
        , [restart]);
        // hàm để cập nhật thời gian khi trò chơi đang chạy
    useEffect(() => {
        let timer;
        if (running ) {
        timer = setInterval(() => setTime(t => t + 1), 100);
        }
        return () => clearInterval(timer);
    }, [running]);
    // hàm để xử lý khi người chơi click vào điểm
    const handleCLick = (id) => {
        if (currentPoint === id){
            setScore(score + 1);
            setCurrentPoint(currentPoint + 1);
            setPoints(prev=>{
              const updated = prev.filter(point => point.id !== id);
            
            if (updated.length === 0) {
                setAllCleared(true);
                setRunning(false);
            } 
            if(stop === true) {
                setScore(0);
            }
            return updated;
            });
        }
   
        else {
            setWrongId(id);

    }}
    // hàm để khởi động lại trò chơi
    const restartGame = () => {
        setRunning(false)
        setTime(0)
        setRestart(!restart);
        setScore(0);
        setCurrentPoint(1);
        setWrongId(null);
        setAllCleared(false);
    setTimeout(() => {
        setRunning(true);
    }, 50); 
    }
    // hàm cho phép tạm dừng và tiếp tục trò chơi
    const togglePause = () => {
    setRunning(prev => !prev);
};
// hàm stop game 
    const stopGame = () => {
        setStopGame(true);
        setRunning(false);
        setTime(0);
        setRestart(false);
        setAllCleared(false);
        setScore(0);
        setCurrentPoint(1);
        setWrongId(null);
    };

  return (
    <>
    <Score point={score}  time={(time/10).toFixed(1)} restart={<button className='bg-blue-500 text-white p-2 rounded cursor-pointer shadow-md ' onClick={() => {
        restartGame();
    }}>Restart</button>} togglePause={togglePause} running={running} allCleared={allCleared} stop={<button className='bg-red-500 text-white p-2 rounded cursor-pointer shadow-md ' onClick={() => {
        stopGame();
    }}>Stop</button>}/>

 <div className='relative border-2 border-gray-300 
  w-[98%] 
  h-[100vh] md:h-[80vh] 
     m-4'>
        {points.map(p => (
        <div
            key={p.id}
            id={`point-${p.id}`}
            className={`absolute bg-blue-500 text-white text-center rounded-full 
            w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 
            flex items-center justify-center cursor-pointer 
            text-sm sm:text-base md:text-lg ${wrongId === p.id ? 'border-2 border-red-500' : ''}`}
            style={{ top: p.y, left: p.x }}
            onClick={() => handleCLick(p.id)}
        >
            {p.id}
        </div>
        ))}
      <h2 className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
    text-green-500 font-bold text-lg sm:text-2xl md:text-4xl text-center">
  {allCleared && "ALL CLEAR"}
</h2>

    </div>
        </>
  )
}
