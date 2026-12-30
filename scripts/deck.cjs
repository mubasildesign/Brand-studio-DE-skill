const Pptx=require('pptxgenjs')
function newDeck(theme){
 const {heading,body,ink,paper}=theme
 if(!heading||!body||![ink,paper].every(x=>/^[0-9a-f]{6}$/i.test(x)))throw Error('Supply heading, body, ink and paper')
 const deck=new Pptx()
 deck.layout='LAYOUT_WIDE'
 deck.theme={headFontFace:heading,bodyFontFace:body,lang:theme.lang||'en-US'}
 deck.author=theme.author||'';deck.title=theme.title||''
 function slide(){
  const s=deck.addSlide();s.background={color:paper}
  return s
 }
 function text(s,copy,options={},display=false){
  s.addText(copy,{fontFace:display?heading:body,fontSize:display?32:18,color:ink,margin:0,...options})
 }
 function logo(s,{path,width,height,x,y,w}){
  if(![width,height,w].every(n=>Number.isFinite(n)&&n>0))throw Error('Positive source dimensions and placed width required')
  s.addImage({path,x,y,w,h:w*height/width,objectName:'BrandLogo',altText:theme.name||'Logo'})
 }
 return {deck,slide,text,logo}
}
module.exports={newDeck}
