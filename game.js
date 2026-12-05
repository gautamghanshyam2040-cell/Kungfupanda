import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas=document.querySelector('#world');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.22;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x91a99b);
scene.fog=new THREE.FogExp2(0x91a99b,.012);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,180);
camera.position.set(0,5.1,10.8);

scene.add(new THREE.HemisphereLight(0xe8f5ee,0x5b493b,2.0));
const sun=new THREE.DirectionalLight(0xffe3b2,3.1);sun.position.set(-7,13,7);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-18;sun.shadow.camera.right=18;sun.shadow.camera.top=18;sun.shadow.camera.bottom=-18;sun.shadow.bias=-.00025;scene.add(sun);
const fill=new THREE.DirectionalLight(0x9bd8d0,1.25);fill.position.set(8,6,-8);scene.add(fill);

const mat=(color,rough=.78,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const mats={
fur:mat(0xf3eee2),black:mat(0x171d20),dark:mat(0x222b2a),skin:mat(0x4a3027),cream:mat(0xffe9c8),
cloth:mat(0x9b392d),gold:mat(0xd8a84f,.36,.55),jade:mat(0x4db5a0,.28,.25),
wood:mat(0x64452e),stone:mat(0x78877d),leaf:mat(0x365d48),red:mat(0x9f3435)
};
function mesh(geo,material,parent,pos=[0,0,0],scale=[1,1,1]){const o=new THREE.Mesh(geo,material);o.position.set(...pos);o.scale.set(...scale);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function group(parent,pos=[0,0,0]){const g=new THREE.Group();g.position.set(...pos);parent.add(g);return g}
function sphere(parent,m,p,s){return mesh(new THREE.SphereGeometry(1,32,24),m,parent,p,s)}
function box(parent,m,p,s,r=.08){const o=mesh(new THREE.BoxGeometry(...s),m,parent,p);return o}
function cylinder(parent,m,p,r1,r2,h){return mesh(new THREE.CylinderGeometry(r1,r2,h,24),m,parent,p)}

function makeArena(){
 const floor=mesh(new THREE.CircleGeometry(15,96),mat(0x827c69),scene,[0,-.12,0]);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const disk=mesh(new THREE.CircleGeometry(7.5,96),mat(0xb9a47c),scene,[0,-.095,0]);disk.rotation.x=-Math.PI/2;
 const ring=mesh(new THREE.RingGeometry(6.9,7.12,96),mats.gold,scene,[0,-.075,0]);ring.rotation.x=-Math.PI/2;
 for(let i=0;i<16;i++){const a=i*Math.PI/8;const p=group(scene,[Math.cos(a)*7.02,-.05,Math.sin(a)*7.02]);const t=mesh(new THREE.BoxGeometry(.11,.035,.11),mats.gold,p,[0,0,0]);}
 // stone paving seams
 for(let i=0;i<24;i++){const a=i*Math.PI/12;const line=mesh(new THREE.BoxGeometry(.035,.012,14),mat(0x6b6d5f),scene,[0,-.075,0]);line.rotation.y=a;}
 // distant mountain silhouettes
 for(let i=0;i<9;i++){const x=(i-4)*5.2;const h=5+((i*7)%5);const m=mesh(new THREE.ConeGeometry(4.5,h,5),mat(i%2?0x526d65:0x62796c),scene,[x,h*.42,-23-(i%3)*3]);m.rotation.y=i*.6}

function makeArena() {
    // Main floor
    const floor = mesh(
        new THREE.CircleGeometry(15, 96),
        mat(0x827c69),
        scene,
        [0, -0.12, 0]
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;

    // Central arena disk
    const disk = mesh(
        new THREE.CircleGeometry(7.5, 96),
        mat(0xb9a47c),
        scene,
        [0, -0.095, 0]
    );
    disk.rotation.x = -Math.PI / 2;

    // Gold border ring
    const ring = mesh(
        new THREE.RingGeometry(6.9, 7.12, 96),
        mats.gold,
        scene,
        [0, -0.093, 0]
    );
    ring.rotation.x = -Math.PI / 2;

    // Decorative gold blocks
    for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        const p = group(scene, [
            Math.cos(a) * 7.02,
            -0.088,
            Math.sin(a) * 7.02
        ]);

        mesh(
            new THREE.BoxGeometry(0.11, 0.035, 0.11),
            mats.gold,
            p,
            [0, 0, 0]
        );
    }

    // Stone paving seams
    for (let i = 0; i < 24; i++) {
        const a = i * Math.PI / 12;

        const line = mesh(
            new THREE.BoxGeometry(0.035, 0.012, 14),
            mat(0x6b6d5f),
            scene,
            [0, -0.089, 0]
        );

        line.rotation.y = a;
    }

    // Distant mountain silhouettes
    for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 5.2;
        const h = 5 + ((i * 7) % 5);

        const m = mesh(
            new THREE.ConeGeometry(4.5, h, 5),
            mat(i % 2 ? 0x526d65 : 0x62796c),
            scene,
            [x, h * 0.42, -23 - (i % 3) * 3]
        );

        m.rotation.y = i * 0.6;
    }
}
 // lanterns and bamboo clumps
 for(let side of [-1,1])for(let i=0;i<4;i++){let x=side*(9+i*.9),z=-4-i*4;const trunk=cylinder(scene,mat(0x61764b),[x,3,z],.09,.14,6);for(let j=0;j<7;j++){const leaf=sphere(scene,mats.leaf,[x+(Math.sin(j*3+i)*.7),4.2+j*.32,z+Math.cos(j*2)*.4],[.16,.65,.12]);leaf.rotation.z=(j%2?-.5:.5)}}
 // lanterns
 for(let x of [-9,9]){const pole=cylinder(scene,mats.wood,[x,2.1,-1],.09,.12,4.2);const lamp=box(scene,mat(0xe4a84e,.3),[x,3.65,-1],[.65,.8,.65]);lamp.material.emissive=new THREE.Color(0x9b4815);lamp.material.emissiveIntensity=.35;const cap=mesh(new THREE.ConeGeometry(.55,.35,4),mats.dark,scene,[x,4.22,-1]);}
 // floating motes
 const dustGeo=new THREE.BufferGeometry(),pts=[];for(let i=0;i<240;i++)pts.push((Math.random()-.5)*35,Math.random()*9,(Math.random()-.5)*34);
 dustGeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xffdf9c,size:.055,transparent:true,opacity:.55}));scene.add(dust);
 return {dust};
}

