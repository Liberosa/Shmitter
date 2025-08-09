import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeFollowers, changeFollowing} from "../actions/userAction.js";


const Stats = () => {
    const {followers, following} = useSelector(state => state.stats);
    const {name} = useSelector(state => state.user);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeFollowers(followers - 1))

                    }}
                    onClick={() => dispatch(changeFollowers(followers + 1))}>
                    Followers: {followers}
                </div>
                <div
                    onContextMenu={(e) => {
                        e.preventDefault();

                        dispatch(changeFollowing(following - 1))
                    }}
                    onClick={() => dispatch(changeFollowing(following + 1))}>
                    Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;