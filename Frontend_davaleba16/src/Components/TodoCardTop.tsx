import styles from './TodoCardTop.module.css'
import image from '../assets/TodoImg.jpg'

export default function TodoCardTop() {
  return (
    <>
        <div className = {styles.todoCardTop}>
            <img className = {styles.todoCardTopImg} src={image} alt="CoverImg" />
            <div className = {styles.todoCardTxts}>
                <p className = {styles.todoCardDate}>Thur 9</p>
            <p className = {styles.todoCardTime}>6:23 AM</p>
            </div>
        </div>
    </>
  )
}