function createPanda(){
 const root=group(scene,[0,0,3.0]);const rig=group(root);
 // legs
 const legs=[];
 for(let x of [-.34,.34]){const leg=group(rig,[x,.48,0]);sphere(leg,mats.black,[0,-.17,0],[.27,.43,.3]);sphere(leg,mats.black,[0,-.43,-.17],[.32,.18,.43]);legs.push(leg)}
 // belly and torso
 sphere(rig,mats.fur,[0,1.15,0],[.72,.83,.53]);
 sphere(rig,mats.cream,[0,1.08,-.43],[.49,.59,.16]);
 const sash=mesh(new THREE.TorusGeometry(.55,.085,12,48),mats.cloth,rig,[0,.86,0]);sash.rotation.x=Math.PI/2;
 // belt buckle
 box(rig,mats.gold,[0,.88,-.56],[.24,.19,.08]);
 // arms
 const arms=[];
 for(let x of [-.73,.73]){const arm=group(rig,[x,1.55,0]);const upper=sphere(arm,mats.black,[0,-.24,0],[.24,.48,.26]);const fore=sphere(arm,mats.fur,[0,-.65,-.04],[.22,.36,.23]);const fist=sphere(arm,mats.black,[0,-.94,-.12],[.25,.22,.24]);arms.push({arm,upper,fore,fist,side:Math.sign(x)})}
 // head
 const head=group(rig,[0,2.18,-.02]);sphere(head,mats.fur,[0,0,0],[.72,.68,.62]);
 // ears
 for(let x of [-.56,.56])sphere(head,mats.black,[x,.48,0],[.25,.27,.22]);
 // eye patches, eyes
 for(let x of [-.29,.29]){const patch=sphere(head,mats.black,[x,.08,-.53],[.24,.31,.12]);patch.rotation.z=x<0?-.35:.35;sphere(head,mat(0xfff6df),[x,.11,-.635],[.105,.13,.035]);sphere(head,mats.black,[x,.105,-.67],[.052,.075,.025]);}
 sphere(head,mats.black,[0,-.2,-.59],[.18,.12,.11]);
 const mouth=mesh(new THREE.TorusGeometry(.14,.025,8,24,Math.PI),mats.black,head,[0,-.34,-.55]);mouth.rotation.z=Math.PI;
 // eyebrows and head tuft
 for(let x of [-.3,.3]){const brow=box(head,mats.black,[x,.32,-.61],[.23,.07,.06]);brow.rotation.z=x<0?-.2:.2}
 const tuft=mesh(new THREE.ConeGeometry(.14,.36,8),mats.fur,head,[0,.67,.05]);tuft.rotation.z=-.2;
 // wrist wraps
 for(const a of arms){const wrap=mesh(new THREE.TorusGeometry(.22,.055,8,24),mats.gold,a.arm,[0,-.69,-.04]);wrap.rotation.x=Math.PI/2}
 return {root,rig,head,arms,legs,health:100,energy:0,attack:0,attackTotal:0,attackType:'punch',block:false,hitFlash:0};
}

