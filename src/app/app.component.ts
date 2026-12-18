import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type ToolId = 'word'|'json'|'password'|'url'|'base64'|'uuid'|'case'|'color';
interface Tool { id: ToolId; name: string; description: string; category: string; icon: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly tools: Tool[] = [
    {id:'word',name:'Word Counter',description:'Count words, characters and reading time.',category:'Text',icon:'Aa'},
    {id:'json',name:'JSON Formatter',description:'Format, validate and minify JSON data.',category:'Developer',icon:'{}'},
    {id:'password',name:'Password Generator',description:'Create strong, random passwords instantly.',category:'Security',icon:'✳'},
    {id:'url',name:'URL Encoder / Decoder',description:'Safely encode or decode URL text.',category:'Developer',icon:'↗'},
    {id:'base64',name:'Base64 Converter',description:'Convert text to and from Base64.',category:'Developer',icon:'64'},
    {id:'uuid',name:'UUID Generator',description:'Generate unique version 4 identifiers.',category:'Developer',icon:'#'},
    {id:'case',name:'Text Case Converter',description:'Switch between upper, lower and title case.',category:'Text',icon:'Tt'},
    {id:'color',name:'Color Picker',description:'Explore a color and copy HEX, RGB or HSL.',category:'Design',icon:'◉'}
  ];
  activeTool = signal<ToolId>('word');
  search = signal('');
  category = signal('All tools');
  input = signal('');
  output = signal('');
  status = signal('');
  passwordLength = signal(18);
  includeUpper = signal(true);
  includeLower = signal(true);
  includeNumbers = signal(true);
  includeSymbols = signal(true);
  color = signal('#635bff');
  copied = signal(false);
  filteredTools = computed(() => this.tools.filter(t =>
    (this.category()==='All tools' || t.category===this.category()) &&
    (t.name.toLowerCase().includes(this.search().toLowerCase()) || t.description.toLowerCase().includes(this.search().toLowerCase()))
  ));
  get currentTool(): Tool { return this.tools.find(t=>t.id===this.activeTool())!; }
  get words(): number { return this.input().trim() ? this.input().trim().split(/\s+/).length : 0; }
  get chars(): number { return this.input().length; }
  get sentences(): number { return (this.input().match(/[.!?]+/g)||[]).length; }
  get readingTime(): string { return this.words ? Math.max(1,Math.ceil(this.words/200))+' min' : '0 min'; }
  selectTool(id: ToolId): void { this.activeTool.set(id); this.input.set(''); this.output.set(''); this.status.set(''); }
  run(): void {
    const value=this.input();
    this.status.set('');
    try {
      switch(this.activeTool()) {
        case 'json': this.output.set(JSON.stringify(JSON.parse(value),null,2)); break;
        case 'url': this.output.set(encodeURIComponent(value)); break;
        case 'base64': this.output.set(btoa(unescape(encodeURIComponent(value)))); break;
        case 'case': this.output.set(value.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())); break;
        default: this.output.set(value);
      }
      if(!value && !['uuid'].includes(this.activeTool())) this.status.set('Add some text above first.');
    } catch { this.status.set('Invalid input. Please check the content and try again.'); this.output.set(''); }
  }
  decode(): void {
    try {
      const value=this.input();
      if(this.activeTool()==='url') this.output.set(decodeURIComponent(value));
      else if(this.activeTool()==='base64') this.output.set(decodeURIComponent(escape(atob(value))));
      else if(this.activeTool()==='json') this.output.set(JSON.stringify(JSON.parse(value)));
      else this.run();
      this.status.set('');
    } catch { this.status.set('Could not decode this input. Check its format.'); }
  }
  minify(): void {
    try { this.output.set(JSON.stringify(JSON.parse(this.input()))); this.status.set('JSON minified successfully.'); }
    catch { this.status.set('Invalid JSON. Please check your input.'); }
  }
  generatePassword(): void {
    const chars=(this.includeUpper()?'ABCDEFGHJKLMNPQRSTUVWXYZ':'')+(this.includeLower()?'abcdefghijkmnopqrstuvwxyz':'')+(this.includeNumbers()?'23456789':'')+(this.includeSymbols()?'!@#$%^&*()-_=+[]{}?':'');
    if(!chars) { this.status.set('Select at least one character type.'); return; }
    const bytes=new Uint32Array(this.passwordLength()); crypto.getRandomValues(bytes);
    this.output.set(Array.from(bytes,n=>chars[n%chars.length]).join('')); this.status.set('Strong password generated.');
  }
  generateUuid(): void { this.output.set(crypto.randomUUID()); this.status.set('New UUID generated.'); }
  onColorChange(value: string): void { this.color.set(value); this.output.set(value.toUpperCase()); }
  copy(): void {
    const text=this.activeTool()==='color'?this.color():this.output();
    if(!text) return;
    navigator.clipboard.writeText(text).then(()=>{this.copied.set(true);setTimeout(()=>this.copied.set(false),1600);});
  }
  clear(): void { this.input.set(''); this.output.set(''); this.status.set(''); }
}