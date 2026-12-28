const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
const i=fs.readFileSync(__dirname+'/frame.png').toString('base64');
await p.setContent(`<style>body{margin:0;width:1080px;height:1920px;background:linear-gradient(transparent 50%,#0008 72%,#0006),url(data:image/png;base64,${i});background-size:cover;font-family:"Liberation Sans","Noto Color Emoji";text-align:center;position:relative}
div{position:absolute;left:90px;right:90px}span{background:#fff;color:#141414;font-weight:700;font-size:58px;line-height:88px;padding:8px 24px;border-radius:16px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.b{color:#fff;font-weight:700;font-size:46px;text-shadow:0 2px 14px #000}</style><div style="top:1075px"><span>There's one man you still<br>think about at night. 🕯️</span></div><div class=b style="top:1295px">Your love reading is here 👇</div>`);
await p.screenshot({path:__dirname+'/story-27-12-tomasz.png'});await b.close()})()
