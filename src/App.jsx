
import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";


function App() {
    // const [user, setUser] = useState({
    //     avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    //     name: 'Monster',
    // })
    //
    // const [stats, setStats] = useState({
    //     followers: 42,
    //     following: 12,
    // })

    // const changeAvatar = url => {
    //     setUser({...user, avatar: url || user.avatar})
    // }

    return (
        <div className={'app'}>
                <Navigation/>
                <Body/>
        </div>
    )
}

export default App
