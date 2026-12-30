// Temporary fixtures exercise real PowerPoint generation and the Python checks.
const {newDeck}=require('../scripts/deck.cjs')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert')
const run=require('node:child_process').spawnSync
async function test(){
 const folder=fs.mkdtempSync(path.join(os.tmpdir(),'studio-deck-'))
 const theme={heading:'Example Display',body:'Example Text',paper:'FFFFFF',ink:'111111',requireLogo:true,logoRatio:2}
 const {deck,slide,text,logo}=newDeck(theme)
 const page=slide()
 text(page,'Test heading',{x:1,y:1,w:8,h:1},true)
 text(page,'Editable test',{x:1,y:3,w:9,h:1})
 const mark=path.join(folder,'fixture.svg')
 fs.writeFileSync(mark,'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50"><rect width="100" height="50"/></svg>')
 logo(page,{path:mark,width:100,height:50,x:10,y:1,w:2})
 const fileName=path.join(folder,'test.pptx')
 await deck.writeFile({fileName})
 for(const [overrides,expected] of [[{},0],[{logoRatio:3},1],[{body:'Wrong'},1],[{forbidden:['Editable']},1]]){
  const config=path.join(folder,'theme.json')
  fs.writeFileSync(config,JSON.stringify({...theme,...overrides}))
  const result=run('python3',[path.resolve(__dirname,'../scripts/qa_check.py'),fileName,config],{encoding:'utf8'})
  console.log(result.stdout,result.stderr)
  assert.equal(result.status,expected)
  assert.equal(JSON.parse(result.stdout).taggedLogos,1)
 }
 const fonts=run('python3',[path.resolve(__dirname,'../scripts/embed_fonts.py'),fileName],{encoding:'utf8'})
 assert.match(fonts.stderr,/No embedded fonts found/)
 console.log('Deck checks passed')
}
test().catch(e=>{console.error(e);process.exitCode=1})