function createBoss(){
 const root=group(scene,[0,0,-4.0]);const rig=group(root);
 const fur=mat(0x63707c),armor=mat(0x252b35),steel=mat(0x9ca6a9,.3,.65),eye=mat(0xffd18b,.3);
 sphere(rig,fur,[0,1.1,0],[.68,.85,.48]);
 sphere(rig,armor,[0,.65,-.03],[.72,.28,.53]);
 for(let x of [-.33,.33]){sphere(rig,fur,[x,.45,0],[.27,.42,.28]);sphere(rig,armor,[x,.19,-.16],[.3,.17,.4])}
 const head=group(rig,[0,2.12,0]);sphere(head,fur,[0,0,0],[.63,.58,.54]);
 for(let x of [-.47,.47]){const ear=mesh(head,new THREE.ConeGeometry(.16,.7,8),fur,[x,.48,0]);ear.rotation.z=x<0?.55:-.55}
 for(let x of [-.24,.24]){sphere(head,armor,[x,.04,-.48],[.19,.25,.1]);sphere(head,eye,[x,.06,-.56],[.055,.07,.025])}
 sphere(head,mat(0x20252b),[0,-.22,-.52],[.17,.1,.08]);
 const arms=[];
 for(let x of [-.75,.75]){const a=group(rig,[x,1.5,0]);sphere(a,fur,[0,-.28,0],[.25,.49,.27]);sphere(a,fur,[0,-.7,-.05],[.25,.32,.24]);sphere(a,armor,[0,-.93,-.12],[.27,.22,.25]);arms.push(a)}
 for(let x of [-.35,.35]){const spike=mesh(rig,new THREE.ConeGeometry(.12,.6,7),steel,[x,1.8,.38]);spike.rotation.x=-.5}
 return {root,rig,head,arms,health:100,attack:0,hitFlash:0,styleMaterials:{fur,armor,steel,eye},styleIndex:0};
}

