// Each lab has an explicit, measurable brief. The values are exercise-specific, not universal design rules.
const range=(key,label,min,max,step,initial,pass,unit='px')=>({key,label,type:'range',min,max,step,initial,pass,unit});
const select=(key,label,options,initial,pass)=>({key,label,type:'select',options,initial,pass:[pass]});
const toggle=(key,label,initial,pass)=>({key,label,type:'toggle',initial,pass:[pass]});
const task=(title,brief,hint,kind,controls,example)=>({title,brief,hint,kind,controls,example});
const types=[
 task('Make the headline lead','Set the headline between 28 and 36 px, and body text between 15 and 18 px.','Use scale to separate the title from reading text.','editorial',[range('titleSize','Headline',16,48,1,18,[28,36]),range('bodySize','Body',10,24,1,12,[15,18])],'type-scale'),
 task('Readable line length','Keep the paragraph between 45 and 65 characters per line at the desktop sample width.','Line length is a measure, not a fixed page width.','editorial',[range('measure','Text measure',25,85,5,85,[45,65],'ch')],'editorial-layout'),
 task('Give text breathing room','Use body line height between 1.5 and 1.7.','Dense text needs room between baselines.','editorial',[range('leading','Line height',1,2,0.1,1.1,[1.5,1.7],'×')],'type-scale'),
 task('Align financial figures','Enable tabular digits and align amounts at the right edge.','Matching digit widths and a common edge help comparison.','numbers',[toggle('tabular','Tabular digits',false,true),select('align','Amount alignment',['Left','Center','Right'],0,2)],'type-scale'),
 task('Keep labels secondary','Use a 12–14 px label and a 22–28 px value.','The actual value should be easier to find than its label.','metric',[range('labelSize','Label',10,24,1,20,[12,14]),range('valueSize','Value',14,36,1,16,[22,28])],'visual-language-lab')
];
const tokens=[
 task('Use semantic roles','Choose the surface text role, not the raw accent or disabled color.','Tokens describe purpose rather than a particular hex value.','token',[select('inkRole','Text token',['Accent','On surface','Disabled'],0,1)],'semantic-colors'),
 task('Make dark mode readable','Switch to Dark and use the On surface role for text.','The role remains stable while its color mapping changes.','token',[select('theme','Theme',['Light','Dark'],0,1),select('inkRole','Text token',['Accent','On surface','Disabled'],2,1)],'theme-system'),
 task('Separate surfaces','Use a raised surface and a visible boundary, without a strong shadow.','A border and surface role can communicate hierarchy quietly.','surface',[select('surface','Panel surface',['Canvas','Raised','Accent'],0,1),toggle('border','Panel border',false,true)],'surface-hierarchy'),
 task('Use one action accent','Keep the primary action accent and the secondary action neutral.','Two equally loud actions make prioritization difficult.','actions',[select('primaryRole','Primary',['Neutral','Accent','Danger'],0,1),select('secondaryRole','Secondary',['Neutral','Accent','Danger'],1,0)],'semantic-colors'),
 task('Name the state','Use a danger color and include the status text, not a colored dot alone.','Color should reinforce a meaning that text already conveys.','status',[select('state','Semantic state',['Neutral','Success','Danger'],1,2),toggle('stateLabel','Show status label',false,true)],'semantic-colors')
];
const spacing=[
 task('Build a spacing rhythm','Use a 16 px outer inset and an 8 px gap between related items.','Related items should sit closer than the enclosing boundary.','list',[range('padding','Outer inset',4,32,4,4,[16,16]),range('gap','Item gap',4,24,4,20,[8,8])],'spacing-grid'),
 task('Group related fields','Set a 4–8 px label gap and 20–28 px separation between fields.','Proximity makes a label belong to its input.','form',[range('gap','Label gap',0,24,4,20,[4,8]),range('sectionGap','Field gap',8,40,4,8,[20,28])],'spacing-grid'),
 task('Align the list','Align rows at Start and use the same horizontal inset.','A common edge establishes an invisible grid.','list',[select('align','Row alignment',['Center','Start','End'],0,1),range('padding','Inset',4,32,4,8,[16,24])],'spacing-grid'),
 task('Avoid cramped cards','Give the card 20–28 px padding and a 12–16 px content gap.','The edge of the card should not compete with its content.','surface',[range('padding','Card padding',4,36,4,4,[20,28]),range('gap','Content gap',4,24,4,4,[12,16])],'surface-hierarchy'),
 task('Design a compact toolbar','Keep controls at least 44 px high and the gap at 8–12 px.','Compact does not mean hard to activate.','actions',[range('target','Control height',24,56,4,28,[44,56]),range('gap','Control gap',0,24,4,0,[8,12])],'mobile-navigation')
];
const components=[
 task('Name the main action','Label the primary button Save changes, and keep Cancel as secondary.','The label should say what will happen.','actions',[select('actionLabel','Primary label',['Go','Save changes','OK'],0,1),select('secondaryRole','Cancel style',['Neutral','Accent','Danger'],1,0)],'button-family'),
 task('Represent a pending save','Set the button to Saving and prevent repeated activation.','Pending is not success. Keep the state honest.','button',[select('buttonState','Button state',['Idle','Saving','Saved'],2,1),toggle('disabled','Disable repeated activation',false,true)],'micro-feedback'),
 task('Make errors actionable','Show an inline error and keep the entered email.','Feedback should help recovery without losing work.','form',[toggle('error','Show inline error',false,true),toggle('preserve','Preserve typed email',false,true)],'form-fields'),
 task('Show a selected tab','Select Activity and show its active indicator.','Selection must be visible beyond a subtle color change.','tabs',[select('activeTab','Selected tab',['Overview','Activity','Settings'],0,1),toggle('indicator','Active indicator',false,true)],'tabs-segments'),
 task('Make deletion intentional','Use a danger action and make the label Delete file.','Destructive actions need accurate consequence language.','actions',[select('primaryRole','Primary',['Neutral','Accent','Danger'],1,2),select('actionLabel','Action label',['Go','Delete file','OK'],2,1)],'dialog-sheet')
];
const responsive=[
 task('Fit a mobile dashboard','Set the sample viewport to 320 px and choose one column.','Recompose cards instead of shrinking every label.','grid',[range('viewport','Sample width',320,640,40,640,[320,320]),select('columns','Columns',['One','Two','Three'],2,0)],'dashboard-shell'),
 task('Use the wider canvas','Set the sample width to 640 px and choose two columns.','Use the available space without spreading the hierarchy too far.','grid',[range('viewport','Sample width',320,640,40,320,[640,640]),select('columns','Columns',['One','Two','Three'],0,1)],'dashboard-shell'),
 task('Keep navigation available','Use compact navigation at the narrow sample width.','Keep the main task visible and move secondary navigation to a reachable control.','nav',[range('viewport','Sample width',320,640,40,640,[320,400]),select('navigation','Navigation',['Full sidebar','Compact menu'],0,1)],'mobile-navigation'),
 task('Support larger text','Increase text to 20–24 px and enable wrapping.','A larger font should reflow, not clip the message.','editorial',[range('bodySize','Text size',12,24,1,12,[20,24]),toggle('wrap','Allow wrapping',false,true)],'editorial-layout'),
 task('Preserve the main content','Use stacked detail at 320–400 px, with a visible return control.','A detail page needs a way back to the preserved context.','detail',[range('viewport','Sample width',320,640,40,640,[320,400]),select('navigation','Layout',['Split pane','Stacked detail'],0,1),toggle('back','Show return control',false,true)],'master-detail')
];
const quality=[
 task('Keep focus visible','Show a focus indicator and use the neutral secondary action.','A keyboard user must see which action has focus.','focus',[toggle('focus','Visible focus',false,true),select('secondaryRole','Secondary action',['Neutral','Accent','Danger'],1,0)],'button-family'),
 task('Design a useful empty state','Show a meaningful empty message with a recovery action.','An empty result is a state with a next step.','empty',[toggle('emptyMessage','Explain empty state',false,true),toggle('recovery','Recovery action',false,true)],'form-fields'),
 task('Communicate loading','Show loading status and preserve the content region height.','Predictable geometry reduces layout jumps.','loading',[toggle('stateLabel','Loading label',false,true),toggle('reserve','Reserve content space',false,true)],'surface-hierarchy'),
 task('Avoid color-only charts','Enable direct labels and values on the chart.','The numbers must remain interpretable without color vision.','chart',[toggle('chartLabels','Direct labels',false,true),toggle('chartValues','Visible values',false,true)],'accessible-charts'),
 task('Finish a coherent component','Use a neutral surface, consistent 16 px padding, and a visible status label.','A final check combines token roles, spacing and readable state.','status',[select('surface','Surface',['Canvas','Raised','Accent'],2,0),range('padding','Inset',4,32,4,4,[16,16]),toggle('stateLabel','Status text',false,true)],'visual-language-lab')
];
export const designModules=[
 ['type','Typography & hierarchy',types],['tokens','Color & semantic tokens',tokens],['spacing','Spacing & component anatomy',spacing],['components','Component states & variants',components],['responsive','Responsive composition',responsive],['quality','Accessibility & system quality',quality]
].map(([slug,title,cases])=>({id:'design-'+slug,title,cases:cases.map((q,i)=>({...q,id:'design-'+slug+'-'+(i+1)}))}));
export const designCases=designModules.flatMap(m=>m.cases);
const ids=new Set(designCases.map(q=>q.id));
export function normalizeDesignProgress(raw){return {completed:Array.isArray(raw?.completed)?[...new Set(raw.completed.filter(id=>ids.has(id)))]:[]};}
export function initialDesignValues(q){return Object.fromEntries(q.controls.map(c=>[c.key,c.initial]));}
export function checkDesignCase(q,values){return q.controls.every(c=>c.type==='range'?Number.isFinite(values[c.key])&&values[c.key]>=c.pass[0]&&values[c.key]<=c.pass[1]:values[c.key]===c.pass[0]);}
export const designProgressKey=id=>'retouch.design-systems.v1'+(id?'.'+id:'');
