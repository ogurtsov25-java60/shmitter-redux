
import {changeAvatar, changeUsername} from "../actions/accountActions.js";
import {useDispatch, useSelector} from "react-redux";

const Avatar = ({size}) => {
    // const {user, changeAvatar} = useContext(ShmitterContext)
    const dispatch = useDispatch();
    const name = useSelector(state => state.name)
    const avatar = useSelector(state => state.avatar)

    return (
        <img
            onClick={() => {
                const url = prompt('Enter a new avatar URL')
                dispatch(changeAvatar(url))
            }}onContextMenu={(e) => {
            e.preventDefault();
            const url = prompt('Enter a new name')
            dispatch(changeUsername(url));}}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    )
}

export default Avatar;