const arena=makeArena();const hero=createPanda();let boss=createBoss();
let round=0,paused=false,ended=false,heroHealth=100,energy=0,level=1,comboCount=0,comboTimer=0;
const rounds=[{name:'THE SNOW LEOPARD',boss:'TAI LUNG',power:'JADE FIST',desc:'A master of ruthless pressure.'},{name:'THE PEACOCK',boss:'LORD SHEN',power:'CHI DODGE',desc:'A cunning enemy with swift strikes.'},{name:'THE SPIRIT WARRIOR',boss:'KAI',power:'DRAGON AURA',desc:'A mighty foe from the spirit realm.'},{name:'THE SHAPESHIFTER',boss:'THE CHAMELEON',power:'MYSTIC FORM',desc:'A trickster who changes the fight.'},{name:'THE FINAL TRIAL',boss:'THE LEGION',power:'DRAGON ASCENSION',desc:'Every rival returns for one last test.'}];
const $=s=>document.querySelector(s);
const keys={};let moveTouch={forward:false,back:false,left:false,right:false};
let actionState={block:false};
function showCombo(text){const c=$('#combo');c.textContent=text;c.classList.remove('show');void c.offsetWidth;c.classList.add('show')}
function updateHUD(){
 $('#heroHealth').style.width=Math.max(0,heroHealth)+'%';$('#heroHealthText').textContent=`${Math.ceil(heroHealth)} / 100`;
 $('#heroEnergy').style.width=energy+'%';$('#energyText').textContent=Math.floor(energy)+'%';
 $('#bossHealth').style.width=Math.max(0,boss.health)+'%';$('#bossHealthText').textContent=`${Math.ceil(boss.health)} / 100`;
 $('#level').textContent='LV. '+String(level).padStart(2,'0');
}
function announce(title,sub,fade=true){const e=$('#centerMessage');e.innerHTML=`<strong>${title}</strong><span>${sub}</span>`;e.classList.remove('fade');if(fade)setTimeout(()=>e.classList.add('fade'),2800)}
function setRound(){
 const r=rounds[round];$('#roundName').textContent=`ROUND 0${round+1} · ${r.name}`;$('#bossName').textContent=r.boss;$('#powerName').textContent=r.power;$('#objectiveTitle').textContent=round===4?'FINAL TRIAL':'ROUND '+(round+1)+' OBJECTIVE';$('#objectiveText').textContent=r.desc;
 const palettes=[
  [0x63707c,0x252b35,0x9ca6a9,0xffd18b],
  [0xe8e1d5,0x8e2933,0xc9b5a0,0xffd2a0],
  [0x4d8b79,0x234b45,0x70c5b1,0x9affdb],
  [0x7c9b54,0x4b285f,0xa2d66b,0xffef9a],
  [0x424d66,0x8e3c36,0xd8b36b,0xffe7ad]
 ][round];
 const sm=boss.styleMaterials;sm.fur.color.setHex(palettes[0]);sm.armor.color.setHex(palettes[1]);sm.steel.color.setHex(palettes[2]);sm.eye.color.setHex(palettes[3]);
 boss.health=100+round*15;boss.root.visible=true;boss.root.position.set(0,0,-4.2);hero.root.position.set(0,0,3.2);heroHealth=100;hero.attack=0;hero.attackType='punch';ended=false;
 updateHUD();announce(r.boss,r.desc);
}
const fxParticles=[];
function spawnImpact(position,color,count=14){
 const groupFx=new THREE.Group();groupFx.position.copy(position);scene.add(groupFx);
 const geo=new THREE.SphereGeometry(.055,8,8);const material=new THREE.MeshBasicMaterial({color,transparent:true,opacity:1});
 for(let i=0;i<count;i++){const dot=new THREE.Mesh(geo,material.clone());dot.position.set(0,0,0);dot.userData.velocity=new THREE.Vector3((Math.random()-.5)*5,Math.random()*4+1,(Math.random()-.5)*5);groupFx.add(dot)}
 const ring=new THREE.Mesh(new THREE.RingGeometry(.15,.23,32),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;groupFx.add(ring);
 fxParticles.push({group:groupFx,life:.55,max:.55,ring});
}
function updateFX(dt){
 for(let i=fxParticles.length-1;i>=0;i--){const fx=fxParticles[i];fx.life-=dt;const k=Math.max(0,fx.life/fx.max);
  fx.group.children.forEach((o,j)=>{if(o.userData.velocity){o.position.addScaledVector(o.userData.velocity,dt);o.userData.velocity.y-=7*dt;o.material.opacity=k}});
  fx.ring.scale.setScalar(1+(1-k)*5);fx.ring.material.opacity=k;
  if(fx.life<=0){scene.remove(fx.group);fx.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});fxParticles.splice(i,1)}
 }
}
function attack(type){
 if(paused||ended||hero.attack>0)return;
 hero.attack=type==='kick'?.72:.48;hero.attackTotal=hero.attack;hero.attackType=type;
 const distance=hero.root.position.distanceTo(boss.root.position);
 const toward=new THREE.Vector3().subVectors(boss.root.position,hero.root.position).normalize();
 const forward=new THREE.Vector3(0,0,-1).applyQuaternion(hero.root.quaternion);
 const facing=forward.dot(toward);
 if(distance<3.0&&facing>.12){
   let damage=type==='kick'?19:13;if(level>1)damage+=level*2;
   boss.health=Math.max(0,boss.health-damage);energy=Math.min(100,energy+(type==='kick'?16:11));comboCount++;comboTimer=1.25;
   boss.hitFlash=.22;boss.root.position.addScaledVector(toward,.25);
   showCombo(comboCount>1?`${comboCount} HIT COMBO`:(type==='kick'?'POWER KICK':'JADE STRIKE'));
   if(boss.health<=0)winRound();
 }else{showCombo(type==='kick'?'WHIFF!':'TOO FAR');}
 updateHUD();
}
function special(){
 if(paused||ended||energy<60){showCombo('CHI NEEDS 60%');return}
 energy-=60;const d=hero.root.position.distanceTo(boss.root.position);
 const orb=mesh(new THREE.SphereGeometry(.28,20,16),new THREE.MeshBasicMaterial({color:0x7df2d9}),scene,hero.root.position.clone().add(new THREE.Vector3(0,1.55,-.8)));
 const glow=new THREE.PointLight(0x65ffe0,4,5);orb.add(glow);
 if(d<6){const start=orb.position.clone(),end=boss.root.position.clone().add(new THREE.Vector3(0,1.25,0));const beam=mesh(new THREE.CylinderGeometry(.06,.22,d,16,1,true),new THREE.MeshBasicMaterial({color:0x75ffe0,transparent:true,opacity:.65,side:THREE.DoubleSide}),scene,start.clone().lerp(end,.5));beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3().subVectors(end,start).normalize());setTimeout(()=>{scene.remove(beam);beam.geometry.dispose();beam.material.dispose()},220);
  boss.health=Math.max(0,boss.health-38-level*3);boss.hitFlash=.35;spawnImpact(end,0x7df2d9,34);showCombo('DRAGON CHI BLAST!');if(boss.health<=0)winRound()
 }else showCombo('CHI BLAST MISSED');
 setTimeout(()=>{scene.remove(orb);orb.geometry.dispose();orb.material.dispose()},300);updateHUD();
}
function winRound(){
 ended=true;boss.root.visible=false;level++;energy=Math.min(100,energy+35);
 $('#resultSymbol').textContent='✦';$('#resultEyebrow').textContent=round===4?'THE VALLEY IS SAFE':'TRIAL COMPLETE';$('#resultTitle').textContent=round===4?'DRAGON WARRIOR!':'VICTORY!';
 $('#resultText').textContent=round===4?'You mastered the Dragon path. The valley celebrates its hero.':`You defeated ${rounds[round].boss}. ${rounds[round+1].power} is now within reach.`;
 $('#nextBtn').textContent=round===4?'PLAY AGAIN':'NEXT ROUND';$('#resultOverlay').classList.remove('hidden');updateHUD();
}
function takeDamage(amount){if(hero.block){amount*=.22;showCombo('BLOCKED!')}heroHealth=Math.max(0,heroHealth-amount);hero.hitFlash=.2;updateHUD();if(heroHealth<=0){ended=true;$('#resultSymbol').textContent='↻';$('#resultEyebrow').textContent='THE JOURNEY CONTINUES';$('#resultTitle').textContent='TRY AGAIN';$('#resultText').textContent='Train your timing and return to the arena.';$('#nextBtn').textContent='RETRY ROUND';$('#resultOverlay').classList.remove('hidden')}}
function doAction(a){if(a==='punch'||a==='kick')attack(a);if(a==='special')special();if(a==='jump'&&hero.root.position.y<.05)hero.vy=7.2;if(a==='block'){hero.block=true;}}}

