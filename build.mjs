import {build} from 'vite'
import {writeFileSync} from 'node:fs'
const result=await build({build:{assetsInlineLimit:1000000,write:false,rolldownOptions:{input:'app.html'}}})
const files=[result].flat()[0].output
const html=files.find(f=>f.fileName==='app.html').source
const css=files.find(f=>f.fileName.endsWith('.css')).source
const js=files.find(f=>f.type==='chunk').code
writeFileSync('index.html',html.replace(/<link [^>]+>/,'').replace(/<script[^>]*><\/script>/,()=>'<style>'+css+'</style><script type="module">'+js.replaceAll('</script','<\\/script')+'</script>'))

