const extension = 'png'
const defaults = {version:1,hair:1,hat:0,gift:0,pet:true,glasses:false,bag:false,phone:false}
let state = {...defaults}
const find = selector => document.querySelector(selector)
const cards = []
const variants = ['Original','Character']
const groups = [
  ['version','Phiên bản',['Ver 1','Ver 2','Ver 3']],
  ['hair','Kiểu tóc',['Kiểu 1','Kiểu 2']],
  ['hat','Mũ Giáng sinh',variants],
  ['gift','Túi quà',variants]
]
function source(name){return 'assets/'+name+'.'+extension}
function addCard(parent,key,value,label){
  const button=document.createElement('button')
  const canvas=document.createElement('canvas')
  canvas.width=320
  canvas.height=key==='version'?320:key==='hair'?180:240
  button.append(canvas,label)
  button.onclick=()=>{
    const optional=key!=='version' && key!=='hair'
    state[key]=optional && state[key]===value ? (value===true?false:0) : value
    render()
  }
  parent.append(button)
  cards.push({button,canvas,key,value})
}
for(const [key,title,options] of groups){
  const box=document.createElement('div')
  box.id=key
  box.innerHTML='<h2>'+title+'</h2><div class="cards" role="group" aria-label="'+title+'"></div>'
  options.forEach((label,i)=>addCard(box.lastChild,key,i+1,label))
  find('#choices').append(box)
}
for(const [key,title] of Object.entries({pet:'Linh vật',glasses:'Kính',bag:'Túi đeo chéo'})){
  addCard(find('#extras'),key,true,title)
}
// Crop only the thumbnail. Local file URLs may block reading canvas pixels.
const fallback={pet:[290,164,106,86],phone:[146,334,48,50],bag:[140,258,150,125],glasses:[95,170,210,76],hat:[75,30,290,126],gift:[30,310,115,145]}
function preview(canvas,key,names){
  const name=names.join('+')
  if(canvas.dataset.name===name)return
  canvas.dataset.name=name
  const images=names.map(()=>new Image())
  const img=images[0]
  function draw(){
    if(canvas.dataset.name!==name)return
    const tmp=document.createElement('canvas')
    tmp.width=400
    tmp.height=Math.max(1,Math.round(400*img.height/img.width))
    const ctx=tmp.getContext('2d')
    ctx.drawImage(img,0,0,tmp.width,tmp.height)
    if(images[1]?.naturalWidth)ctx.drawImage(images[1],0,0,tmp.width,tmp.height)
    let rect=fallback[key]||[0,0,tmp.width,tmp.height]
    try{
      const pixels=ctx.getImageData(0,0,tmp.width,tmp.height).data
      let left=400,right=-1,top=tmp.height,bottom=-1
      for(let i=3;i<pixels.length;i+=4){
        if(pixels[i]<12)continue
        const x=(i>>2)%400,y=Math.floor(i/1600)
        left=Math.min(left,x);right=Math.max(right,x)
        top=Math.min(top,y);bottom=Math.max(bottom,y)
      }
      if(right>=0)rect=[left,top,right-left+1,bottom-top+1]
    }catch{}
    const [x,y,w,h]=rect
    const height=key==='hair'?h*.53:h
    const out=canvas.getContext('2d')
    out.clearRect(0,0,canvas.width,canvas.height)
    const scale=Math.min(canvas.width/w,canvas.height/height)
    out.drawImage(tmp,x,y,w,height,(canvas.width-w*scale)/2,(canvas.height-height*scale)/2,w*scale,height*scale)
  }
  img.onload=draw
  if(images[1])images[1].onload=()=>{if(img.naturalWidth)draw()}
  images.forEach((image,i)=>{image.src=source(names[i])})
}
function characterLayers({version,hair,bag}){
  if(version===3)return [bag?'v3-bag':'v3']
  const base='v'+version+'-hair1'
  return hair===2?[base,'hair2']:[base]
}
function layers(s){
  const variant = ['','original','character']
  const [base,hair]=characterLayers(s)
  return [
    base,
    s.version===1 && s.phone && 'phone',
    s.version<3 && s.bag && 'bag',
    hair,
    s.glasses && 'glasses',
    s.hat && 'hat-'+variant[s.hat],
    s.gift && 'gift-'+variant[s.gift],
    s.pet && 'pet'
  ].filter(Boolean)
}
function render(){
  find('#hair').hidden=state.version===3
  for(const {button,canvas,key,value} of cards){
    button.hidden=key==='phone' && state.version!==1
    button.setAttribute('aria-pressed',state[key]===value)
    if(button.hidden || (key==='hair' && state.version===3))continue
    const names=key==='version'||key==='hair'?characterLayers({...state,[key]:value}):
      [value===true?key:key+'-'+variants[value-1].toLowerCase()]
    preview(canvas,key,names)
  }
  find('[role=alert]').textContent=''
  find('figure').replaceChildren(...layers(state).map(name=>{
    const image = new Image()
    image.alt=''
    image.onerror=()=>{if(image.isConnected) find('[role=alert]').textContent+='Thiếu ảnh '+name+'.'+extension+' '}
    image.src=source(name)
    return image
  }))
}
find('#reset').onclick=()=>{state={...defaults};render()}
render()
