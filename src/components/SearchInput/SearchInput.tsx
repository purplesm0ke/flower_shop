import {CiSearch} from "react-icons/ci";
import styles from "./SearchInput.module.css";

export const SearchInput = (props) => {
    return (
        <div className='position-relative'>
            <input className={`border-pink-400 border-2 rounded-sm p-1 ${styles.inputSearch}`} type="text" placeholder="Поиск" {...props}/>
            <CiSearch className={styles.CiSearch}/>
        </div>
    )
}


