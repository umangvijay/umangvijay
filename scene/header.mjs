import fs from 'node:fs'
const base=fs.readFileSync('docs/portfolio/avatar.png').toString('base64')
for(const [id,mobile] of [['umang',false],['umang-small',true]]){
 const filename='assets/'+id+'.svg'
 const svg=fs.readFileSync(filename,'utf8')
 const start=svg.lastIndexOf(mobile?'<g transform="translate(70,20)':'<g transform="translate(-22 -33)')
 const end=svg.indexOf('<text x=',start)
 if(start<0||end<0)throw Error('Missing wordmark')
 const wordmark=svg.slice(start,end)
 const title=svg.slice(0,svg.indexOf('</style>')).split('/* Model */')[0].replace('xmlns:xlink="http://www.w3.org/1999/xlink" ','').replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
 const css='/* Model */.float{animation:move 5s ease-in-out infinite}.orbit{animation:flow 11s linear infinite}@keyframes move{50%{transform:translateY(-5px)}}@keyframes flow{to{stroke-dashoffset:-120}}@media(prefers-reduced-motion:reduce){.float,.orbit{animation:none}}</style>'
 const scene='<defs><linearGradient id="halo" x2="1" y2="1"><stop stop-color="#ff574b"/><stop offset=".54" stop-color="#99264b"/><stop offset="1" stop-color="#322858"/></linearGradient><clipPath id="frame"><circle cx="142" cy="145" r="124"/></clipPath></defs><g transform="'+(mobile?'translate(1 25) scale(.76)':'translate(-1 0)')+'"><circle cx="142" cy="145" r="124" fill="url(#halo)"/><circle cx="142" cy="145" r="132" class="orbit" fill="none" stroke="#ff664b" stroke-width="2" stroke-dasharray="49 5 2 4"/><g clip-path="url(#frame)"><g class="float"><image x="9" y="23" width="263" height="263" xlink:href="data:image/png;base64,'+base+'"/></g></g><path fill="#75ffdf" d="M242 46l4 12 12 4-12 4-4 12-4-12-12-4 12-4zM27 170l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/></g>'
 const shadow='<g id="depth" opacity=".63" transform="translate(0 4)">'+wordmark.replace(/fill="#[0-9a-f]+"/g,'fill="#661529"')+'</g>'
 const bio=svg.slice(end)
 fs.writeFileSync(filename,title+css+scene+shadow+wordmark+bio)
}
