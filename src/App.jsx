import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { countAtom } from "./store/atoms/Count";

function App() {
  
  return (
   <div>
    <RecoilRoot>
      <Count />
    </RecoilRoot>               {/* This part displays. (count component) */}
   </div>
  )
}

function Count(){
  console.log("re-rendered!")
  return(
  <div>
    <CountRendered />
    <Buttons />
  </div>
  )
}

function CountRendered(){
  const count = useRecoilValue(countAtom);
  return(
  <div>
    {count}
    <EvenCountsRenderer />
  </div>
  )
}

function EvenCountsRenderer(){
  const count = useRecoilValue(countAtom)
  return(
    <div>
      {(count % 2 == 0) ? "It is Even" : null}
    </div>
  )
}

function Buttons(){
 
  const setCount = useSetRecoilState(countAtom);
  console.log("buttons re-rendered")

  return(
  <div>
    <button onClick={() => {
        setCount(count => count + 1)
    }}>Increase</button>
  
    <button onClick={() => {
        setCount(count => count - 1)
    }}>Decrease</button>
  </div>
  )
}

export default App
