import Avatar from "./Avatar.tsx";
import {changeFollowers, changeFollowing} from "../slices/statsSlice.ts";
import {useAppDispatch, useAppSelector} from "../app/hooks.ts";


const Stats = () => {
    const {followers, following} = useAppSelector(state => state.stats);
    const {name} = useAppSelector(state => state.user);
    const dispatch = useAppDispatch();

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