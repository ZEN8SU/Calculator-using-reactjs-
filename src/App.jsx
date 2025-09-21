import styles from'./App.module.css'
import Display from './components/Display';
import ButtonsContainer from './components/ButtonsContainer';
import {useState} from "react";
function App() {


const[CalVal,setCalVal] = useState("");
const onButtonClick = (ButtonText) =>{  
  if(ButtonText === 'C'){
    setCalVal("");

  }else if(ButtonText === "="){
    const result = eval(CalVal); // eval methode string leke - jo maths expression he oose evaluate karne lag jata he ;
    setCalVal(result);

    }else {
      const newDisplay = CalVal + ButtonText;
      setCalVal(newDisplay);

    }
  }


return(
  <div className = {styles.calculatorWrapper}>
  <div className={styles.calculator} >
   <Display displayValue = {CalVal}></Display>
<ButtonsContainer onButtonClick = {onButtonClick}></ButtonsContainer>
  
  </div>

  </div>
);
}

export default App;
