// 
import { BrowserRouter as Router, Navigate, Route,Routes,useLocation } from "react-router"
import { Button } from '@mui/material';
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { setCredentials, logout } from "./store/authSlice";
import Box from '@mui/material/Box';
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetails from "./components/ActivityDetails";
import HomePage  from "./pages/HomePage";




const ActivitiesPage = () => {
  return(
    <Box sx={{ p:1,background: 'linear-gradient(135deg, #ecbcf1ff 0%, #f5a1acff 100%)', borderRadius:'10px'}}>
      <ActivityForm onActivityAdded ={() => window.location.reload()}/>
      <ActivityList />
    </Box>
  );
}

function App() {

  const{token, tokenData, logIn, logOut, isAuthenticated} = useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if(token){
      dispatch(setCredentials({token,user:tokenData}));
      setAuthReady(true);
    }
  },[token, tokenData,dispatch]);



  return (
    <Router>
      {!token ?(
      <Button variant="contained" onClick={()=>{logIn();}}>LOGIN</Button>
      ):(
        <div>
          {/* <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}> */}
            {/* <Button variant="contained" onClick={()=>{logIn();}}>LOGOUT</Button> */}
            <Routes>
              <Route path="/home" element={<HomePage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/activities/:id" element={<ActivityDetails />} />
              <Route path="/" element={token? <Navigate to="/home" replace /> :
                                          <div>Welcome, Please Login!</div>}/>
            </Routes>
          {/* </Box> */}
        </div>
      )}
      
    </Router>
  )
}

export default App
