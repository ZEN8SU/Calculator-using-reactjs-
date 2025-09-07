import styles from "./Display.module.css"
const Display = ({displayValue}) =>{
  return  <input className ={styles.display} type="text" value = {displayValue} readOnly />
  // read only ki wajah se ham use display pe kuch nahi kar payenge , or value display value ko show karega jo throw ho raha he app.jsx se 
}
export default Display;