function bindControls(){
 addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.repeat)return;const k=e.key.toLowerCase();if(k==='j')attack('punch');if(k==='k')attack('kick');if(k===' ')special();if(k==='l')hero.block=true;if(k==='escape')togglePause()});
 addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.key.toLowerCase()==='l')hero.block=false});
 document.querySelectorAll('[data-hold]').forEach(b=>{const a=b.dataset.hold;const on=e=>{e.preventDefault();moveTouch[a]=true};const off=e=>{e.preventDefault();moveTouch[a]=false};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,off))});
 document.querySelectorAll('[data-action]').forEach(b=>{const a=b.dataset.action;b.addEventListener('pointerdown',e=>{e.preventDefault();if(a==='block'){hero.block=true}else doAction(a)});b.addEventListener('pointerup',()=>{if(a==='block')hero.block=false});b.addEventListener('pointercancel',()=>{if(a==='block')hero.block=false})});
}
function togglePause(){paused=!paused;$('#pauseOverlay').classList.toggle('hidden',!paused)}
$('#pauseBtn').addEventListener('click',togglePause);$('#resumeBtn').addEventListener('click',togglePause);
$('#nextBtn').addEventListener('click',()=>{$('#resultOverlay').classList.add('hidden');if(round===4){round=0;level=1;energy=0;heroHealth=100}else round++;setRound()});
bindControls();setRound();
hero.vy=0;
let clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.033);const t=clock.elapsedTime;
 if(!paused){
  // player movement relative to arena camera
  let ix=(keys.d||keys.arrowright||moveTouch.right?1:0)-(keys.a||keys.arrowleft||moveTouch.left?1:0);
  let iz=(keys.s||keys.arrowdown||moveTouch.back?1:0)-(keys.w||keys.arrowup||moveTouch.forward?1:0);
  const moving=Math.hypot(ix,iz)>.08;
  if(moving&&!ended){const len=Math.hypot(ix,iz);ix/=len;iz/=len;hero.root.position.x+=ix*4.1*dt;hero.root.position.z+=iz*4.1*dt;hero.root.position.x=THREE.MathUtils.clamp(hero.root.position.x,-6,6);hero.root.position.z=THREE.MathUtils.clamp(hero.root.position.z,-6,7);hero.root.rotation.y=Math.atan2(ix,-iz)}
  hero.vy-=18*dt;hero.root.position.y+=hero.vy*dt;if(hero.root.position.y<0){hero.root.position.y=0;hero.vy=0}
  const movingBob=moving?Math.sin(t*12)*.045:Math.sin(t*2)*.018;
  hero.rig.position.y=movingBob+(hero.vy>0?.08:0);
  hero.rig.rotation.z=moving?Math.sin(t*10)*.025:0;
  hero.head.rotation.y=Math.sin(t*1.1)*.035;
  const attackPhase=hero.attackTotal>0?1-hero.attack/hero.attackTotal:0;
  const strike=hero.attack>0?Math.sin(Math.min(1,attackPhase*1.25)*Math.PI):0;
  hero.rig.rotation.y=hero.attack>0?(hero.attackType==='kick'?-strike*.22:-strike*.12):0;
  hero.arms.forEach((a,i)=>{const side=a.side;let pose=0;if(hero.block)pose=-.95;if(hero.attack>0&&hero.attackType==='punch')pose=(i===0?-1.45:.35)*strike;if(hero.attack>0&&hero.attackType==='kick')pose=(i===0?-.55:.25)*strike;a.arm.rotation.x=pose+Math.sin(t*5+i*Math.PI)*.025;a.arm.rotation.z=hero.block?side*.75:(hero.attack>0?side*.12*strike:0)});
  hero.legs.forEach((l,i)=>{l.rotation.x=moving?Math.sin(t*12+i*Math.PI)*.5:0;if(hero.attack>0&&hero.attackType==='kick'&&i===0)l.rotation.x=-1.15*strike});
  if(hero.attack>0)hero.attack=Math.max(0,hero.attack-dt);
  if(hero.hitFlash>0)hero.hitFlash-=dt;
  if(!ended&&boss.root.visible){
    const diff=new THREE.Vector3().subVectors(hero.root.position,boss.root.position);diff.y=0;const dist=diff.length();
    if(dist>1.8){const dir=diff.normalize();boss.root.position.addScaledVector(dir,Math.min(1.35*dt,dist-1.75));boss.root.rotation.y=Math.atan2(-dir.x,dir.z)}
    boss.rig.position.y=Math.sin(t*3)*.025;
    boss.arms.forEach((a,i)=>a.rotation.x=Math.sin(t*3+i)*.07);
    boss.attack-=dt;
    if(boss.attack<.32&&boss.attack>0){boss.arms.forEach((a,i)=>a.rotation.x=-.75+Math.sin(t*18)*.18)}
    if(dist<2.0&&boss.attack<=0){takeDamage(8+round*1.2);boss.attack=1.45;spawnImpact(hero.root.position.clone().add(new THREE.Vector3(0,1.2,0)),0xff765e,10)}
  }
  if(comboTimer>0){comboTimer-=dt;if(comboTimer<=0)comboCount=0}
  // camera tracks hero while keeping arena readable
  const desired=new THREE.Vector3(hero.root.position.x*.35,5.2,hero.root.position.z+10.4);
  camera.position.lerp(desired,.055);const look=new THREE.Vector3(hero.root.position.x*.15,1.45,hero.root.position.z-1.4);camera.lookAt(look);
  arena.dust.rotation.y=t*.012;updateFX(dt);
 }
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))});
setTimeout(()=>{const l=$('#loading');l.style.opacity='0';setTimeout(()=>l.remove(),750);},800);
