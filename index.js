require('dotenv').config();
const {Client,GatewayIntentBits,ActivityType}=require('discord.js');
const client=new Client({intents:[GatewayIntentBits.Guilds]});
client.once('ready',()=>{
 console.log(`Conectado como ${client.user.tag}`);
 client.user.setActivity('Protegiendo Dimensión X',{type:ActivityType.Watching});
});
client.login(process.env.TOKEN);
