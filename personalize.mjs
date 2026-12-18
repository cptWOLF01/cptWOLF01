import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const photo=fs.readdirSync('.').find(f=>/\.(webp|jpe?g|png)$/i.test(f))
if(!photo)throw Error('Add your streetlight portrait to the repository root.')
const bytes=execFileSync('convert',[process.cwd()+'/'+photo,'-auto-orient','-gravity','center','-resize','280x374^','-extent','280x374','-strip','-quality','91','jpeg:-'])
process.chdir('engine')
const edit=(file,fn)=>fs.writeFileSync(file,fn(fs.readFileSync(file,'utf8')))
const cards=[
['ticket-system','React · Express · PostgreSQL','Organizers publish events and generate seat layouts. I am building temporary seat holds for checkout.'],
['Pothole-Detection-Dash-Cam','Python · YOLO · OpenCV','My final-year project explores how dashcam footage and GPS can identify potholes and map road conditions.'],
['Retro-arcade-potfoio','React · Vite · Three.js','My interactive portfolio turns projects, skills and milestones into levels in a retro pixel arcade.'],
['TheronAI','React · Python · REST APIs','A healthcare portal with a conversational assistant and an interactive symptom checker.']]
edit('lib/projects.js',s=>s.replace(/export const PROJECTS = \[[\s\S]*?\];/,'export const PROJECTS = '+JSON.stringify(cards.map(([repo,stack,desc],i)=>({repo,stack,desc,lang:i%2?'Python':'JavaScript',color:'#EAC16C'})))+';').replace('r.description || p.desc','p.desc').replace(/stack: topics.length [^\n]+/,'stack: p.stack,'))
const rename=s=>s.replaceAll('RISHAB-999','cptWOLF01').replaceAll('Rishab Negi','Himanshu Mahire').replaceAll('Frontend &amp; Full-Stack Engineer','Full-Stack &amp; App Developer').replaceAll('Frontend and Full-Stack Engineer','Full-Stack and App Developer').replaceAll('Frontend & Full-Stack Engineer','Full-Stack and App Developer').replaceAll("Hi, I'm Rishab, a full-stack engineer based in Delhi.","I'm Himanshu, a Computer Engineering student in Pune.").replaceAll('I build fast, friendly apps with React, Node &amp; Flutter.','I build web and mobile apps with React, Node &amp; Flutter.').replaceAll('DELHI, INDIA','PUNE, INDIA').replaceAll("RISHAB'S","HIMANSHU’S").replaceAll('rishab@github','cptWOLF01@github').replaceAll('JS · DART · REACT · NODE','JAVA · REACT · NODE · PY').replaceAll('700 60px','700 52px').replaceAll('rishab-folio.runs-on.dev','himanshu-mahire-arcade.vercel.app').replaceAll('in/rishabnegi30','in/himanshu-mahire-376995363').replaceAll('mailto:rishabn090@gmail.com','https://github.com/cptWOLF01?tab=repositories').replaceAll('rishabn090@gmail.com','@cptWOLF01').replaceAll('EMAIL','GITHUB').replaceAll('SEND MAIL','VIEW CODE').replaceAll('Email @','GitHub @').replaceAll('Email: @','GitHub: @').replaceAll('click to write to me','browse my repositories').replaceAll('#D8B47C','#EBC16B').replaceAll('#F5F0E6','#FFFCF6')
for(const f of fs.readdirSync('lib').filter(x=>x.endsWith('.js')))edit('lib/'+f,rename)
edit('lib/connect.js',s=>s.replace("value: 'himanshu-mahire-arcade.vercel.app'","value: 'Arcade portfolio'").replace("value: 'in/himanshu-mahire-376995363'","value: 'Himanshu Mahire'"))
edit('README.tpl.md',rename)
// Keep the custom static toolbox when the upstream README is generated.
edit('README.tpl.md', s => {
  if (!s.includes('{{LANGUAGES}}')) throw Error('Missing language stack placeholder');
  return s.replace('{{LANGUAGES}}', "<p align=\"center\">\n  <img src=\"widgets/toolbox.svg\" width=\"100%\" alt=\"Technical Arsenal — 28 technology logos\" />\n</p>\n\n{{LANGUAGES}}");
})
fs.renameSync('portraits','unused-portraits')
fs.mkdirSync('portraits')
fs.writeFileSync('portraits/portrait-1.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 374"><defs><pattern id="hmlines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#080709" opacity=".56"/></pattern></defs><rect width="280" height="374" fill="#09090B" rx="12"/><image x="6" y="24" width="268" height="344" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${bytes.toString('base64')}"/><rect x="6" y="24" width="268" height="344" fill="url(#hmlines)"/><path stroke="#ffdc89" opacity=".32" d="M6 24H274"><animateTransform attributeName="transform" type="translate" values="0 0;0 342;0 0" dur="12s" repeatCount="indefinite"/></path><text x="12" y="16" fill="#ebc16b" font-family="monospace" font-size="9">portrait_01   /   cptWOLF01</text></svg>`)
