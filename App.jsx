import './App.scss';
import photo from './assets/photo.jpg';
import frist from './assets/java.jpg';
import full from './assets/FULL.jpg';




function App() {
  return (
    <>
      <section>
        <div id="fristdev">
          <div id="fristleftdev">
            <h1>Bharath Reddy...</h1>
          </div>
          <div id="ristrightdev" >
            <a href="" className='drop' >HOME</a>
            <a href="" className='drop' >SKILLS</a>
            <button id="fristbutton" className='drop'>full screen</button>
          </div>
        </div>
      <div id="seconddev">
       <div id="secndleftdev">
        <h1>Hello,i'm Bharath Reddy</h1>
        <h2> Full Stack and Java Developer</h2>
        <p>I hope your doing well</p>
      
      <div className="buttondev">
        <button id="b1">Hire Me</button>
        <button id="b2">Resume</button>
        </div>
        </div>

        <div id="secindrightdev">
          <img src={photo} alt="Bharath Reddy" />          
         </div>
      </div>

      <h1>My Skills</h1>

      <div id="thrieddev">

  <div id="thrieddevright">
    <div className="skill">
      <div className="skillname">
        <h3>
          <img src={frist} alt="Java Logo" width="40" style={{ marginRight: "8px" }} />
          Java
        </h3>
      </div>
      <div className="bar java">
        <div className="bar-fillcss" style={{ width: "90%" }}>90%</div>
      </div>
    </div>

    <div className="skill">
      <div className="skillname"><h3><i className="fa-brands fa-html5"></i> HTML</h3></div>
      <div className="bar html">
        <div className="bar-fillcss" style={{ width: "90%" }}>90%</div>
      </div>
    </div>

    <div className="skill">
      <div className="skillname"><h3><i className="fa-brands fa-css3-alt"></i> CSS</h3></div>
      <div className="bar css">
        <div className="bar-fillcss" style={{ width: "70%" }}>70%</div>
      </div>
    </div>

    <div className="skill">
      <div className="skillname"><h3><i className="fa-brands fa-js"></i> JavaScript</h3></div>
      <div className="bar js">
        <div className="bar-fillcss" style={{ width: "70%" }}>70%</div>
      </div>
    </div>

    <div className="skill">
      <div className="skillname"><h3><i className="fa-brands fa-react"></i> React JSX</h3></div>
      <div className="bar react">
        <div className="bar-fillcss" style={{ width: "80%" }}>80%</div>
      </div>
    </div>
  </div>

  <div id="thrieddevleft">
    <img src={frist} alt="Profile" />
    <img src={full} alt="Full Image" />
  </div>
</div>








 
       
      </section>
    </>

       

  );
}

export default App;
