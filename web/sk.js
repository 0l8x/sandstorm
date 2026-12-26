const whenT=()=>new Promise(r=>{const c=()=>window.THREE?r():setTimeout(c,50);c()});
const SK={};
['girl1','boy1','girl2','robot'].forEach(n=>fetch('assets/sk/'+n+'.bin').then(r=>r.arrayBuffer()).then(async b=>{await whenT();
 const L=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,L)));let o=4+L;
 const take=(T,c)=>{const a=new T(b,o,c);o+=a.byteLength;return a},g=new THREE.BufferGeometry(),A=(k,a,s,nm)=>g.setAttribute(k,new THREE.BufferAttribute(a,s,nm));
 A('position',take(Float32Array,h.v*3),3);A('uv',take(Float32Array,h.v*2),2);A('skinIndex',take(Uint8Array,h.v*4),4);A('skinWeight',take(Uint8Array,h.v*4),4,true);
 g.setIndex(new THREE.BufferAttribute(take(Uint32Array,h.i),1));g.computeVertexNormals();
 const t=new THREE.TextureLoader().load('assets/sk/'+n+'.jpg');
 SK[n]={g,t,b:h.bones}}).catch(e=>console.warn(n,e)));
function skMake(n){const S=SK[n],root=new THREE.Group(),M=S.b.map(x=>new THREE.Matrix4().fromArray(x.m));
 const bones=S.b.map((x,i)=>{const b=new THREE.Bone();(x.p<0?M[i]:M[x.p].clone().invert().multiply(M[i])).decompose(b.position,b.quaternion,b.scale);return b});
 const mesh=new THREE.SkinnedMesh(S.g,new THREE.MeshLambertMaterial({map:S.t,skinning:true}));
 S.b.forEach((x,i)=>(x.p<0?mesh:bones[x.p]).add(bones[i]));mesh.frustumCulled=false;root.add(mesh);root.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(bones,M.map(m=>m.clone().invert())),new THREE.Matrix4());
 const proxy=x=>{const p=new THREE.Object3D();p.rotation.x=x;return p},legs=[proxy(0),proxy(0)],knees=[proxy(0),proxy(0)],arms=[proxy(-1.1),proxy(-1.1)];
 const J=[];const add=(nm,p,z)=>{const i=S.b.findIndex(x=>x.n.endsWith(nm));if(i<0)return;const k=S.b[i].p,q=new THREE.Quaternion();if(k>=0)M[k].decompose(new THREE.Vector3(),q,new THREE.Vector3());J.push([bones[i],bones[i].quaternion.clone(),q,p,z])};
 ['L','R'].forEach((s,i)=>{add(s+'_Thigh',legs[i],0);add(s+'_Calf',knees[i],0);});
 hold(root,S,bones,M);
 const e=new THREE.Euler(),r=new THREE.Quaternion();
 mesh.onBeforeRender=()=>J.forEach(([b,q0,pq,p,z])=>{r.setFromEuler(e.set(p.rotation.x,0,z));b.quaternion.copy(pq).invert().multiply(r).multiply(pq).multiply(q0)});
 Object.assign(root.userData,{legs,knees,arms,hair:null});return root}
function hold(root,S,bones,M){const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion(),id=n=>S.b.findIndex(x=>x.n.endsWith(n)),pos=i=>V().setFromMatrixPosition(M[i]),rot=i=>{const q=Q();M[i].decompose(V(),q,V());return q};
 for(const s of['L','R']){const u=id(s+'_Upperarm'),f=id(s+'_Forearm'),h=id(s+'_Hand');if(u<0||f<0||h<0)continue;
  const P=pos(u),E=pos(f),H=pos(h),a=P.distanceTo(E),b=E.distanceTo(H),right=P.x<0;
  const T=right?new THREE.Vector3(-.09,1.23,.22):new THREE.Vector3(-.03,1.29,.47),d=T.clone().sub(P),l=Math.min(d.length(),(a+b)*.99);d.normalize();
  const c=Math.max(-1,Math.min(1,(a*a+l*l-b*b)/(2*a*l))),pole=new THREE.Vector3(right?-.6:.6,-1,0);pole.addScaledVector(d,-pole.dot(d)).normalize();
  const E2=P.clone().addScaledVector(d,a*c).addScaledVector(pole,a*Math.sqrt(1-c*c)),T2=P.clone().addScaledVector(d,l);
  const qu=Q().setFromUnitVectors(E.clone().sub(P).normalize(),E2.clone().sub(P).normalize()).multiply(rot(u)),qf=Q().setFromUnitVectors(H.clone().sub(E).normalize(),T2.sub(E2).normalize()).multiply(rot(f));
  const k=S.b[u].p;bones[u].quaternion.copy(k<0?Q():rot(k).invert()).multiply(qu);bones[f].quaternion.copy(qu.clone().invert()).multiply(qf)}
 const gun=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x222426}),t=new THREE.MeshLambertMaterial({color:0x6b5a41});
 [[.06,.1,.34,0,0,0,m],[.03,.03,.3,0,.02,.31,m],[.055,.065,.18,0,0,.23,t],[.05,.09,.2,0,-.02,-.26,t],[.035,.13,.06,0,-.1,-.08,m],[.04,.16,.07,0,-.12,.08,m],[.03,.05,.1,0,.08,0,m]].forEach(([w,h,d,x,y,z,mt])=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);gun.add(o)});
 gun.position.set(-.07,1.3,.32);root.add(gun)}
const MPD={};[1,2,3].forEach(n=>Promise.all([fetch('assets/mp/'+n+'.json').then(r=>r.json()),fetch('assets/mp/'+n+'.bin').then(r=>r.arrayBuffer())]).then(async([h,b])=>{await whenT();
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b,0,h.v*3),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(b,h.v*12,h.v*2),2));g.setIndex(new THREE.BufferAttribute(new Uint32Array(b,h.v*20,h.i),1));g.computeVertexNormals();
 MPD[n]={g,b:h.b,m:new THREE.MeshLambertMaterial({map:new THREE.TextureLoader().load('assets/mp/'+n+'.jpg'),side:THREE.DoubleSide})}}));
function regNew(MAPS,deco,sc){Object.keys(MAPS).forEach(k=>{if(k!='Battle Royale')delete MAPS[k]});
 [1,2,3].forEach(n=>{const f=()=>{const d=MPD[n];if(!d){alert('الخريطة لسه بتتحمل، جرّب تاني');return[]}deco(()=>{const o=new THREE.Mesh(d.g,d.m);o.position.y=.02;sc().add(o)});return d.b.map(b=>b.length>5?b.slice():[...b,null])};f.hs=44;MAPS[['Dust Mine','Outpost','Burnout'][n-1]]=f})}

const CHARS=[['girl1','ليلى'],['boy1','آدم'],['girl2','نور']];
function SEL(){let k;try{k=localStorage.getItem('ssch')}catch(e){}return CHARS.some(c=>c[0]==k)?k:'girl1'}
function TS(){return (+document.getElementById('nb').value+1)/2}
