const mode=document.body.className,home=mode==='gallery',base=home?'':'../'
let zh=false
try{zh=localStorage.lang==='zh'}catch{}
const L=(a,b)=>zh?b:a
document.documentElement.lang=L('en','zh-CN')
const names=['Quantum','Clarity','Terminal','Dimension','Fusion']
const labels=L(['Compute matrix','Light edition','Command line','Spatial processor','Hybrid systems'],['计算矩阵','极简留白','命令终端','空间芯片','混合交互'])
const work=[
['09 — 11 / 2026',L('Attention inference engine','Attention 推理引擎'),'C++ · CUDA · OpenMP',L('I built a graph runtime that dispatches operators to CPUs and GPUs. My CUDA kernel reuses keys and values across queries and computes softmax online, avoiding a full attention matrix.','我搭建了计算图运行时，向 CPU 和 GPU 分发算子。CUDA 内核跨查询复用键和值，在线计算 softmax，避免存储完整的注意力矩阵。'),L('2.04× the speed of my initial tiled CUDA kernel in project benchmarks.','项目测试中，CUDA 内核速度达到初版分块内核的 2.04 倍。')],
['01 — 04 / 2026',L('Smart home IoT','智能家居管理系统'),'Oracle · Node.js · JavaScript',L('Our team connected sensors, controllers and users in a relational model. The app translates filters into queries and shows how devices relate across tables.','团队通过关系模型连接传感器、控制面板与用户。网页将筛选条件转换为数据库查询，展示跨表的设备关系。'),L('Team project · BCNF schema design and REST APIs','团队项目 · BCNF 数据库设计与 REST 接口')],
['09 — 11 / 2025','InsightUBC','TypeScript · React · Node.js',L('Our team built a query tool for UBC courses and classrooms. Users upload datasets, combine filters and compare grouped results. The server validates queries and persists data across restarts.','团队为 UBC 课程与教室数据搭建查询工具。用户可上传数据、组合条件并比较分组结果。服务端校验查询并持久化数据。'),L('Team project · Mocha and Chai tests','团队项目 · Mocha 与 Chai 自动化测试')]]
const bio=[
['01 — 04 / 2027','UBC · CPSC 310',L('Incoming teaching assistant · Introduction to Software Engineering','即将任职 · 软件工程导论助教')],
['09 — 12 / 2026','NVIDIA',L('AI infrastructure & compiler intern · Exploring how runtimes load and launch compiler-generated GPU kernels with TVM FFI and TensorIR.','AI 基础设施与编译器实习 · 研究运行时如何通过 TVM FFI 与 TensorIR 加载和执行编译生成的 GPU 内核。')],
['2024 — 2028','University of British Columbia',L('B.Sc. Computer Science, AI option · Expected May 2028','计算机科学理学学士，人工智能方向 · 预计 2028 年 5 月毕业')],
['2023 — 2024','Alexander College',L('Computer science studies · Dean’s List, Fall 2023','计算机科学 · 2023 年秋季院长荣誉名单')]]
const nav=[['work',L('Projects','项目')],['about',L('Background','经历')],['contact',L('Contact','联系')]]
const resume='<a class="btn" download href="'+base+'shared/Zhehang-Chen.pdf">'+L('Résumé ↓','下载简历 ↓')+'</a>'
const art=k=>`<canvas data-art="${k}" aria-hidden="true"></canvas>`
const title='Zhehang Chen',email='zhehangc.chen@gmail.com'
const intro=L('I build inference engines and optimize CUDA kernels. At UBC, I study computer science with a focus on AI.','我在 UBC 学习计算机科学，主攻人工智能，专注于构建推理引擎与优化 CUDA 内核。')
const header=`<header><a class="brand" href="${base}index.html">Z<span>/</span>C</a>${home?'':`<nav>${nav.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}</nav><a class="all" href="../index.html">⠿ ${L('All designs','全部设计')}</a>`}<button id="lang">${L('中文','EN')}</button></header>`
const gallery=`<section class="cover"><small>${L('PORTFOLIO / 2026','个人作品集 / 2026')}</small><h1>${title}</h1><p>AI Systems &nbsp; / &nbsp; High-Performance Computing</p></section>
<div class="choices">${names.map((v,i)=>`<article class="${v.toLowerCase()}">${art(v.toLowerCase())}<a href="${v.toLowerCase()}/index.html"><small>0${i+1} / ${labels[i]}</small><strong>${v} ↗</strong></a></article>`).join('')}</div>`
const terminal=`<form><label for="cmd">chen@ubc:~$</label> <input id="cmd" autocomplete="off" placeholder="help" maxlength="60"><button>↵</button></form><output>help · work · about · contact · clear</output>`
const heading= mode==='clarity'?L('Making every<br>cycle count.','让每个时钟周期<br>都发挥价值。'):mode==='terminal'?'Zhehang_Chen<span>▊</span>':mode==='fusion'?'Zhehang<br>Chen<span>.</span>':title
const hero=`<section class="hero">${art(mode)}<div class="lead"><small>${mode==='clarity'?title:mode==='terminal'?'$ whoami':'AI SYSTEMS / HPC'}</small><h1>${heading}</h1><p>${intro}</p><div class="actions"><a class="btn primary" href="#work">${L('Explore projects','查看项目')} ↓</a>${resume}</div>${mode==='terminal'?terminal:''}</div>${['fusion','dimension'].includes(mode)?`<button class="rotate">↻ ${L('Rotate chip','旋转芯片')}</button>`:''}</section>`
const sections=`<section id="work"><small>01 / ${L('SELECTED WORK','精选项目')}</small>${work.map(([date,n,stack,p,note])=>`<article><div><small>${date}</small><h2>${n}</h2><b>${stack}</b></div><div><p>${p}</p><em>${note}</em></div></article>`).join('')}</section>
<section id="about"><small>02 / ${L('EXPERIENCE & EDUCATION','经历与教育')}</small>${bio.map(([d,n,p])=>`<article><div><small>${d}</small><h3>${n}</h3></div><p>${p}</p></article>`).join('')}<p>C/C++ · CUDA · Python · Java · TypeScript · JavaScript · GDB · Valgrind · Nsight Systems</p></section>
<section id="contact"><small>03 / ${L('CONTACT','联系方式')}</small><h2><a href="mailto:${email}">${email} ↗</a></h2><div class="actions"><a class="btn primary" href="https://github.com/DimenCubic">GitHub ↗</a>${resume}</div></section>`
document.querySelector('main').innerHTML=header+(home?gallery:hero+sections)+`<footer>© 2026 Zhehang Chen <a href="#">↑ ${L('Top','顶部')}</a></footer>`
document.querySelector('#lang').onclick=()=>{localStorage.lang=zh?'en':'zh';location.reload()}
if(mode==='terminal')document.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const input=document.querySelector('#cmd'),cmd=input.value.trim().toLowerCase()
 const dest=nav.find(([id])=>id===cmd)
 if(dest)location.hash=cmd
 document.querySelector('output').textContent=dest?'> '+dest[1]:cmd==='clear'?'':cmd==='whoami'?title:'help · whoami · work · about · contact · clear'
 input.value=''
}
