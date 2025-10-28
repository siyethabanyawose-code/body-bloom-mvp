require('dotenv').config();
const 
express=require('express'),bodyParser=require('body-parser'),cors=require('cors');
const app=express();const PORT=process.env.PORT||4000;
app.use(cors());app.use(bodyParser.json());
app.get('/',(req,res)=>res.json({ok:true,message:'Body Bloom server 
running'}));
app.listen(PORT,()=>console.log(`Server listening on 
http://localhost:${PORT}`));
