export const CHANGEAVATAR = 'changeAvatar'
export const CHANGESTATFOLLOWING = 'changeStatFollowing'
export const CHANGESTATFOLLOWERS = 'changeStatFollowers'
export const CHANGEUSERNAME = 'changeUsername'

export const changeAvatar = avatar => ({
    type: CHANGEAVATAR,
    payload: avatar,
})

export const  changeStatFollowing= following => ({
    type:CHANGESTATFOLLOWING,
    payload:following,
})
export const changeStatFollowers= followers => ({
    type:CHANGESTATFOLLOWERS,
    payload:followers,
})

export const changeUsername= name => ({
    type:CHANGEUSERNAME,
    payload:name,
})