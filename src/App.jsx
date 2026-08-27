import { useState, useEffect } from 'react'

import './App.css'
import { createTheme, ThemeProvider } from '@mui/material'
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import './18next'
import { useTranslation } from 'react-i18next';
import axios from 'axios'
/// تغي  اللغة 
import moment, { locales } from 'moment/moment' 
import 'moment/locale/ar'


moment.locale('ar')
/// تغير  اللغة 

const them = createTheme({
  typography:{
    fontFamily:["gog-font"],

       allVariants: {
      fontWeight: 400,
    },
  }
})
function App() {
const {t, i18n} = useTranslation();


const [datelAndTimee,  setdatelAndTimee] = useState("");

const [temp, setTemp]= useState({
  number:null,
  description : null,
  min:null,
  max:null, 
  sity:null,
    icon:null
})
const [loacles,  setlocalse] = useState("ar")
const dirction = loacles === "ar" ? "rtl" : "ltr"


function handelChangeLang(){
if(loacles == "en"){
setlocalse("ar")
i18n.changeLanguage("ar")
moment.locale('ar')
}
else{
  setlocalse("en")
i18n.changeLanguage("en")
moment.locale('en')
}
  setdatelAndTimee(moment().format('D MMMM YYYY، h:mm:ss a'))
}


useEffect(()=>{
i18n.changeLanguage("ar")
},[])

 
useEffect(() => {
/// تغير  اللغة 
    moment.locale('ar')
    console.log(moment.locale()) // تحقق
    setdatelAndTimee(moment().format('D MMMM YYYY، h:mm:ss a'))
/// تغير  اللغة 

  let cancelAxios;
axios.get(
  "https://api.openweathermap.org/data/2.5/weather?lat=33.89&lon=9.80&appid=1ff642ffaf5d31a669cab117cd4ee728",
{
  cancelToken :new axios.CancelToken((c)=>{
    cancelAxios = c 
  })
}

)

    .then((response) => {
      const  getTemp = Math.round (response.data.main.temp - 273.15)
      console.log(getTemp);
      console.log(response)
      setTemp(getTemp)
const iconsWather = response.data.weather[0].icon
const  nameofsity = response.data.name
const mine =Math.round(response.data.main.temp_min -  273.15);
const maxx =Math.round(response.data.main.temp_max  -  273.15) ;
const discrptions= response.data.weather[0].description;
console.log(mine, maxx, discrptions)
console.log(iconsWather)
setTemp({
  number:getTemp,
  min :mine,
  max: maxx,
  description:discrptions,
  sity: nameofsity,  
  icon: `https://openweathermap.org/img/wn/${iconsWather}@2x.png`
})


    })
    .catch((error) => {
      console.log(error);
    });
    return()=>{
      console.log("canceling")
      cancelAxios();
    }
}, []); 
  
  return (
    <> 

    
        <Container>
<ThemeProvider theme={them}>
  <div   style={{
    height:"100vh",
    display: "flex",
    justifyContent: "center",
  textAlign:"center",
  alignItems:"center", 
  flexDirection:"column"
  }}>
 {/* CARD */}
<div  style={{background:"rgb(28 52 91 / 36%)", color:"white", padding:"10px", borderRadius:"15px", boxShadow:"0px 11px 1px rgba(0,0,0,0.05)"}} >

  {/* CONTENT */}
  <div>

    {/* CITY & TIME */}
    <div style={{display:"flex", alignItems:"end",justifyContent:"start "}} dir={dirction}>
         <Typography variant="h2" gutterBottom style={{marginRight:"20px", fontSize:"40px"}}>
     {t(temp.sity)}
   
      </Typography>
   
    <Typography variant="h4" gutterBottom style={{marginRight:"20px",fontSize:"15px", maxWidth:"150px", marginTop:"-70px"}}>
       {datelAndTimee}
      </Typography>
      
    </div>
    {/* == CITY & TIME == */}

    <hr />

    {/* DEGREE & DESCRIPTION */}
    <div style={{display:'flex', gap:"50px"}} dir={dirction}>
      <div>
        <div style={{display:'flex',  alignItems:"center",justifyContent:"center"}}>
            <Typography variant="h1" gutterBottom style={{margin: 0, marginRight: "20px",}}>
       {temp.number}
      </Typography>
      <img src= {temp.icon} />

        </div>

<div>
       <Typography variant="h6" gutterBottom style={{marginRight:"20px", textAlign:"right"}}>
        {t(temp.description)}
      </Typography>

</div>
<div style={{display:'flex', gap:"15px" ,justifyContent: "flex-end"}}>
    <h5> {t("Min")} </h5>
    <h5>|</h5>
  <h5>{t("Max")}</h5>
</div>
      </div>
          <div>
<CloudIcon
  sx={{
    color: "white",
    fontSize: "100px",
  }}
/>

    </div>


    </div>

    {/* == DEGREE & DESCRIPTION == */}

  </div>
  {/* == CONTENT == */}

</div>
{/* == CARD == */}

<div  style={{    width: "100%",
position:'absolute',
left:"-110px",
bottom:"-20px"
    }}>

<Button variant="contained" style={{right:"50px"}} onClick={handelChangeLang}>
{loacles == 'en' ? "Arabic" : "الانجلزي"}
</Button>
</div>
</div>

</ThemeProvider>
    </Container>


  </>
  )
}

export default App
