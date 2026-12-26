const h=React.createElement,{useState,useEffect}=React;
firebase.initializeApp(firebaseConfig);
const auth=firebase.auth(),db=firebase.firestore();
const mixed=s=>/[a-z]/i.test(s)&&/\d/.test(s);
const btn=(t,f,c)=>h('button',{className:'btn '+(c||''),onClick:f},t);
const CHALLENGE_PREVIEW = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    points: 10,
    description: "Given an array of numbers, find two numbers whose sum equals the target.",
    example: "nums = [2, 7, 11, 15]\ntarget = 9\nOutput: [0, 1]",
    starterCode: "def two_sum(nums, target):\n    # Write your code here\n    pass"
  },
  {
    id: 2,
    title: "Reverse a String",
    difficulty: "Easy",
    topic: "Strings",
    points: 10,
    description: "Write a function to reverse the given string.",
    example: 'Input: "hello"\nOutput: "olleh"',
    starterCode: "def reverse_string(s):\n    # Write your code here\n    pass"
  },
  {
    id: 3,
    title: "Palindrome Number",
    difficulty: "Medium",
    topic: "Math",
    points: 20,
    description: "Check whether the given number is a palindrome.",
    example: "Input: 121\nOutput: True",
    starterCode: "def is_palindrome(n):\n    # Write your code here\n    pass"
  }
];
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
function MonacoEditor({value,onChange}){
  const ref=React.useRef(null);
  const editor=React.useRef(null);

  useEffect(()=>{
    if(!ref.current || !window.require) return;

    window.require.config({
      paths:{
        vs:'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs'
      }
    });

    window.require(['vs/editor/editor.main'],()=>{
      if(!ref.current || editor.current) return;

      editor.current=window.monaco.editor.create(ref.current,{
        value:value,
        language:'python',
        theme:'vs-dark',
        automaticLayout:true,
        fontSize:15,
        minimap:{enabled:false},
        wordWrap:'on',
        scrollBeyondLastLine:false
      });

      editor.current.onDidChangeModelContent(()=>{
        onChange(editor.current.getValue());
      });
    });

    return ()=>{
      editor.current?.dispose();
      editor.current=null;
    };
  },[]);

  return h('div',{
    ref:ref,
    style:{
      height:'400px',
      width:'100%',
      border:'1px solid #374151',
      borderRadius:'8px'
    }
  });
}
function Code({start,onSave}){
 const [c,setC]=useState(start);
 const [out,setOut]=useState('');
 const [running,setRunning]=useState(false);

 async function run(){
  setRunning(true);
  setOut('Running your Python code...');
  let output='';

  try{
   py=py||await loadPyodide();

   py.setStdout({
    batched:s=>output+=s+'\n'
   });

   py.setStderr({
    batched:s=>output+=s+'\n'
   });

   py.setStdin({
    stdin:()=>{
     const value=window.prompt('Enter your input:');
     return value===null ? '' : value;
    }
   });

   await py.runPythonAsync(c);

   setOut(output.trim()||'Program completed successfully. No output.');
  }
  catch(e){
   setOut(output+e.message);
  }
  finally{
   setRunning(false);
  }
 }

 function reset(){
  setC(start);
  setOut('');
 }

 function clearOutput(){
  setOut('');
 }

 return h('div',{className:'card space-y-4'},
  h('div',{className:'flex justify-between items-center flex-wrap gap-2'},
   h('div',null,
    h('h3',{className:'text-xl font-bold'},'💻 Python Playground'),
    h('p',{className:'text-sm text-slate-500'},'Write, run and practice Python')
   ),
   h('span',{className:'text-xs bg-teal-100 text-teal-800 px-3 py-1 rounded-full'},'Python 3')
  ),

  h('div',{className:'flex justify-between items-center'},
   h('span',{className:'text-sm font-semibold'},'Code Editor'),
   h('span',{className:'text-xs text-slate-500'},'Python')
  ),

  h('textarea',{
   className:'in w-full min-h-64 font-mono text-sm',
   style:{
    minHeight:'260px',
    background:'#111827',
    color:'#e5e7eb',
    lineHeight:'1.7',
    resize:'vertical'
   },
   value:c,
   spellCheck:false,
   onChange:e=>setC(e.target.value),
   placeholder:'# Write your Python code here'
  }),

  h('div',{className:'flex flex-wrap gap-2'},
   h('button',{
    className:'btn',
    disabled:running,
    onClick:run
   },running?'Running...':'▶ Run Code'),

   onSave&&h('button',{
  className:'btn',
  onClick:async()=>{
    console.log('Save button clicked');
    console.log('Code:',c);

    try{
      await onSave(c);
      alert('Code saved successfully!');
    }catch(error){
      console.error(error);
      alert('Save failed: '+error.message);
    }
  }
},'💾 Save Code'),

   h('button',{className:'btn',onClick:reset},'↺ Reset'),
   h('button',{className:'btn',onClick:clearOutput},'Clear Output')
  ),

  h('div',{className:'rounded-xl overflow-hidden border border-slate-700'},
   h('div',{
    className:'flex justify-between items-center bg-slate-800 text-white p-3'
   },
    h('span',{className:'font-semibold'},'Terminal / Output'),
    h('span',{className:'text-xs text-slate-300'},'Console')
   ),
   h('pre',{
    className:'min-h-24 p-4 text-sm whitespace-pre-wrap',
    style:{
     background:'#0b1120',
     color:'#a7f3d0',
     margin:0,
     minHeight:'100px'
    }
   },out||'Your output will appear here...')
  ),

  h('p',{className:'text-xs text-slate-500'},
   'Tip: Use print() and input() to practice Python.'
  )
 );
}

