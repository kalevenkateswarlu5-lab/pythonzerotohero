const h=React.createElement,{useState,useEffect}=React;
firebase.initializeApp(firebaseConfig);
const auth=firebase.auth(),db=firebase.firestore();
const mixed=s=>/[a-z]/i.test(s)&&/\d/.test(s);
const btn=(t,f,c)=>h('button',{className:'btn '+(c||''),onClick:f},t);
let py;
function Auth(){
 const [reg,setReg]=useState(false),[f,setF]=useState({name:'',email:'',pass:''}),[err,setErr]=useState('');
 const field=(k,p,t)=>h('input',{className:'in',placeholder:p,type:t||'text',value:f[k],onChange:e=>setF({...f,[k]:e.target.value})});
 async function go(e){e.preventDefault();setErr('');
  try{
   if(reg){
    if(!mixed(f.name))return setErr('Name lo letters and numbers rendu undali (ex: ravi21)');
    if(f.pass.length<6||!mixed(f.pass))return setErr('Password: 6+ characters, letters and numbers rendu');
    const c=await auth.createUserWithEmailAndPassword(f.email,f.pass);
    await c.user.updateProfile({displayName:f.name});
    await db.doc('pyhero_users/'+c.user.uid).set({name:f.name},{merge:true});
   }else await auth.signInWithEmailAndPassword(f.email,f.pass);
  }catch(x){setErr(x.message)}}
 return h('form',{onSubmit:go,className:'max-w-sm mx-auto p-6 mt-16 space-y-3'},
  h('h1',{className:'text-3xl font-bold'},'Python Zero to Hero'),
  reg&&field('name','Name (ex: ravi21)'),field('email','Email','email'),field('pass','Password','password'),
  h('p',{className:'text-red-500'},err),
  h('button',{className:'btn w-full'},reg?'Register':'Login'),
  h('button',{type:'button',className:'underline',onClick:()=>setReg(!reg)},reg?'Account undi? Login':'Kotha account? Register'));
}
function Code({start,onSave}){
 const [c,setC]=useState(start),[out,setOut]=useState('');
 async function run(){setOut('Running...');let o='';
  try{py=py||await loadPyodide();py.setStdout({batched:s=>o+=s+'\n'});
   const g=py.toPy({});await py.runPythonAsync(c,{globals:g});g.destroy();setOut(o||'(output ledu)')}
  catch(e){setOut(o+e.message)}}
 return h('div',{className:'space-y-2'},
  h('textarea',{className:'in h-40',value:c,spellCheck:false,onChange:e=>setC(e.target.value)}),
  h('div',{className:'flex gap-2'},btn('Run code',run),onSave&&btn('Save code',()=>onSave(c))),
  out&&h('pre',null,out));
}
function Level({i,data,save}){
 const [t,les,ex,q,opts,ans,task,sol]=L[i],[pick,setPick]=useState(null),[show,setShow]=useState(false);
 return h('div',null,h('h2',{className:'text-2xl font-bold mb-3'},`Level ${i+1}: ${t}`),
  h('div',{className:'card'},h('p',{className:'mb-2'},les),h('pre',null,ex),
   h('div',{className:'mt-3'},btn(data.done?.[i]?'Lesson completed ✓':'Mark lesson complete',()=>save({done:{[i]:true}})))),
  h('div',{className:'card'},h('h3',{className:'font-bold mb-2'},'Quiz: '+q),
   opts.map((o,j)=>h('button',{key:j,className:'block in text-left mb-2',onClick:()=>{setPick(j);if(j===ans)save({quiz:{[i]:true}})}},o)),
   pick!==null&&h('p',null,pick===ans?'Correct! 🎉':'Wrong, malli try cheyandi')),
  h('div',{className:'card'},h('h3',{className:'font-bold mb-2'},'Coding question: '+task),
   h(Code,{start:data.code?.[i]||'# mee code ikkada raayandi\n',onSave:c=>save({code:{[i]:c}})}),
   h('button',{className:'underline mt-2',onClick:()=>setShow(!show)},show?'Solution daachu':'Solution chudu'),show&&h('pre',null,sol)));
}
function App(){
 const [user,setUser]=useState(undefined),[data,setData]=useState(null),[page,setPage]=useState('Dashboard'),[lv,setLv]=useState(0),[menu,setMenu]=useState(false),[err,setErr]=useState('');
 const [dark,setDark]=useState(localStorage.theme==='dark');
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.theme=dark?'dark':'light'},[dark]);
 useEffect(()=>auth.onAuthStateChanged(u=>{setUser(u);setData(null)}),[]);
 useEffect(()=>{if(user)return db.doc('pyhero_users/'+user.uid).onSnapshot(s=>setData(s.data()||{}),e=>setErr(e.message))},[user]);
 if(user===undefined)return h('p',{className:'p-6'},'Loading...');
 if(!user)return h(Auth);
 if(!data)return h('p',{className:'p-6'},err||'Loading...');
 const save=o=>db.doc('pyhero_users/'+user.uid).set(o,{merge:true}).catch(e=>alert(e.message));
 const count=k=>Object.values(data[k]||{}).filter(Boolean).length;
 const total=Object.values(P).flat().length,pct=Math.round((count('done')+count('quiz')+count('projects'))*100/(L.length*2+total));
 const open=i=>{setLv(i);setPage('Lesson')};
 let body;
 if(page==='Lesson')body=h(Level,{key:lv,i:lv,data,save});
 else if(page==='Roadmap')body=L.map((l,i)=>h('button',{key:i,className:'card block w-full text-left',onClick:()=>open(i)},
   `${i<6?'Zero':i<12?'Builder':'Hero'} | Level ${i+1}: ${l[0]} ${data.done?.[i]&&data.quiz?.[i]?'✅':''}`));
 else if(page==='Practice')body=h('div',null,h('h2',{className:'text-2xl font-bold mb-3'},'Code practice'),h(Code,{start:'print("Hello")'}));
 else if(page==='Projects')body=Object.entries(P).map(([k,a])=>h('div',{key:k,className:'card'},h('h3',{className:'font-bold'},k),
   a.map(n=>h('label',{key:n,className:'block py-1'},h('input',{type:'checkbox',className:'mr-2',checked:!!data.projects?.[n],onChange:e=>save({projects:{[n]:e.target.checked}})}),n))));
 else{const next=L.findIndex((_,i)=>!(data.done?.[i]&&data.quiz?.[i]));
  body=h('div',null,h('h2',{className:'text-2xl font-bold mb-3'},'Hi '+(data.name||user.displayName||'')),
   h('div',{className:'card'},`Progress: ${pct}%`,h('progress',{className:'w-full',max:100,value:pct})),
   h('div',{className:'card'},`Lessons ${count('done')}/${L.length} | Quizzes ${count('quiz')}/${L.length} | Projects ${count('projects')}/${total}`),
   next>=0?btn('Continue Level '+(next+1),()=>open(next)):h('p',null,'Meeru Python Hero! 🏆'));}
 return h('div',{className:'min-h-screen'},
  h('nav',{className:'flex justify-between items-center p-3 bg-indigo-950 text-white'},
   btn('☰',()=>setMenu(!menu),'md:invisible'),h('b',null,'Python Zero to Hero'),btn(dark?'☀️':'🌙',()=>setDark(!dark))),
  h('div',{className:'md:flex'},
   h('aside',{className:(menu?'block':'hidden')+' md:block md:w-52 p-3'},
    ['Dashboard','Roadmap','Practice','Projects'].map(p=>h('button',{key:p,className:'block w-full text-left p-2 rounded '+(page===p?'bg-teal-700 text-white':''),onClick:()=>{setPage(p);setMenu(false)}},p)),
    btn('Logout',()=>{auth.signOut();setPage('Dashboard')},'mt-3')),
   h('main',{className:'flex-1 p-4 max-w-3xl min-w-0'},body)));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
