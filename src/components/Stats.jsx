import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStatFollowers, changeStatFollowing} from "../actions/accountActions.js";

const Stats = () => {
    // const {user, stats} = useContext(ShmitterContext)
    const name = useSelector(state => state.name)
    const followers = useSelector(state => state.followers)
    const following = useSelector(state => state.following)
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div onContextMenu={(e) => {
                    e.preventDefault();
                   dispatch(changeStatFollowers(-1));
                }} onClick={()=>{
                    dispatch(changeStatFollowers(1));}}
                >Followers: {followers}</div>
                <div onContextMenu={(e) => {
                    e.preventDefault();
                    dispatch(changeStatFollowing(-1));
                }}
                     onClick={()=>{
                         dispatch(changeStatFollowing(1));}}

                >Following: {following}</div>
            </div>
        </div>
    )
}

export default Stats;