function QuizExam({questions,onComplete}) {
  const [started,setStarted] = useState(false);
  const [timeLeft,setTimeLeft] = useState(600);
  const [answers,setAnswers] = useState({});
  const [submitted,setSubmitted] = useState(false);

  useEffect(()=>{
    if(!started || submitted) return;

    const timer = setInterval(()=>{
      setTimeLeft(prev=>{
        if(prev <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return prev-1;
      });
    },1000);

    return ()=>clearInterval(timer);
  },[started,submitted]);

  const score = questions.filter(
    (q,index)=>answers[index]===q[2]
  ).length;

  const submit = ()=>{
    setSubmitted(true);
    onComplete(score,questions.length);
  };

  const formatTime = seconds =>
    `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;

  if(!started) {
    return h('div',{className:'card space-y-3'},
      h('h2',{className:'text-2xl font-bold'},'📝 Quiz Exam'),
      h('p',null,`Total Questions: ${questions.length}`),
      h('p',null,'Time Limit: 10 Minutes'),
      h('button',{
        className:'btn',
        onClick:()=>setStarted(true)
      },'Start the Quiz Exam')
    );
  }

  if(submitted) {
    return h('div',{className:'card space-y-3'},
      h('h2',{className:'text-2xl font-bold'},'Exam Completed'),
      h('p',{className:'text-xl'},`Your Score: ${score}/${questions.length}`),
      h('p',null,score>=questions.length*0.6?'Well done!':'Keep practicing and try again.')
    );
  }

  return h('div',{className:'space-y-4'},
    h('div',{
      className:'card sticky top-2 z-10 flex justify-between items-center'
    },
      h('b',null,'Quiz Exam'),
      h('span',{className:'font-bold text-red-600'},'⏱ '+formatTime(timeLeft))
    ),

    ...questions.map((q,index)=>
      h('div',{className:'card',key:index},
        h('h3',{className:'font-bold mb-3'},
          `${index+1}. ${q[0]}`
        ),
        ...q[1].map((option,j)=>
          h('button',{
            key:j,
            className:'block w-full text-left p-3 mb-2 rounded-lg border '+(answers[index]===j?'border-teal-500 bg-teal-50 dark:bg-slate-700':'border-slate-300'),
            onClick:()=>setAnswers(prev=>({...prev,[index]:j}))
          },option)
        )
      )
    ),

    h('button',{
      className:'btn',
      onClick:submit
    },'Submit Exam')
  );
}
function Level({i,data,save}){
  console.log("Full Level Data:", L[i]);
console.log("Quiz Questions:", L[i][8]);
 const [t,les,ex,q,opts,ans,task,sol]=L[i],
[questions,setQuestions]=useState(L[i][8]||[]),
[pick,setPick]=useState(null),
[show,setShow]=useState(false);
 return h('div',null,h('h2',{className:'text-2xl font-bold mb-3'},`Level ${i+1}: ${t}`),
  h('div',{className:'card space-y-4'},
  h('h3',{className:'text-xl font-bold'},'📘 Concept Explanation'),
  h('div',{
    className:'whitespace-pre-wrap leading-7 text-slate-700 dark:text-slate-200'
  },les),
  h('div',null,
    h('h4',{className:'font-bold mb-2'},'💻 Example Code'),
    h('pre',{
      className:'p-4 rounded-lg bg-slate-900 text-green-300 whitespace-pre-wrap overflow-x-auto'
    },ex)
  ),
  h('button',{
    className:'btn',
    onClick:()=>save({done:{[i]:true}})
  },'Mark as Completed ✓')
),
h('div',{className:'mt-3'},btn(data.done?.[i]?'Lesson completed ✓':'Mark lesson complete',()=>save({done:{[i]:true}})))),
  h('div',{className:'card'},h('h3',{className:'font-bold mb-2'},'Quiz: '+q),
   opts.map((o,j)=>h('button',{key:j,className:'block in text-left mb-2',onClick:()=>{setPick(j);if(j===ans)save({quiz:{[i]:true}})}},o)),
   pick!==null&&h('p',null,pick===ans?'Correct! 🎉':'Wrong, malli try cheyandi')),
   questions.length>0 && h(QuizExam,{
  questions,
  onComplete:(score,total)=>{
    save({quiz:{[i]:score>=Math.ceil(total*0.6)}});
  }
}),
  h('div',{className:'card'},h('h3',{className:'font-bold mb-2'},'Coding question: '+task),
   h(Code,{start:data.code?.[i]||'# mee code ikkada raayandi\n',onSave:c=>save({code:{[i]:c}})}),
   h('button',{className:'underline mt-2',onClick:()=>setShow(!show)},show?'Solution daachu':'Solution chudu'),show&&h('pre',null,sol));
}
function App(){
 const [user,setUser]=useState(undefined),[data,setData]=useState(null),[page,setPage]=useState('Dashboard'),[lv,setLv]=useState(0),[menu,setMenu]=useState(false),[err,setErr]=useState('');
 const [dark,setDark]=useState(localStorage.theme==='dark');
 const [challengeSearch,setChallengeSearch]=useState('');
const [challengeDifficulty,setChallengeDifficulty]=useState('All');
const [selectedChallenge,setSelectedChallenge]=useState(1);
const [challengeCode,setChallengeCode]=useState(CHALLENGE_PREVIEW[0].starterCode);
const [out,setOut]=useState('');
const [running,setRunning]=useState(false);
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.theme=dark?'dark':'light'},[dark]);
 useEffect(()=>auth.onAuthStateChanged(u=>{setUser(u);setData(null)}),[]);
 useEffect(()=>{if(user)return db.doc('pyhero_users/'+user.uid).onSnapshot(s=>setData(s.data()||{}),e=>setErr(e.message))},[user]);
 if(user===undefined)return h('p',{className:'p-6'},'Loading...');
 if(!user)return h(Auth);
 if(!data)return h('p',{className:'p-6'},err||'Loading...');
 const save = async o => {
  try {
    await db.doc('pyhero_users/' + user.uid)
      .set(o, { merge: true });

    console.log("Saved successfully:", o);
    return true;
  } catch (e) {
    console.error("Save error:", e);
    alert("Save failed: " + e.message);
    throw e;
  }
};
 const count=k=>Object.values(data[k]||{}).filter(Boolean).length;
 const total=Object.values(P).flat().length,pct=Math.round((count('done')+count('quiz')+count('projects'))*100/(L.length*2+total));
 const open=i=>{setLv(i);setPage('Lesson')};
 let body;
 if(page==='Lesson')body=h(Level,{key:lv,i:lv,data,save});
 
else if(page==='Roadmap') {
  const stages = [
    {name:'Beginner',subtitle:'Python Fundamentals',start:0,end:6,icon:'🌱'},
    {name:'Intermediate',subtitle:'Core Python Programming',start:6,end:12,icon:'🚀'},
    {name:'Advanced',subtitle:'Advanced Python Concepts',start:12,end:18,icon:'🏆'}
  ];

  body = h('div',{className:'space-y-6'},

    h('div',null,
      h('h2',{className:'text-3xl font-bold'},'Python Learning Roadmap 📚'),
      h('p',{className:'text-slate-500 mt-2'},
        'Follow your learning path from beginner to advanced.')
    ),

    stages.map((stage,index)=>{
      const completed = L.slice(stage.start,stage.end)
        .filter((_,j)=>data.done?.[stage.start+j] && data.quiz?.[stage.start+j]).length;

      const total = stage.end-stage.start;
      const percent = Math.round(completed/total*100);

      return h('section',{
        key:stage.name,
        className:'card !mb-0'
      },

        h('div',{className:'flex justify-between items-center gap-3 mb-3'},
          h('div',null,
            h('h3',{className:'text-xl font-bold'},
              stage.icon+' '+stage.name
            ),
            h('p',{className:'text-sm text-slate-500'},stage.subtitle)
          ),
          h('span',{className:'text-sm font-bold text-teal-600'},
            completed+'/'+total
          )
        ),

        h('div',{className:'w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 mb-4'},
          h('div',{
            className:'bg-teal-600 h-3 rounded-full',
            style:{width:percent+'%'}
          })
        ),

        h('p',{className:'text-sm text-slate-500 mb-3'},
          percent+'% completed'
        ),

        L.slice(stage.start,stage.end).map((lesson,j)=>{
          const i=stage.start+j;
          const done=!!(data.done?.[i] && data.quiz?.[i]);

          return h('button',{
            key:i,
            className:'w-full text-left p-3 mb-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-500 flex justify-between items-center gap-2',
            onClick:()=>open(i)
          },
            h('span',null,
              h('span',{className:'font-semibold block'},
                'Level '+(i+1)+': '+lesson[0]
              ),
              h('span',{className:'text-xs text-slate-500'},
                done?'Lesson and quiz completed':'Tap to start lesson'
              )
            ),
            h('span',{className:done?'text-teal-600':'text-slate-400'},
              done?'✓':'→'
            )
          );
        })
      );
    })
  );
}
else if(page==='Challenges'){
  const filters=['All','Easy','Medium','Hard'];
  const visibleChallenges=CHALLENGE_PREVIEW.filter(x=>
    (challengeDifficulty==='All'||x.difficulty===challengeDifficulty)&&
    x.title.toLowerCase().includes(challengeSearch.toLowerCase())
  );
  const selected=CHALLENGE_PREVIEW.find(x=>x.id===selectedChallenge)||CHALLENGE_PREVIEW[0];

  body=h('div',{className:'space-y-5'},
    h('h1',{className:'text-2xl font-bold'},'Coding Challenges'),
    h('p',{className:'text-gray-500'},'Practice Python problems and improve your coding skills.'),
    h('input',{
      className:'input w-full',
      placeholder:'Search challenges...',
      value:challengeSearch,
      onChange:e=>setChallengeSearch(e.target.value)
    }),
    h('div',{className:'flex gap-2 flex-wrap'},
      ...filters.map(x=>btn(x,()=>setChallengeDifficulty(x),challengeDifficulty===x?'primary':'' ))
    ),
    h('div',{className:'grid gap-3'},
      ...visibleChallenges.map(x=>h('button',{
        className:'card text-left p-4',
        onClick:()=>{
  setSelectedChallenge(x.id);
  setChallengeCode(x.starterCode);
}
      },
        h('h3',{className:'font-bold'},x.title),
        h('p',{className:'text-sm text-gray-500'},x.topic+' · '+x.points+' points'),
        h('span',{className:'text-sm'},x.difficulty)
      ))
    ),
    h('div',{className:'card p-4 space-y-3'},
      h('h2',{className:'text-xl font-bold'},selected.title),
      h('p',{},selected.description),
      h('pre',{className:'whitespace-pre-wrap'},selected.example),
      h(MonacoEditor,{
  value:challengeCode,
  onChange:setChallengeCode
}),
btn('Run Code',async()=>{
  setOut('Running...');
  let output='';
  try{
    py=py||await loadPyodide();
    py.setStdout({batched:s=>output+=s+'\n'});
    py.setStderr({batched:s=>output+=s+'\n'});
    await py.runPythonAsync(challengeCode);
    setOut(output.trim()||'Program completed successfully.');
  }catch(e){
    setOut(output+e.message);
  }
},'primary'),
h('pre',{
  className:'bg-gray-900 text-green-400 p-4 rounded-lg whitespace-pre-wrap'
},out)
  )
  );
}
else if(page==='Practice')body=h('div',null,
  h('h2',{className:'text-2xl font-bold mb-3'},'Code practice'),
  h(Code,{
    start:data.practiceCode || 'print("Hello")',
    onSave:c=>save({practiceCode:c})
  })
);
 else if(page==='Projects')body=Object.entries(P).map(([k,a])=>h('div',{key:k,className:'card'},h('h3',{className:'font-bold'},k),
   a.map(n=>h('label',{key:n,className:'block py-1'},h('input',{type:'checkbox',className:'mr-2',checked:!!data.projects?.[n],onChange:e=>save({projects:{[n]:e.target.checked}})}),n))));
 
else {
  const next = L.findIndex((_, i) =>
    !(data.done?.[i] && data.quiz?.[i])
  );

  const lessons = count('done');
  const quizzes = count('quiz');
  const projects = count('projects');
  const name = data.name || user.displayName || 'Python Learner';

  body = h('div', {className:'space-y-5'},

    // Welcome section
    h('section', {
      className:'rounded-2xl bg-gradient-to-r from-indigo-950 to-teal-700 text-white p-6 shadow-lg'
    },
      h('p',{className:'text-sm opacity-80'},'WELCOME BACK'),
      h('h2',{className:'text-3xl font-bold mt-2'},'Hi '+name+' 👋'),
      h('p',{className:'mt-2 opacity-90'},
        'Your Python learning journey continues today.'),
      btn(
        next >= 0 ? 'Continue Level '+(next+1) : 'Review Roadmap',
        () => next >= 0 ? open(next) : setPage('Roadmap'),
        'mt-4'
      )
    ),

    // Statistics
    h('div',{className:'grid grid-cols-2 lg:grid-cols-4 gap-3'},

      h('div',{className:'card !mb-0'},
        h('p',{className:'text-sm text-slate-500'},'Total Lessons'),
        h('h2',{className:'text-3xl font-bold'},L.length)
      ),

      h('div',{className:'card !mb-0'},
        h('p',{className:'text-sm text-slate-500'},'Completed'),
        h('h2',{className:'text-3xl font-bold text-teal-600'},lessons)
      ),

      h('div',{className:'card !mb-0'},
        h('p',{className:'text-sm text-slate-500'},'Quizzes Passed'),
        h('h2',{className:'text-3xl font-bold text-indigo-600'},quizzes)
      ),

      h('div',{className:'card !mb-0'},
        h('p',{className:'text-sm text-slate-500'},'Projects Done'),
        h('h2',{className:'text-3xl font-bold text-orange-500'},projects)
      )
    ),

    // Progress section
    h('div',{className:'card !mb-0'},
      h('div',{className:'flex justify-between items-center mb-3'},
        h('h3',{className:'text-xl font-bold'},'Your Learning Progress'),
        h('span',{className:'text-xl font-bold text-teal-600'},pct+'%')
      ),
      h('progress',{
        className:'w-full h-4',
        max:100,
        value:pct
      }),
      h('p',{className:'text-sm text-slate-500 mt-2'},
        'Keep learning and complete your next lesson!')
    ),

    // Continue learning
    h('div',{className:'card !mb-0'},
      h('h3',{className:'text-xl font-bold mb-2'},'Continue Learning'),
      next >= 0
        ? h('div',null,
            h('p',{className:'text-slate-500 mb-3'},
              'Next lesson: '+L[next][0]),
            btn('Start Learning →',()=>open(next))
          )
        : h('p',null,'Congratulations! All lessons completed 🏆')
    ),

    // Quick access
    h('div',null,
      h('h3',{className:'text-xl font-bold mb-3'},'Quick Access'),
      h('div',{className:'grid grid-cols-2 gap-3'},

        h('button',{
          className:'card !mb-0 text-left hover:border-teal-500',
          onClick:()=>setPage('Roadmap')
        },
          h('h3',{className:'font-bold'},'📚 Roadmap'),
          h('p',{className:'text-sm text-slate-500'},'Explore all lessons')
        ),

        h('button',{
          className:'card !mb-0 text-left hover:border-teal-500',
          onClick:()=>setPage('Practice')
        },
          h('h3',{className:'font-bold'},'💻 Practice'),
          h('p',{className:'text-sm text-slate-500'},'Write Python code')
        ),

        h('button',{
          className:'card !mb-0 text-left hover:border-teal-500',
          onClick:()=>setPage('Projects')
        },
          h('h3',{className:'font-bold'},'🚀 Projects'),
          h('p',{className:'text-sm text-slate-500'},'Build real projects')
        ),

        h('button',{
          className:'card !mb-0 text-left hover:border-teal-500',
          onClick:()=>open(0)
        },
          h('h3',{className:'font-bold'},'🎯 Start Learning'),
          h('p',{className:'text-sm text-slate-500'},'Open first lesson')
        )
      )
    )
  );
}

 return h('div',{className:'min-h-screen'},
  h('nav',{className:'flex justify-between items-center p-3 bg-indigo-950 text-white'},
   btn('☰',()=>setMenu(!menu),'md:invisible'),
   h('b',null,'Python Zero to Hero'),
   btn(dark?'☀️':'🌙',()=>setDark(!dark))
  ),

  h('div',{className:'md:flex'},

   h('aside',{
     className:(menu?'block':'hidden')+' md:block md:w-52 p-3'
   },

    ...['Dashboard','Roadmap','Challenges','Practice','Projects','Leaderboard'].map(p=>
     h('button',{
       key:p,
       className:'block w-full text-left p-2 rounded '+(page===p?'bg-teal-700 text-white':''),
       onClick:()=>{setPage(p);setMenu(false)}
     },p)
    ),

    btn('Logout',()=>{auth.signOut();setPage('Dashboard')},'mt-3')
   ),

   h('main',{className:'flex-1 p-4 max-w-3xl min-w-0'},body)
  )
 );
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));

