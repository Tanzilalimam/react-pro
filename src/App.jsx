// import Function "file path"
import One from "./components/Heading";
import Box from "./components/Box";
import Navbar from "./components/sections/navbar/Nav";
import Banner from "./components/sections/banner/Banner";
import Counter from "./components/sections/counter/Counter";

function App() {
  console.log('react import export');

  // return (
  //   <>
  //     <h1>1st react</h1>
  //     {/* <One txt='heading 1' title='a' turtle='monu' animal='tiger' fish='shark' bird='owl'/> */}
  //     {/* <One txt='heading 2' animal='tiger'/> */}
  //     {/* <One txt='heading 3' fish='shark'/> */}
  //     {/* <One txt='heading 4' bird='owl'/> */}
  //   </>
  // )
  return(
    <>
      <One txt="heading 1" title="a" style="head" color="red"/>
      <Box className="box">
          <div className="para">
            <p>Lorem ipsum dolor sit amet consectetur.</p>
          </div>
      </Box> 
      <Box className="box2">
        <h3>header 3</h3> 
        <img src="./img/img.jpeg" alt="not found" />
      </Box>
      <Navbar></Navbar>
      <Banner></Banner>
      <Counter></Counter>
    </>
  )
}

export default App

// The tag <one> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.