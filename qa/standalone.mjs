import {readFileSync, readdirSync, writeFileSync} from 'node:fs'

const read = file=>readFileSync('dist/'+file,'utf8')
const uri = (file,mime)=>'data:'+mime+';base64,'+readFileSync('dist/'+file).toString('base64')
const images={}
for(const name of readdirSync('dist')){
  if(name.endsWith('.webp'))images[name]=uri(name,'image/webp')
}
images['mark.svg']=uri('mark.svg','image/svg+xml')
const html=read('index.html')
  .replace('./mark.svg',images['mark.svg'])
  .replace(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/,(_,file)=>{
    const css=read(file).replace(/url\(\.\/([^)]+\.woff2)\)/g,(_,font)=>'url('+uri('assets/'+font,'font/woff2')+')')
    return '<style>'+css+'</style>'
  })
  .replace(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/,(_,file)=>
    '<script>window.demoImages='+JSON.stringify(images)+'</script><script type="module">'+read(file).replaceAll('</script','<\\/script')+'</script>')
  .replace('</body>',()=>'<template id="licenses">'+read('licenses.txt').replaceAll('<','&lt;')+'</template></body>')
writeFileSync('Mohammadi-Tools.html',html)

