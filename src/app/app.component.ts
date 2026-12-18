import { Component, HostListener, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tool { id:string; name:string; description:string; category:string; icon:string; popular?:boolean; }
@Component({
 selector:'app-root', standalone:true, imports:[CommonModule,FormsModule],
 templateUrl:'./app.component.html', styleUrl:'./app.component.css'
})
export class AppComponent {
 readonly categories=['Everyday','Students','Office','Business','Creators','Developers'];
 readonly tools:Tool[]=[
  {id:'calculator',name:'Basic Calculator',description:'Do everyday calculations quickly.',category:'Everyday',icon:'＋',popular:true},
  {id:'percentage',name:'Percentage Calculator',description:'Find percentages, increases and decreases.',category:'Everyday',icon:'％',popular:true},
  {id:'age',name:'Age Calculator',description:'Calculate age from a date of birth.',category:'Everyday',icon:'🎂'},
  {id:'date',name:'Date Difference',description:'Count the days between two dates.',category:'Everyday',icon:'▦'},
  {id:'unit',name:'Unit Converter',description:'Convert length, weight and temperature.',category:'Everyday',icon:'⇄',popular:true},
  {id:'discount',name:'Discount Calculator',description:'Find sale price and money saved.',category:'Everyday',icon:'％'},
  {id:'tip',name:'Tip & Bill Split',description:'Work out a tip and split a bill fairly.',category:'Everyday',icon:'₹'},
  {id:'word',name:'Word Counter',description:'Count words, characters and reading time.',category:'Students',icon:'Aa',popular:true},
  {id:'case',name:'Text Case Converter',description:'Change text to uppercase, lowercase or title case.',category:'Students',icon:'Tt'},
  {id:'studytime',name:'Study Time Planner',description:'Calculate focused study sessions and breaks.',category:'Students',icon:'◷'},
  {id:'loan',name:'EMI Calculator',description:'Estimate monthly loan payments and interest.',category:'Office',icon:'₹',popular:true},
  {id:'salary',name:'Salary Breakdown',description:'Break an annual package into monthly amounts.',category:'Office',icon:'▤'},
  {id:'json',name:'JSON Formatter',description:'Make structured data easier to read.',category:'Developers',icon:'{}'},
  {id:'url',name:'URL Encoder & Decoder',description:'Convert text for safe use in web addresses.',category:'Developers',icon:'↗'},
  {id:'base64',name:'Base64 Converter',description:'Encode or decode Base64 text.',category:'Developers',icon:'64'},
  {id:'uuid',name:'Unique ID Generator',description:'Create a random unique identifier.',category:'Developers',icon:'#'},
  {id:'password',name:'Password Generator',description:'Create a strong password for your accounts.',category:'Everyday',icon:'✳',popular:true},
  {id:'gst',name:'GST Calculator',description:'Add or remove GST from an amount.',category:'Business',icon:'₹',popular:true},
  {id:'profit',name:'Profit Margin Calculator',description:'Calculate profit, markup and margin.',category:'Business',icon:'↗'},
  {id:'invoice',name:'Invoice Total Calculator',description:'Add item amounts and tax to estimate a total.',category:'Business',icon:'▧'},
  {id:'color',name:'Color Picker',description:'Choose a color and copy its HEX value.',category:'Creators',icon:'◉'},
 ];
 page=signal('home'); activeTool=signal('calculator'); search=signal(''); input=signal(''); second=signal(''); third=signal(''); output=signal(''); status=signal('');
 operation=signal('add'); unitType=signal('length'); gstRate=signal(18); passwordLength=signal(16); color=signal('#635bff');
 includeUpper=signal(true); includeLower=signal(true); includeNumbers=signal(true); includeSymbols=signal(true);
 readonly filteredTools=computed(()=>this.tools.filter(t=>(this.page()==='home'||this.page()==='all'||this.page()==='search'||t.category.toLowerCase()===this.page())&&(!this.search()||[t.name,t.description,t.category].join(' ').toLowerCase().includes(this.search().toLowerCase()))));
 readonly popularTools=this.tools.filter(t=>t.popular);
 get currentTool(){return this.tools.find(t=>t.id===this.activeTool())||this.tools[0];}
 get words(){return this.input().trim()?this.input().trim().split(/\s+/).length:0;}
 get chars(){return this.input().length;}
 get readingMinutes(){return this.words?Math.max(1,Math.ceil(this.words/200)):0;}
 get sentences(){return (this.input().match(/[.!?]+/g)||[]).length;}
 @HostListener('window:hashchange') onHash(){this.readHash();}
 ngOnInit(){this.readHash();}
 readHash(){const hash=decodeURIComponent(location.hash.replace(/^#\/?/,''));if(hash.startsWith('tool/')){this.activeTool.set(hash.slice(5));this.page.set('tool');}else if(hash){this.page.set(hash);}else this.page.set('home');}
 navigate(page:string){this.page.set(page);this.search.set('');location.hash=page==='home'?'':'/'+page;}
 openTool(id:string){this.activeTool.set(id);this.input.set('');this.second.set('');this.third.set('');this.output.set('');this.status.set('');this.page.set('tool');location.hash='/tool/'+id;window.scrollTo({top:0,behavior:'smooth'});}
 setSearch(v:string){this.search.set(v);if(v.trim())this.page.set('search');else if(this.page()==='search')this.page.set('home');}
 openSearch(){this.page.set('search');location.hash='/search';window.scrollTo({top:0,behavior:'smooth'});}
 clear(){this.input.set('');this.second.set('');this.third.set('');this.output.set('');this.status.set('');}
 calculate(){
  const a=Number(this.input()),b=Number(this.second()),c=Number(this.third());
  this.status.set('');this.output.set('');
  if(this.activeTool()==='word'){this.output.set(this.words+' words · '+this.chars+' characters · '+this.sentences+' sentences · '+(this.words?Math.max(1,Math.ceil(this.words/200)):0)+' min read');return;}
  if(this.activeTool()==='case'){const s=this.input();this.output.set(this.operation()==='upper'?s.toUpperCase():this.operation()==='lower'?s.toLowerCase():s.toLowerCase().replace(/\b\w/g,x=>x.toUpperCase()));return;}
  if(this.activeTool()==='json'){try{this.output.set(JSON.stringify(JSON.parse(this.input()),null,2));}catch{this.status.set('That does not look like valid JSON. Check the brackets and commas.');}return;}
  if(this.activeTool()==='url'){try{this.output.set(this.operation()==='decode'?decodeURIComponent(this.input()):encodeURIComponent(this.input()));}catch{this.status.set('Could not decode this text. Check the URL format.');}return;}
  if(this.activeTool()==='base64'){try{this.output.set(this.operation()==='decode'?decodeURIComponent(escape(atob(this.input()))):btoa(unescape(encodeURIComponent(this.input()))));}catch{this.status.set('Could not process this Base64 text.');}return;}
  if(this.activeTool()==='uuid'){this.output.set(crypto.randomUUID());return;}
  if(this.activeTool()==='password'){this.generatePassword();return;}
  if(this.activeTool()==='color'){this.output.set(this.color().toUpperCase());return;}
  if(this.activeTool()==='calculator'){if(!Number.isFinite(a)||!Number.isFinite(b)){this.status.set('Enter two valid numbers.');return;}const r=this.operation()==='subtract'?a-b:this.operation()==='multiply'?a*b:this.operation()==='divide'?a/b:a+b;this.output.set(Number.isFinite(r)?String(Number(r.toFixed(8))):'Cannot divide by zero.');return;}
  if(this.activeTool()==='percentage'){if(!Number.isFinite(a)||!Number.isFinite(b)){this.status.set('Enter valid numbers.');return;}this.output.set(b+'% of '+a+' = '+(a*b/100));return;}
  if(this.activeTool()==='discount'){if(!Number.isFinite(a)||!Number.isFinite(b)||a<0){this.status.set('Enter a valid price and discount.');return;}this.output.set('You save: ₹'+(a*b/100).toFixed(2)+'\nSale price: ₹'+(a-a*b/100).toFixed(2));return;}
  if(this.activeTool()==='gst'){if(!Number.isFinite(a)||a<0){this.status.set('Enter a valid amount.');return;}const tax=a*this.gstRate()/100;this.output.set('GST amount: ₹'+tax.toFixed(2)+'\nTotal including GST: ₹'+(a+tax).toFixed(2));return;}
  if(this.activeTool()==='loan'){if(!Number.isFinite(a)||!Number.isFinite(b)||!Number.isFinite(c)||a<=0||c<=0){this.status.set('Enter loan amount, annual interest and duration in years.');return;}const r=b/1200,n=c*12,emi=r===0?a/n:a*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);this.output.set('Monthly EMI: ₹'+emi.toFixed(2)+'\nTotal payment: ₹'+(emi*n).toFixed(2)+'\nTotal interest: ₹'+(emi*n-a).toFixed(2));return;}
  if(this.activeTool()==='salary'){if(!Number.isFinite(a)||a<0){this.status.set('Enter a valid annual salary.');return;}this.output.set('Monthly gross estimate: ₹'+(a/12).toFixed(2)+'\nAnnual package: ₹'+a.toLocaleString('en-IN')+'\nNote: actual take-home depends on deductions and salary structure.');return;}
  if(this.activeTool()==='profit'){if(!Number.isFinite(a)||!Number.isFinite(b)||a<=0){this.status.set('Enter valid cost and selling prices.');return;}const p=b-a;this.output.set('Profit: ₹'+p.toFixed(2)+'\nProfit margin: '+(p/b*100).toFixed(2)+'%\nMarkup: '+(p/a*100).toFixed(2)+'%');return;}
  if(this.activeTool()==='tip'){if(!Number.isFinite(a)||!Number.isFinite(b)||!Number.isFinite(c)||a<0||c<=0){this.status.set('Enter bill amount, tip percentage and number of people.');return;}const total=a+a*b/100;this.output.set('Tip: ₹'+(a*b/100).toFixed(2)+'\nTotal bill: ₹'+total.toFixed(2)+'\nEach person pays: ₹'+(total/c).toFixed(2));return;}
  if(this.activeTool()==='invoice'){if(!Number.isFinite(a)||!Number.isFinite(b)||!Number.isFinite(c)){this.status.set('Enter valid subtotal, tax and discount.');return;}this.output.set('Subtotal: ₹'+a.toFixed(2)+'\nTax: ₹'+(a*b/100).toFixed(2)+'\nDiscount: ₹'+c.toFixed(2)+'\nEstimated total: ₹'+(a+a*b/100-c).toFixed(2));return;}
  if(this.activeTool()==='date'){const d1=new Date(this.input()),d2=new Date(this.second());if(isNaN(d1.getTime())||isNaN(d2.getTime())){this.status.set('Choose both dates.');return;}this.output.set(Math.abs(Math.round((d2.getTime()-d1.getTime())/86400000))+' days between these dates.');return;}
  if(this.activeTool()==='age'){const dob=new Date(this.input()),today=new Date();if(isNaN(dob.getTime())||dob>today){this.status.set('Enter a valid date of birth in the past.');return;}let years=today.getFullYear()-dob.getFullYear(),months=today.getMonth()-dob.getMonth(),days=today.getDate()-dob.getDate();if(days<0){months--;days+=new Date(today.getFullYear(),today.getMonth(),0).getDate();}if(months<0){years--;months+=12;}this.output.set(years+' years, '+months+' months and '+days+' days');return;}
  if(this.activeTool()==='unit'){if(!Number.isFinite(a)){this.status.set('Enter a valid number.');return;}let result=a;if(this.operation()==='km-mi')result=a*0.621371;else if(this.operation()==='mi-km')result=a/0.621371;else if(this.operation()==='kg-lb')result=a*2.20462;else if(this.operation()==='lb-kg')result=a/2.20462;else if(this.operation()==='c-f')result=a*9/5+32;else if(this.operation()==='f-c')result=(a-32)*5/9;else if(this.operation()==='cm-in')result=a/2.54;else if(this.operation()==='in-cm')result=a*2.54;this.output.set(result.toFixed(4).replace(/\.?0+$/,'')+' '+({ 'km-mi':'miles','mi-km':'km','kg-lb':'lb','lb-kg':'kg','c-f':'°F','f-c':'°C','cm-in':'inches','in-cm':'cm'} as any)[this.operation()]);return;}
  if(this.activeTool()==='studytime'){if(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<0){this.status.set('Enter study minutes and break minutes.');return;}this.output.set('One session: '+a+' minutes study + '+b+' minutes break.\nIn 2 hours you can fit approximately '+Math.floor(120/(a+b))+' full sessions.');return;}
 }
 generatePassword(){const chars=(this.includeUpper()?'ABCDEFGHJKLMNPQRSTUVWXYZ':'')+(this.includeLower()?'abcdefghijkmnopqrstuvwxyz':'')+(this.includeNumbers()?'23456789':'')+(this.includeSymbols()?'!@#$%^&*()-_=+[]{}?':'');if(!chars){this.status.set('Choose at least one character type.');return;}const bytes=new Uint32Array(this.passwordLength());crypto.getRandomValues(bytes);this.output.set(Array.from(bytes,n=>chars[n%chars.length]).join(''));this.status.set('Password created. Save it somewhere safe.');}
 copy(){if(this.output())navigator.clipboard.writeText(this.output()).then(()=>this.status.set('Copied to clipboard.'));}
 onColor(v:string){this.color.set(v);this.output.set(v.toUpperCase());}
}