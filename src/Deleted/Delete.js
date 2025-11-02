import React , {useContext} from 'react';
import './style.css';
import { store } from '../Table/contact';
import { deleteContactsController } from '../controllers/contactController';

const Delete = (props) => {
    const [popup, setpopup]=useContext(store)
    
    const deleteHandler=()=>{
        const DelArr = props.value.map((element) => ({ _id: element }));
        (async () => {
                try {
                await deleteContactsController(DelArr);
                setpopup(4);
                document.getElementById('name').checked = false;
                let parent = document.getElementById('my_body');
                const inputelements = parent.getElementsByTagName('input');
                Array.from(inputelements).forEach((item) => { item.checked = false; });
            } catch (err) {
                console.log(err);
            }
        })();
    }


    return (popup === 3)?(
        <div className='Delete-many'>
            <div>
                <p><i className='material-icons delete-icon'>delete</i></p>
                <h3>Delete Contacts</h3>
                <p className='content-delete'>Sure you want delete this Contacts ?</p>
                <p><span><button className='delete-many' onClick={()=>setpopup(0)}>Cancel</button></span>
                <span>
                    <button className='delete-many-ok' onClick={deleteHandler}>Ok</button>
                </span></p>
            </div>
        </div>
      ):""
}

export default Delete
