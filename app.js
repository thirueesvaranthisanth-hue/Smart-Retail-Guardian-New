/* Smart Retail Guardian - offline-first browser prototype.
   Local data: IndexedDB. Cloud sync, SMS and WhatsApp require secure backend integrations. */

const TA={
'Mode':'முறை','Simple Mode':'எளிய முறை','Advanced Mode':'மேம்பட்ட முறை','Data is stored on this device. Please make backups regularly.':'தரவு இந்தச் சாதனத்தில் சேமிக்கப்படுகிறது. அவ்வப்போது காப்புப்பிரதி எடுக்கவும்.','Dashboard':'முகப்புப் பலகை','Sales & Billing':'விற்பனை மற்றும் ரசீது','Customers & Credit':'வாடிக்கையாளர்கள் மற்றும் கடன்','Products & Inventory':'பொருட்கள் மற்றும் இருப்பு','Expiry Tracking':'காலாவதி கண்காணிப்பு','AI Business Insights':'AI வணிகக் குறிப்புகள்','Shop Safety':'கடை பாதுகாப்பு','Notifications':'அறிவிப்புகள்','Reports & Backup':'அறிக்கைகள் மற்றும் காப்புப்பிரதி',
'Good day, Shop Owner':'வணக்கம்! கடை உரிமையாளரே','Here is what is happening in your shop today.':'இன்றைய உங்கள் கடையின் நிலவரம் இதோ.','New Sale':'புதிய விற்பனை','Today\'s Sales':'இன்றைய விற்பனை','Outstanding Credit':'பெற வேண்டிய கடன்','Products in Stock':'இருப்பிலுள்ள பொருட்கள்','Expiry Alerts':'காலாவதி எச்சரிக்கைகள்','transactions today':'இன்றைய பரிவர்த்தனைகள்','registered customers':'பதிவு செய்த வாடிக்கையாளர்கள்','product types':'பொருள் வகைகள்','low-stock products':'குறைந்த இருப்புள்ள பொருட்கள்','Sales Overview':'விற்பனை நிலவரம்','Last 7 days':'கடந்த 7 நாட்கள்','all-time':'மொத்தம்','Attention Needed':'கவனம் தேவை','Live from local records':'சேமித்த விவரங்களின் அடிப்படையில்','Low stock alert':'குறைந்த இருப்பு எச்சரிக்கை','product(s) need restocking':'பொருட்களை மீண்டும் கொள்வனவு செய்ய வேண்டும்','Expiry approaching':'காலாவதி நெருங்குகிறது','product(s) expire within 14 days':'பொருட்கள் 14 நாட்களுக்குள் காலாவதியாகும்','Pending customer credit':'வாடிக்கையாளர்களிடமிருந்து பெற வேண்டிய கடன்','remains unpaid':'இன்னும் செலுத்தப்படவில்லை','All clear':'எல்லாம் சரியாக உள்ளது','No urgent business alerts':'அவசர எச்சரிக்கைகள் இல்லை','Recent Sales':'அண்மைய விற்பனைகள்','View all':'அனைத்தையும் பார்க்க','DATE':'தேதி','INVOICE':'ரசீது எண்','CUSTOMER':'வாடிக்கையாளர்','TOTAL':'மொத்தம்','PAYMENT':'கட்டணம்','STATUS':'நிலை','No sales recorded. Add your first sale.':'விற்பனை விவரம் இல்லை. முதல் விற்பனையைப் பதிவு செய்யுங்கள்.','No records yet':'இதுவரை விவரங்கள் இல்லை','Record cash and credit sales. Sales are saved on this device even without internet.':'பணம் மற்றும் கடன் விற்பனைகளைப் பதிவு செய்யுங்கள். இணையமில்லாமலும் விவரங்கள் சேமிக்கப்படும்.','Record Sale':'விற்பனையைப் பதிவு செய்','ITEMS':'பொருட்கள்','PAID':'செலுத்தியது','BALANCE':'மீதிக் கடன்','ACTION':'செயல்','Details':'விவரங்கள்','No sales recorded yet':'இதுவரை விற்பனை இல்லை',
'Manage customer details, outstanding balances and payment reminders.':'வாடிக்கையாளர் விவரங்கள், கடன் நிலுவை மற்றும் கட்டண நினைவூட்டல்களை நிர்வகிக்கவும்.','Add Customer':'வாடிக்கையாளரைச் சேர்','PHONE':'தொலைபேசி எண்','TOTAL PURCHASES':'மொத்த கொள்வனவு','OUTSTANDING CREDIT':'நிலுவைக் கடன்','ACTIONS':'செயல்கள்','Remind':'நினைவூட்டு','Add payment':'கட்டணம் சேர்','History':'வரலாறு','No customers added yet':'வாடிக்கையாளர்கள் இன்னும் சேர்க்கப்படவில்லை','Reminder messages are prepared for you. SMS/WhatsApp delivery requires a phone/network and, for automatic sending, a connected provider backend. Never send reminders without customer consent.':'நினைவூட்டல் செய்தி தயார் செய்யப்படும். SMS/WhatsApp அனுப்ப தொலைபேசி மற்றும் இணைய இணைப்பு தேவை. வாடிக்கையாளர் அனுமதியுடன் மட்டுமே அனுப்பவும்.',
'Manage products, selling prices, stock levels and batch expiry dates.':'பொருட்கள், விற்பனை விலை, இருப்பு மற்றும் காலாவதி தேதிகளை நிர்வகிக்கவும்.','Add Product':'பொருளைச் சேர்','PRODUCT':'பொருள்','SKU':'பொருள் குறியீடு','CATEGORY':'வகை','SELL PRICE':'விற்பனை விலை','COST':'கொள்வனவு விலை','STOCK':'இருப்பு','EXPIRY':'காலாவதி','Edit':'திருத்து','Delete':'நீக்கு','Delete all saved records':'சேமித்த அனைத்து பதிவுகளையும் நீக்கு','Delete all records':'அனைத்து பதிவுகளையும் நீக்கு','Delete this sale permanently? The sold quantities will be returned to stock.':'இந்த விற்பனையை நிரந்தரமாக நீக்கவா? விற்ற பொருட்களின் அளவு மீண்டும் இருப்பில் சேர்க்கப்படும்.','Delete this customer permanently?':'இந்த வாடிக்கையாளரை நிரந்தரமாக நீக்கவா?','Delete this notification?':'இந்த அறிவிப்பை நீக்கவா?','Delete this safety log?':'இந்த பாதுகாப்புப் பதிவை நீக்கவா?','All shop records deleted':'கடையின் அனைத்து பதிவுகளும் நீக்கப்பட்டன','No products added yet':'பொருட்கள் இன்னும் சேர்க்கப்படவில்லை',
'Monitor upcoming and expired stock. Add batch-level expiry dates for accurate tracking.':'காலாவதியாகவுள்ள மற்றும் காலாவதியான பொருட்களைக் கண்காணிக்கவும்.','Expired':'காலாவதியானது','Already past expiry':'காலாவதி தேதி கடந்துவிட்டது','Within 7 days':'7 நாட்களுக்குள்','Urgent attention':'உடனடி கவனம் தேவை','Within 30 days':'30 நாட்களுக்குள்','Plan stock rotation':'இருப்பு மாற்றத்தைத் திட்டமிடுங்கள்','Tracked products':'கண்காணிக்கப்படும் பொருட்கள்','Products with expiry dates':'காலாவதி தேதி உள்ள பொருட்கள்','EXPIRY DATE':'காலாவதி தேதி','DAYS LEFT':'மீதமுள்ள நாட்கள்','Urgent':'அவசரம்','Upcoming':'நெருங்குகிறது','Good':'சரி','No expiry dates recorded':'காலாவதி தேதிகள் பதிவு செய்யப்படவில்லை',
'Add customer':'வாடிக்கையாளரைச் சேர்','Edit customer':'வாடிக்கையாளர் விவரங்களைத் திருத்து','Save changes':'மாற்றங்களைச் சேமி','New customer name *':'புதிய வாடிக்கையாளர் பெயர் *','＋ New customer – enter details':'＋ புதிய வாடிக்கையாளர் – விவரங்களை உள்ளிடவும்','For a new customer, enter their name and phone number here. Their details will be saved to Customers automatically when the sale is saved.':'புதிய வாடிக்கையாளரின் பெயர் மற்றும் தொலைபேசி எண்ணை இங்கே உள்ளிடவும். விற்பனையைச் சேமிக்கும்போது விவரங்கள் தானாகவே வாடிக்கையாளர் பட்டியலில் சேர்க்கப்படும்.','You can edit customer names and phone numbers at any time. Existing sales and credit history remain linked to the same customer.':'வாடிக்கையாளர் பெயர் மற்றும் தொலைபேசி எண்ணை எப்போது வேண்டுமானாலும் திருத்தலாம். பழைய விற்பனை மற்றும் கடன் வரலாறு அதே வாடிக்கையாளருடன் இணைந்திருக்கும்.','Customer details updated':'வாடிக்கையாளர் விவரங்கள் புதுப்பிக்கப்பட்டன','Enter the new customer name and phone number':'புதிய வாடிக்கையாளரின் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்','Customer name *':'வாடிக்கையாளர் பெயர் *','Phone number *':'தொலைபேசி எண் *','Address (optional)':'முகவரி (விருப்பம்)','Notes':'குறிப்புகள்','Save customer':'வாடிக்கையாளரைச் சேமி','Cancel':'ரத்து செய்','Customer saved':'வாடிக்கையாளர் சேமிக்கப்பட்டார்','Add product':'பொருளைச் சேர்','Edit product':'பொருளைத் திருத்து','Product name *':'பொருளின் பெயர் *','SKU / Barcode':'பொருள் குறியீடு / பார்கோடு','Selling price (Rs.) *':'விற்பனை விலை (ரூ.) *','Cost price (Rs.)':'கொள்வனவு விலை (ரூ.)','Stock quantity *':'இருப்பு அளவு *','Category':'வகை','Expiry date (optional)':'காலாவதி தேதி (விருப்பம்)','Save product':'பொருளைச் சேமி','Product saved':'பொருள் சேமிக்கப்பட்டது',
'Record a sale':'விற்பனையைப் பதிவு செய்','Customer':'வாடிக்கையாளர்','Walk-in customer / Cash':'நேரடி வாடிக்கையாளர் / பணம்','Product':'பொருள்','Quantity':'அளவு','Add product':'பொருளைச் சேர்','Payment type':'கட்டண வகை','Cash':'பணம்','Credit':'கடன்','Partial':'பகுதி கட்டணம்','Amount paid (Rs.)':'செலுத்திய தொகை (ரூ.)','Credit due date':'கடன் செலுத்த வேண்டிய தேதி','Save sale':'விற்பனையைச் சேமி','No products added.':'பொருட்கள் சேர்க்கப்படவில்லை.','Check product quantity and available stock':'பொருளின் அளவு மற்றும் இருப்பைச் சரிபார்க்கவும்','Not enough stock':'போதிய இருப்பு இல்லை','Sale saved on this device':'விற்பனை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது',
'Record customer payment':'வாடிக்கையாளர் கட்டணத்தைப் பதிவு செய்','Payment is allocated to the oldest outstanding sale first.':'முதலில் பழைய நிலுவைக் கடனுக்குக் கட்டணம் ஒதுக்கப்படும்.','Total outstanding':'மொத்த நிலுவை','Amount received (Rs.) *':'பெற்ற தொகை (ரூ.) *','Payment method':'கட்டண முறை','Bank transfer':'வங்கி பரிமாற்றம்','Other':'மற்றவை','Save payment':'கட்டணத்தைச் சேமி','Customer payment saved':'வாடிக்கையாளர் கட்டணம் சேமிக்கப்பட்டது','Prepare customer reminder':'வாடிக்கையாளர் நினைவூட்டலைத் தயார் செய்','Outstanding amount':'நிலுவைத் தொகை','Message':'செய்தி','Close':'மூடு','Open SMS':'SMS திற','Open WhatsApp':'WhatsApp திற','No outstanding balance for this customer':'இந்த வாடிக்கையாளருக்கு நிலுவைத் தொகை இல்லை',
'Online · local-first':'இணையம் உள்ளது · சாதனச் சேமிப்பு','Offline · local data':'இணையமில்லை · உள்ளூர் தரவு','Internet available':'இணைய இணைப்பு உள்ளது','Offline mode':'இணையமில்லா முறை','Local mode':'உள்ளூர் முறை','Simple mode enabled':'எளிய முறை இயக்கப்பட்டது','Advanced mode enabled':'மேம்பட்ட முறை இயக்கப்பட்டது','Refresh application':'செயலியை மீண்டும் திற','Page could not load':'பக்கத்தைத் திறக்க முடியவில்லை','Local database connection failed. Please refresh the page. If the problem continues, run this app using VS Code Live Server or http://localhost.':'உள்ளூர் தரவுத்தள இணைப்பில் சிக்கல். பக்கத்தை மீண்டும் திறக்கவும். சிக்கல் தொடர்ந்தால் VS Code Live Server மூலம் இயக்கவும்.'
};

const SI={
'Mode':'මාදිලිය','Simple Mode':'සරල මාදිලිය','Advanced Mode':'උසස් මාදිලිය','Dashboard':'ප්‍රධාන පුවරුව','Sales & Billing':'විකුණුම් සහ බිල්පත්','Customers & Credit':'ගනුදෙනුකරුවන් සහ ණය','Products & Inventory':'භාණ්ඩ සහ තොග','Expiry Tracking':'කල් ඉකුත්වීම නිරීක්ෂණය','AI Business Insights':'AI ව්‍යාපාරික තොරතුරු','Shop Safety':'වෙළඳසැල් ආරක්ෂාව','Notifications':'දැනුම්දීම්','Reports & Backup':'වාර්තා සහ උපස්ථ','Good day, Shop Owner':'ආයුබෝවන්, වෙළඳසැල් හිමිකරු','Here is what is happening in your shop today.':'අද ඔබේ වෙළඳසැලේ තත්ත්වය මෙන්න.','New Sale':'නව විකුණුම',"Today's Sales":'අද විකුණුම්','Outstanding Credit':'අයවිය යුතු ණය','Products in Stock':'තොගයේ ඇති භාණ්ඩ','Expiry Alerts':'කල් ඉකුත්වීමේ අනතුරු ඇඟවීම්','Sales Overview':'විකුණුම් සාරාංශය','Last 7 days':'පසුගිය දින 7','Attention Needed':'අවධානය අවශ්‍යයි','Recent Sales':'මෑත විකුණුම්','View all':'සියල්ල බලන්න','DATE':'දිනය','INVOICE':'බිල්පත් අංකය','CUSTOMER':'ගනුදෙනුකරු','TOTAL':'එකතුව','PAYMENT':'ගෙවීම','STATUS':'තත්ත්වය','No sales recorded. Add your first sale.':'විකුණුම් වාර්තා නැත. පළමු විකුණුම එක් කරන්න.','Record Sale':'විකුණුම සටහන් කරන්න','Manage customer details, outstanding balances and payment reminders.':'ගනුදෙනුකරුවන්ගේ විස්තර, හිඟ මුදල් සහ ගෙවීම් මතක් කිරීම් කළමනාකරණය කරන්න.','Add Customer':'ගනුදෙනුකරුවෙකු එක් කරන්න','PHONE':'දුරකථන අංකය','TOTAL PURCHASES':'මුළු මිලදී ගැනීම්','OUTSTANDING CREDIT':'හිඟ ණය','ACTIONS':'ක්‍රියාමාර්ග','Remind':'මතක් කරන්න','Add payment':'ගෙවීමක් එක් කරන්න','History':'ඉතිහාසය','No customers added yet':'තවම ගනුදෙනුකරුවන් එක් කර නැත','Manage products, selling prices, stock levels and batch expiry dates.':'භාණ්ඩ, විකුණුම් මිල, තොග ප්‍රමාණ සහ කල් ඉකුත්වන දින කළමනාකරණය කරන්න.','Add Product':'භාණ්ඩයක් එක් කරන්න','PRODUCT':'භාණ්ඩය','SKU':'භාණ්ඩ කේතය','CATEGORY':'වර්ගය','SELL PRICE':'විකුණුම් මිල','COST':'පිරිවැය','STOCK':'තොගය','EXPIRY':'කල් ඉකුත්වීම','Edit':'සංස්කරණය','Delete':'මකන්න','No products added yet':'තවම භාණ්ඩ එක් කර නැත','Cancel':'අවලංගු කරන්න','Save customer':'ගනුදෙනුකරු සුරකින්න','Customer name *':'ගනුදෙනුකරුගේ නම *','Phone number *':'දුරකථන අංකය *','Address (optional)':'ලිපිනය (විකල්ප)','Notes':'සටහන්','Save product':'භාණ්ඩය සුරකින්න','Product name *':'භාණ්ඩයේ නම *','Selling price (Rs.) *':'විකුණුම් මිල (රු.) *','Cost price (Rs.)':'පිරිවැය (රු.)','Stock quantity *':'තොග ප්‍රමාණය *','Expiry date (optional)':'කල් ඉකුත්වන දිනය (විකල්ප)','Record a sale':'විකුණුමක් සටහන් කරන්න','Customer':'ගනුදෙනුකරු','Product':'භාණ්ඩය','Quantity':'ප්‍රමාණය','Payment type':'ගෙවීම් වර්ගය','Cash':'මුදල්','Credit':'ණය','Partial':'අර්ධ ගෙවීම','Amount paid (Rs.)':'ගෙවූ මුදල (රු.)','Credit due date':'ණය ගෙවිය යුතු දිනය','Save sale':'විකුණුම සුරකින්න','Details':'විස්තර','Online · local-first':'අන්තර්ජාලය ඇත · දේශීය ගබඩා','Offline · local data':'අන්තර්ජාලය නැත · දේශීය දත්ත','Internet available':'අන්තර්ජාල සම්බන්ධතාව ඇත','Offline mode':'අන්තර්ජාල රහිත මාදිලිය','Local mode':'දේශීය මාදිලිය','Data is stored on this device. Please make backups regularly.':'දත්ත මෙම උපාංගයේ සුරකියි. නිතර උපස්ථ පිටපත් ලබාගන්න.','Simple mode enabled':'සරල මාදිලිය සක්‍රියයි','Advanced mode enabled':'උසස් මාදිලිය සක්‍රියයි','Refresh application':'යෙදුම නැවත පූරණය කරන්න','Page could not load':'පිටුව පූරණය කළ නොහැක','No records yet':'තවම වාර්තා නැත','Add product':'භාණ්ඩයක් එක් කරන්න','Save payment':'ගෙවීම සුරකින්න','Close':'වසන්න','Open SMS':'SMS විවෘත කරන්න','Open WhatsApp':'WhatsApp විවෘත කරන්න','Reports':'වාර්තා','Backup':'උපස්ථ පිටපත'
};
/* Longest phrases are applied first, so a short word never breaks a longer phrase. */
const _sortedCache=new Map();
function sortedEntries(obj){let c=_sortedCache.get(obj);if(!c||c.n!==Object.keys(obj).length){c={n:Object.keys(obj).length,list:Object.entries(obj).sort((a,b)=>b[0].length-a[0].length)};_sortedCache.set(obj,c)}return c.list}
function translateSinhala(root=document){const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){let v=n.nodeValue;for(const [a,b] of sortedEntries(SI))v=v.split(a).join(b);n.nodeValue=v;}root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(el=>['placeholder','title','aria-label'].forEach(k=>{if(el.hasAttribute(k)){let v=el.getAttribute(k);for(const [a,b] of sortedEntries(SI))v=v.split(a).join(b);el.setAttribute(k,v)}}));}
function translateCurrent(root=document){if(appLanguage==='ta')translateTamil(root);else if(appLanguage==='si')translateSinhala(root)}

function translateTamil(root=document){const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){let v=n.nodeValue;for(const [a,b] of sortedEntries(TA))v=v.split(a).join(b);n.nodeValue=v;}root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(el=>['placeholder','title','aria-label'].forEach(k=>{if(el.hasAttribute(k)){let v=el.getAttribute(k);for(const [a,b] of sortedEntries(TA))v=v.split(a).join(b);el.setAttribute(k,v)}}));}

const DB_NAME='SmartRetailGuardianDB', DB_VERSION=2;
const STORES=['products','customers','sales','payments','notifications','safety','expenses'];
let db; let currentPage='dashboard'; let appMode=localStorage.getItem('srg-mode')||'simple'; let appLanguage=localStorage.getItem('srg-language')||'en'; let safetyDemo={temperature:29,smoke:false};
const $=s=>document.querySelector(s); const money=n=>'Rs. '+Number(n||0).toLocaleString('en-LK',{maximumFractionDigits:2});
const today=()=>new Date().toISOString().slice(0,10); const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const d=req.result;STORES.forEach(s=>{if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:'id'})})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function all(store){return new Promise((resolve,reject)=>{const r=db.transaction(store).objectStore(store).getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error)})}
function put(store,obj){return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).put(obj);tx.oncomplete=()=>resolve(obj);tx.onerror=()=>reject(tx.error)})}
function del(store,id){return new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
async function seed(){if(localStorage.getItem('srg-data-cleared')==='1')return;const ps=await all('products');if(!ps.length){for(const p of [{name:'Milk Packet',sku:'MIL-001',price:200,cost:160,stock:35,expiry:'2026-11-12',category:'Dairy'},{name:'Sugar 1kg',sku:'SUG-001',price:250,cost:210,stock:18,expiry:'2027-06-01',category:'Grocery'},{name:'Cream Biscuit',sku:'BIS-001',price:100,cost:70,stock:8,expiry:'2026-11-09',category:'Snacks'},{name:'Rice 5kg',sku:'RIC-005',price:1450,cost:1250,stock:24,expiry:'2027-04-15',category:'Grocery'}])await put('products',{id:uid(),...p})}const cs=await all('customers');if(!cs.length){await put('customers',{id:uid(),name:'Kumar',phone:'0771234567',address:'',notes:'Regular customer'});await put('customers',{id:uid(),name:'Nimal',phone:'0712345678',address:'',notes:''})}}
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;translateCurrent(el);$('#toastWrap').append(el);setTimeout(()=>el.remove(),3500)}
function applyMode(){document.body.dataset.mode=appMode;const sel=$('#modeSelect');if(sel)sel.value=appMode;document.querySelectorAll('[data-advanced-only]').forEach(el=>el.hidden=appMode!=='advanced');if(appMode==='simple'&&['insights','safety'].includes(currentPage))currentPage='dashboard';document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===currentPage));}
function setMode(mode){appMode=mode;localStorage.setItem('srg-mode',mode);applyMode();setPage(currentPage);toast(mode==='simple'?'எளிய முறை இயக்கப்பட்டது':'மேம்பட்ட முறை இயக்கப்பட்டது');}
function setPage(page){if(appMode==='simple'&&['insights','safety'].includes(page))return;currentPage=page;document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));$('#pageTitle').textContent=({dashboard:'Dashboard',sales:'Sales & Billing',scanner:'Barcode Scanner',customers:'Customers & Credit',expenses:'Shop Expenses',inventory:'Products & Inventory',expiry:'Expiry Tracking',insights:'AI Business Insights',safety:'Shop Safety',notifications:'Notifications',reports:'Reports & Backup'})[page]; translateCurrent($('#pageTitle'));$('#sidebar').classList.remove('open');$('#sidebarScrim')?.classList.remove('show');$('#menuBtn')?.setAttribute('aria-expanded','false');render()}
function shellIntro(title,sub,button=''){return `<div class="page-intro"><div><h2>${title}</h2><div class="muted">${sub}</div></div>${button}</div>`}
function iconSvg(name){const paths={store:'<path d="M3 10h18l-2-6H5l-2 6Z"/><path d="M5 10v10h14V10M9 20v-6h6v6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="19" cy="20" r="1.5"/><path d="M2 3h2l2.5 12h12.8L22 7H5"/>',credit:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',people:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',box:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chart:'<path d="M4 19V5M10 19V9M16 19V3M22 19H2"/>',users:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 15a5 5 0 0 1 5 5"/>',file:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h.01"/>',scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M11 8v8M15 8v8M18 8v8"/>',wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="14.5" r="1"/>'};return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.box}</svg>`}
function stat(label,value,foot,icon){return `<div class="stat-card"><div class="stat-top"><span class="stat-icon">${iconSvg(icon)}</span><span class="stat-label">${label}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></div>`}
function table(headers,rows,empty='No records yet'){return `<div class="table-card"><div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows||`<tr><td colspan="${headers.length}" class="empty">${empty}</td></tr>`}</tbody></table></div></div>`}
async function render(){
  const c=$('#pageContent');
  applyMode();
  try {
    if(currentPage==='dashboard') c.innerHTML=await dashboard();
    else if(currentPage==='sales') c.innerHTML=await salesPage();
    else if(currentPage==='customers') c.innerHTML=await customersPage();
    else if(currentPage==='inventory') c.innerHTML=await inventoryPage();
    else if(currentPage==='expiry') c.innerHTML=await expiryPage();
    else if(currentPage==='insights') c.innerHTML=await insightsPage();
    else if(currentPage==='safety') c.innerHTML=await safetyPage();
    else if(currentPage==='notifications') c.innerHTML=await notificationsPage();
    else if(currentPage==='scanner') c.innerHTML=await scannerPage();
    else if(currentPage==='expenses') c.innerHTML=await expensesPage();
    else if(currentPage==='reports') c.innerHTML=await reportsPage();
    translateCurrent(c);
    bindPageActions();
    bindExtraActions();
    updateConnection();
  } catch(error) {
    console.error('Page render failed:', error);
    c.innerHTML=`<div class="panel error-panel"><h2>Page could not load</h2><p>Local database connection failed. Please refresh the page. If the problem continues, run this app using VS Code Live Server or http://localhost.</p><button class="btn" onclick="location.reload()">Refresh application</button></div>`;
  }
}
async function dashboard(){const [sales,products,customers,notes,expenses]=await Promise.all([all('sales'),all('products'),all('customers'),all('notifications'),all('expenses')]);const todaySales=sales.filter(s=>s.date===today());const total=todaySales.reduce((a,s)=>a+s.total,0);const credit=sales.reduce((a,s)=>a+s.balance,0);const low=products.filter(p=>p.stock<=10).length;const exp=products.filter(p=>p.expiry&&daysUntil(p.expiry)<=14&&daysUntil(p.expiry)>=0).length;const recent=[...sales].sort((a,b)=>b.createdAt-a.createdAt).slice(0,5);const max=Math.max(1,...Array.from({length:7},(_,i)=>sales.filter(s=>s.date===dateOffset(i-6)).reduce((a,s)=>a+s.total,0)));const bars=Array.from({length:7},(_,i)=>{const d=dateOffset(i-6),v=sales.filter(s=>s.date===d).reduce((a,s)=>a+s.total,0);return `<div class="bar-col"><div class="bar ${i===6?'current':''}" style="height:${Math.max(4,v/max*100)}%" title="${money(v)}"></div><span>${new Date(d+'T00:00:00').toLocaleDateString('en',{weekday:'short'})}</span></div>`}).join('');const alerts=[];if(low)alerts.push(['!','Low stock alert',`${low} product(s) need restocking`]);if(exp)alerts.push(['◷','Expiry approaching',`${exp} product(s) expire within 14 days`]);if(credit>0)alerts.push(['₹','Pending customer credit',`${money(credit)} remains unpaid`]);if(!alerts.length)alerts.push(['✓','All clear','No urgent business alerts']);return `<div class="welcome-row"><div class="welcome-copy"><span class="welcome-store-icon">${iconSvg('store')}</span><div><h2>Good day, Shop Owner</h2><div class="muted">Here is what is happening in your shop today.</div></div></div><div class="toolbar"><button class="btn secondary" data-x="voice-new" data-kind="sale">${MIC_SVG} Voice sale</button><button class="btn" data-action="new-sale">＋ New Sale</button></div></div><div class="stats-grid">${stat("Today's Sales",money(total),`${todaySales.length} transactions today`,'cart')}${stat('Outstanding Credit',money(credit),`${customers.length} registered customers`,'credit')}${stat('Products in Stock',products.reduce((a,p)=>a+p.stock,0),`${products.length} product types`,'people')}${stat('Expiry Alerts',exp,`${low} low-stock products`,'clock')}</div>${dashExpenseStats(sales,expenses)}<div class="dashboard-grid"><div class="panel"><div class="panel-head"><h3>Sales Overview</h3><small>Last 7 days · ${money(sales.reduce((a,s)=>a+s.total,0))} all-time</small></div><div class="bar-chart">${bars}</div></div><div class="panel"><div class="panel-head"><h3>Attention Needed</h3><small>Live from local records</small></div><div class="alert-list">${alerts.map(a=>`<div class="alert-row"><div class="alert-symbol">${a[0]}</div><div><b>${a[1]}</b><small>${a[2]}</small></div></div>`).join('')}</div></div></div><div class="table-card"><div class="table-head"><h3>Recent Sales</h3><button class="btn ghost small" data-goto="sales">View all</button></div><div class="table-wrap"><table><thead><tr><th>DATE</th><th>INVOICE</th><th>CUSTOMER</th><th>TOTAL</th><th>PAYMENT</th><th>STATUS</th></tr></thead><tbody>${recent.length?recent.map(s=>`<tr><td>${s.date}</td><td><strong>${s.invoice}</strong></td><td>${esc(s.customerName||'Walk-in')}</td><td>${money(s.total)}</td><td>${s.paymentType}</td><td><span class="status ${s.balance>0?'amber':'green'}">${s.balance>0?'Credit pending':'Paid'}</span></td></tr>`).join(''):'<tr><td colspan="6" class="empty">No sales recorded. Add your first sale.</td></tr>'}</tbody></table></div></div>`}
function dateOffset(n){const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}function daysUntil(d){return Math.ceil((new Date(d+'T00:00:00')-new Date(today()+'T00:00:00'))/86400000)}function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function salesPage(){const sales=(await all('sales')).sort((a,b)=>b.createdAt-a.createdAt);return `${shellIntro('Sales & Billing','Record cash and credit sales. Sales are saved on this device even without internet.','<div class="toolbar"><button class="btn secondary" data-x="voice-new" data-kind="sale">'+MIC_SVG+' Voice sale</button><button class="btn" data-action="new-sale">＋ Record Sale</button></div>')}${table(['DATE','INVOICE','CUSTOMER','ITEMS','TOTAL','PAID','BALANCE','ACTION'],sales.map(s=>`<tr><td>${s.date}</td><td><strong>${s.invoice}</strong></td><td>${esc(s.customerName||'Walk-in')}</td><td>${s.items.length}</td><td>${money(s.total)}</td><td>${money(s.paid)}</td><td><strong>${money(s.balance)}</strong></td><td><button class="btn ghost small" data-view-sale="${s.id}">View / Print Bill</button> <button class="btn danger small" data-delete-sale="${s.id}">Delete</button></td></tr>`).join(''),'No sales recorded yet')}`}
async function customersPage(){const [cs,sales]=await Promise.all([all('customers'),all('sales')]);const rows=cs.map(c=>{const ownSales=sales.filter(s=>s.customerId===c.id),bal=ownSales.reduce((a,s)=>a+s.balance,0),spent=ownSales.reduce((a,s)=>a+s.total,0);return `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.phone)}</td><td>${money(spent)}</td><td><strong>${money(bal)}</strong></td><td><button class="btn secondary small" data-edit-customer="${c.id}">Edit</button> <button class="btn secondary small" data-remind="${c.id}">Remind</button> <button class="btn ghost small" data-payment="${c.id}">Add payment</button> <button class="btn ghost small" data-customer-history="${c.id}">History</button> <button class="btn danger small" data-delete-customer="${c.id}">Delete</button></td></tr>`}).join('');return `${shellIntro('Customers & Credit','Manage customer details, outstanding balances and payment reminders.','<div class="toolbar"><button class="btn secondary" data-x="voice-new" data-kind="customer">'+MIC_SVG+' By voice</button><button class="btn" data-action="add-customer">＋ Add Customer</button></div>')}<div class="notice">You can edit customer names and phone numbers at any time. Existing sales and credit history remain linked to the same customer.</div>${table(['CUSTOMER','PHONE','TOTAL PURCHASES','OUTSTANDING CREDIT','ACTIONS'],rows,'No customers added yet')}`}

async function inventoryPage(){const ps=await all('products');return `${shellIntro('Products & Inventory','Manage products, selling prices, stock levels and batch expiry dates.','<div class="toolbar"><button class="btn secondary" data-x="scan-camera">'+iconSvg('scan')+' Scan barcode</button><button class="btn secondary" data-x="voice-new" data-kind="product">'+MIC_SVG+' By voice</button><button class="btn" data-action="add-product">＋ Add Product</button></div>')}${table(['PRODUCT','SKU','CATEGORY','SELL PRICE','COST','STOCK','EXPIRY','ACTIONS'],ps.map(p=>`<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.sku||'-')}</td><td>${esc(p.category||'-')}</td><td>${money(p.price)}</td><td>${money(p.cost)}</td><td><span class="status ${p.stock<=10?'amber':'green'}">${p.stock}</span></td><td>${p.expiry||'-'}</td><td><button class="btn ghost small" data-edit-product="${p.id}">Edit</button> <button class="btn danger small" data-delete-product="${p.id}">Delete</button></td></tr>`).join(''),'No products added yet')}`}
async function expiryPage(){const ps=(await all('products')).filter(p=>p.expiry).sort((a,b)=>a.expiry.localeCompare(b.expiry));return `${shellIntro('Expiry Tracking','Monitor upcoming and expired stock. Add batch-level expiry dates for accurate tracking.')}<div class="stats-grid">${stat('Expired',ps.filter(p=>daysUntil(p.expiry)<0).length,'Already past expiry','!')}${stat('Within 7 days',ps.filter(p=>daysUntil(p.expiry)>=0&&daysUntil(p.expiry)<=7).length,'Urgent attention','◷')}${stat('Within 30 days',ps.filter(p=>daysUntil(p.expiry)>=0&&daysUntil(p.expiry)<=30).length,'Plan stock rotation','▤')}${stat('Tracked products',ps.length,'Products with expiry dates','✓')}</div>${table(['PRODUCT','EXPIRY DATE','DAYS LEFT','STOCK','STATUS'],ps.map(p=>{const d=daysUntil(p.expiry);return `<tr><td><strong>${esc(p.name)}</strong></td><td>${p.expiry}</td><td>${d}</td><td>${p.stock}</td><td><span class="status ${d<0?'red':d<=7?'amber':'green'}">${d<0?'Expired':d<=7?'Urgent':d<=30?'Upcoming':'Good'}</span></td></tr>`}).join(''),'No expiry dates recorded')}`}
async function insightsPage(){const [sales,products]=await Promise.all([all('sales'),all('products')]);const total=sales.reduce((a,s)=>a+s.total,0),profit=sales.reduce((a,s)=>a+s.items.reduce((x,it)=>x+(it.price-it.cost)*it.qty,0),0);const byProduct={};sales.forEach(s=>s.items.forEach(i=>byProduct[i.name]=(byProduct[i.name]||0)+i.qty));const top=Object.entries(byProduct).sort((a,b)=>b[1]-a[1]).slice(0,5);const low=products.filter(p=>p.stock<=10);return `${shellIntro('AI Business Insights','Data-driven suggestions from the sales and stock records stored in this app.')}<div class="notice">Prototype insight engine: these are rule-based summaries, not a trained machine-learning model. Reliable forecasting needs more historical sales data.</div><div class="stats-grid">${stat('Recorded Revenue',money(total),'All recorded sales','↗')}${stat('Estimated Gross Profit',money(profit),'Based on entered product costs','₹')}${stat('Top-selling products',top.length,'Products with sales history','★')}${stat('Restock suggestions',low.length,'Products at 10 units or below','▤')}</div><div class="two-col"><div class="panel"><div class="panel-head"><h3>Top-selling products</h3></div>${top.length?top.map(([n,q])=>`<div class="inline-stat"><span>${esc(n)}</span><strong>${q} units</strong></div>`).join(''):'<p class="muted">Record sales to generate product insights.</p>'}</div><div class="panel"><div class="panel-head"><h3>Suggested actions</h3></div>${low.length?low.map(p=>`<div class="inline-stat"><span>Consider restocking ${esc(p.name)}</span><strong>${p.stock} left</strong></div>`).join(''):'<p class="muted">No low-stock products right now.</p>'}<p class="muted-note">Use these suggestions as decision support. Verify supplier availability and actual demand before purchasing.</p></div></div>`}
async function safetyPage(){const logs=await all('safety');return `${shellIntro('Shop Safety Monitoring','Connect compatible temperature and smoke sensors through an ESP32 gateway.','<button class="btn secondary" data-action="safety-test">Run demo alert</button>')}<div class="notice danger-notice">Hardware status: Demo mode. The readings below are simulated. This screen does not detect real fires and must not replace certified smoke alarms or fire-safety equipment.</div><div class="two-col"><div class="sensor-box"><small>SHOP TEMPERATURE · DEMO</small><div class="sensor-value">${safetyDemo.temperature}°C</div><span class="status ${safetyDemo.temperature>40?'red':'green'}">${safetyDemo.temperature>40?'High temperature':'Normal demo reading'}</span></div><div class="sensor-box"><small>SMOKE SENSOR · DEMO</small><div class="sensor-value">${safetyDemo.smoke?'ALERT':'Clear'}</div><span class="status ${safetyDemo.smoke?'red':'green'}">${safetyDemo.smoke?'Smoke alert simulated':'No smoke alert simulated'}</span></div></div><div class="panel" style="margin-top:15px"><div class="panel-head"><h3>Safety event log</h3><small>Locally stored</small></div>${logs.length?logs.slice().reverse().map(l=>`<div class="inline-stat"><span>${esc(l.message)}</span><strong>${new Date(l.time).toLocaleString()} <button class="btn danger small" data-delete-safety="${l.id}">Delete</button></strong></div>`).join(''):'<p class="muted">No safety events recorded.</p>'}</div>`}
async function notificationsPage(){const ns=(await all('notifications')).sort((a,b)=>b.time-a.time);return `${shellIntro('Notifications','Owner reminders, credit due events and local alerts.')}<div class="notice">Local notifications can appear on this device when permission is granted and the app is open or scheduled by the browser. Customer SMS, WhatsApp and push delivery need separate provider setup.</div>${table(['TIME','TYPE','MESSAGE','STATUS','ACTION'],ns.map(n=>`<tr><td>${new Date(n.time).toLocaleString()}</td><td>${esc(n.type)}</td><td>${esc(n.message)}</td><td><span class="status ${n.status==='Sent'?'green':'amber'}">${n.status}</span></td><td><button class="btn danger small" data-delete-notification="${n.id}">Delete</button></td></tr>`).join(''),'No notifications yet')}`}
async function reportsPage(){const [sales,ps,cs]=await Promise.all([all('sales'),all('products'),all('customers')]);return `${shellIntro('Reports & Backup','Review records and export a backup of this browser’s local database.')}<div class="stats-grid">${stat('Sales records',sales.length,'Saved transactions','chart')}${stat('Customers',cs.length,'Customer directory','users')}${stat('Products',ps.length,'Inventory records','box')}${stat('Outstanding credit',money(sales.reduce((a,s)=>a+s.balance,0)),'Unpaid sales balances','credit')}</div><div class="panel"><div class="panel-head"><h3>Data backup</h3></div><p class="muted">Export all locally stored data as a JSON backup. Keep a copy somewhere safe. Import can restore this backup in this browser.</p><div class="toolbar"><button class="btn" data-action="export">↓ Export backup</button><label class="btn secondary" for="importFile">↑ Import backup</label><input id="importFile" type="file" accept="application/json" hidden></div><p class="muted-note" style="margin-top:15px">This prototype stores records in this browser profile. Clearing browser data or using another device will not automatically transfer records. Cloud sync is not yet configured.</p></div><div class="panel danger-notice" style="margin-top:16px"><div class="panel-head"><h3>Delete all saved records</h3></div><p>This permanently deletes sales, customers, products, payments, notifications and safety logs from this browser. Your owner profile and language/mode settings will remain. Export a backup first if you may need these records.</p><button class="btn danger" data-action="clear-all-data">Delete all records</button></div>`}
function openModal(title,html,onSubmit){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;translateCurrent($('#modal'));$('#modalBackdrop').classList.add('show');$('#modalBody form')?.addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());await onSubmit(data);closeModal()})}
function closeModal(){$('#modalBackdrop').classList.remove('show')}
async function addCustomer(customer=null){const editing=!!customer;openModal(editing?'Edit customer':'Add customer',`<form><div class="form-grid"><div class="field"><label>Customer name *</label><input name="name" required maxlength="100" value="${esc(customer?.name||'')}"></div><div class="field"><label>Phone number *</label><input name="phone" required maxlength="20" placeholder="07XXXXXXXX" value="${esc(customer?.phone||'')}"></div><div class="field full"><label>Address (optional)</label><input name="address" value="${esc(customer?.address||'')}"></div><div class="field full"><label>Notes</label><textarea name="notes">${esc(customer?.notes||'')}</textarea></div></div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">${editing?'Save changes':'Save customer'}</button></div></form>`,async d=>{const updated={...customer,...d,id:customer?.id||uid()};await put('customers',updated);toast(editing?'Customer details updated':'Customer saved');await render()});$('#cancelModal').onclick=closeModal;setVoiceForm({label:'Customer details',hint:HINTS.customer,schema:SCHEMAS.customer})}

async function addProduct(existing,prefill){const p=existing||prefill||{};openModal(existing?'Edit product':'Add product',`<form><div class="form-grid"><div class="field"><label>Product name *</label><input name="name" required value="${esc(p.name||'')}"></div><div class="field"><label>SKU / Barcode</label><div class="input-group"><input name="sku" id="productSku" autocomplete="off" value="${esc(p.sku||'')}"><button type="button" class="btn secondary small" id="scanSkuBtn">${iconSvg('scan')} Camera</button></div></div><div class="field"><label>Selling price (Rs.) *</label><input name="price" type="number" min="0" step="0.01" required value="${p.price??''}"></div><div class="field"><label>Cost price (Rs.)</label><input name="cost" type="number" min="0" step="0.01" value="${p.cost??''}"></div><div class="field"><label>Stock quantity *</label><input name="stock" type="number" min="0" required value="${p.stock??0}"></div><div class="field"><label>Category</label><input name="category" value="${esc(p.category||'')}"></div><div class="field full"><label>Expiry date (optional)</label><input name="expiry" type="date" value="${p.expiry||''}"></div></div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">Save product</button></div></form>`,async d=>{d.sku=(d.sku||'').trim();if(d.sku){const dup=(await all('products')).find(x=>x.id!==p.id&&sameCode(x.sku,d.sku));if(dup){toast('This barcode is already used by: '+dup.name);throw new Error('Duplicate barcode')}}const obj={...p,...d,id:p.id||uid(),price:+d.price,cost:+d.cost||0,stock:+d.stock};await put('products',obj);toast('Product saved');await render()});$('#scanSkuBtn').onclick=()=>openScanner({title:'Scan product barcode',onCode:code=>{$('#productSku').value=code;return true}});$('#cancelModal').onclick=closeModal;setVoiceForm({label:'Product details',hint:HINTS.product,schema:SCHEMAS.product})}
function billLabels(lang){
  const labels={
    en:{subtitle:'SALES INVOICE',invoice:'Invoice',date:'Date',customer:'Customer',walkin:'Walk-in Customer',product:'Product',qty:'Qty',price:'Price',amount:'Amount',subtotal:'Subtotal',total:'Total',paid:'Paid',received:'Cash received',change:'Balance returned',balance:'Balance',thanks:'Thank you!',visit:'Please visit again'},
    ta:{subtitle:'விற்பனை ரசீது',invoice:'ரசீது எண்',date:'தேதி',customer:'வாடிக்கையாளர்',walkin:'நேரடி வாடிக்கையாளர்',product:'பொருள்',qty:'அளவு',price:'விலை',amount:'தொகை',subtotal:'உபமொத்தம்',total:'மொத்தம்',paid:'செலுத்தியது',received:'பெற்ற பணம்',change:'மீதிப் பணம் (திருப்பிக் கொடுத்தது)',balance:'மீதித் தொகை',thanks:'நன்றி!',visit:'மீண்டும் வருக'},
    si:{subtitle:'විකුණුම් බිල්පත',invoice:'බිල්පත් අංකය',date:'දිනය',customer:'ගනුදෙනුකරු',walkin:'පැමිණි පාරිභෝගිකයා',product:'භාණ්ඩය',qty:'ප්‍රමාණය',price:'මිල',amount:'මුදල',subtotal:'උප එකතුව',total:'එකතුව',paid:'ගෙවූ මුදල',received:'ලැබුණු මුදල',change:'ඉතිරිය (ආපසු දුන්)',balance:'ඉතිරි මුදල',thanks:'ස්තුතියි!',visit:'නැවත පැමිණෙන්න'}
  };
  return labels[lang]||labels.en;
}
function billMarkup(s,lang=appLanguage){
  const L=billLabels(lang);
  const rows=(s.items||[]).map((it,i)=>`<tr><td>${i+1}. ${esc(it.name)}</td><td>${it.qty}</td><td>${money(it.price)}</td><td>${money(it.price*it.qty)}</td></tr>`).join('');
  const customerName=(s.customerName&&s.customerName!=='Walk-in')?s.customerName:L.walkin;
  return `<div class="receipt" id="receipt" lang="${lang}"><div class="receipt-brand">${esc(s.shopName||'SMART RETAIL GUARDIAN')}</div><div class="receipt-subtitle">${L.subtitle}</div><div class="receipt-meta"><span><b>${L.invoice}:</b> ${esc(s.invoice||'—')}</span><span><b>${L.date}:</b> ${esc(s.date||'')}</span></div><div class="receipt-customer"><b>${L.customer}:</b> ${esc(customerName)}</div><table class="receipt-table"><thead><tr><th>${L.product}</th><th>${L.qty}</th><th>${L.price}</th><th>${L.amount}</th></tr></thead><tbody>${rows}</tbody></table><div class="receipt-totals"><div><span>${L.subtotal}</span><b>${money(s.total)}</b></div><div><span>${L.total}</span><b>${money(s.total)}</b></div>${s.change>0?`<div><span>${L.received}</span><b>${money(s.received)}</b></div><div class="receipt-balance"><span>${L.change}</span><b>${money(s.change)}</b></div>`:`<div><span>${L.paid}</span><b>${money(s.paid)}</b></div><div class="receipt-balance"><span>${L.balance}</span><b>${money(s.balance)}</b></div>`}</div><div class="receipt-thanks">${L.thanks}<small>${L.visit}</small></div></div>`;
}
function printBill(s){
  const lang=appLanguage;
  const w=window.open('','_blank','width=760,height=850');
  if(!w){toast('Please allow pop-ups to print the bill');return}
  const docTitle=(s.invoice||'Bill')+' - '+(lang==='ta'?'ரசீது':lang==='si'?'බිල්පත':'Bill');
  w.document.open();
  w.document.write(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(docTitle)}</title><style>*{box-sizing:border-box}body{font-family:"Noto Sans Tamil","Noto Sans Sinhala","Nirmala UI","Iskoola Pota",Arial,sans-serif;color:#172b49;margin:0;padding:28px}.receipt{max-width:680px;margin:auto;border:1px solid #dce5f2;border-radius:14px;padding:28px}.receipt-brand{text-align:center;font-size:23px;font-weight:800;color:#3478df}.receipt-subtitle{text-align:center;color:#64748b;margin:7px 0 22px}.receipt-meta{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #dce5f2;padding-bottom:12px}.receipt-customer{padding:15px 0}.receipt-table{width:100%;border-collapse:collapse}.receipt-table th,.receipt-table td{text-align:left;padding:10px 7px;border-bottom:1px solid #e5ebf4}.receipt-table th{background:#eff5ff}.receipt-table th:not(:first-child),.receipt-table td:not(:first-child){text-align:right}.receipt-totals{width:min(100%,340px);margin:18px 0 0 auto}.receipt-totals div{display:flex;justify-content:space-between;gap:14px;padding:7px 0}.receipt-balance{border-top:1px solid #cbd8e9;font-size:16px;color:#245fae}.receipt-thanks{text-align:center;border-top:1px dashed #cbd8e9;margin-top:24px;padding-top:18px;font-weight:bold}.receipt-thanks small{display:block;margin-top:6px;font-weight:normal;color:#64748b}@media print{body{padding:0}.receipt{border:0;border-radius:0;max-width:none;padding:10mm}}@page{size:auto;margin:10mm}</style></head><body>${billMarkup(s,lang)}<script>window.onload=()=>{setTimeout(()=>window.print(),250)}<\/script></body></html>`);
  w.document.close();
}
function showBill(s){openModal(`Bill / ரசீது · ${s.invoice}`,`${billMarkup(s)}<div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Close</button><button type="button" class="btn" id="printBillBtn">🖨 Print Bill</button></div>`,async()=>{});$('#cancelModal').onclick=closeModal;$('#printBillBtn').onclick=()=>printBill(s)}
async function newSale(preId){const [products,customers]=await Promise.all([all('products'),all('customers')]);if(!products.length){toast('Add products before recording a sale');return}let lines=[];const productOptions=products.map(p=>`<option value="${p.id}">${esc(p.name)} · ${money(p.price)} · stock ${p.stock}</option>`).join('');const customerOptions='<option value="">Walk-in customer / Cash</option>'+customers.map(c=>`<option value="${c.id}">${esc(c.name)} (${esc(c.phone)})</option>`).join('')+'<option value="__new__">＋ New customer – enter details</option>';openModal('Record a sale',`<form id="saleForm"><div class="field"><label>Customer</label><select name="customerId" id="saleCustomer">${customerOptions}</select></div><div id="newSaleCustomerFields" class="form-grid" hidden><div class="field"><label>New customer name *</label><input name="newCustomerName" id="newCustomerName" maxlength="100" placeholder="Customer name"></div><div class="field"><label>Phone number *</label><input name="newCustomerPhone" id="newCustomerPhone" maxlength="20" placeholder="07XXXXXXXX"></div></div><div class="field"><label>Scan barcode</label><div class="input-group"><input id="saleBarcode" autocomplete="off" placeholder="Scan or type barcode, press Enter"><button type="button" class="btn secondary small" id="saleScanBtn">${iconSvg('scan')} Camera</button></div></div><div class="form-grid"><div class="field"><label>Product</label><select id="saleProduct">${productOptions}</select></div><div class="field"><label>Quantity</label><input id="saleQty" type="number" min="1" value="1"></div></div><button type="button" class="btn secondary small" id="addSaleLine">＋ Add product</button><div id="saleLines" style="margin:13px 0"></div><div id="saleSummary" class="sale-summary" aria-live="polite"></div><div class="form-grid"><div class="field"><label>Payment type</label><select name="paymentType" id="paymentType"><option>Cash</option><option>Credit</option><option>Partial</option></select></div><div class="field"><label id="paidLabel">Amount received from customer (Rs.)</label><input name="paid" id="salePaid" type="number" min="0" step="0.01" placeholder="Leave empty if exact amount"></div><div class="field full" id="dueDateField" hidden><label>Credit due date</label><input name="dueDate" id="saleDueDate" type="date" min="${today()}"></div></div><div class="notice">For a new customer, enter their name and phone number here. Their details will be saved to Customers automatically when the sale is saved.</div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">Save sale</button></div></form>`,async d=>{if(!lines.length){toast('Add at least one product');throw new Error('Add at least one product')}let customer=customers.find(c=>c.id===d.customerId);if(d.customerId==='__new__'){const name=(d.newCustomerName||'').trim(),phone=(d.newCustomerPhone||'').trim();if(!name||!phone){toast('Enter the new customer name and phone number');throw new Error('New customer details required')}customer={id:uid(),name,phone,address:'',notes:''};await put('customers',customer)}if(d.paymentType!=='Cash'&&!customer){toast('Select an existing customer or enter a new customer for credit sales');throw new Error('Customer required')}const total=lines.reduce((a,l)=>a+l.price*l.qty,0),given=Math.max(0,+d.paid||0);let received,paid;if(d.paymentType==='Cash'){received=given>0?given:total;if(received<total){toast('Cash received is less than the bill total. Choose Partial or Credit for the remaining amount.');throw new Error('Cash received is less than total')}paid=total}else{received=given;paid=Math.min(total,given)}const change=Math.max(0,Math.round((received-total)*100)/100);if(d.paymentType!=='Cash'&&change>0)received=given;const sale={id:uid(),invoice:'INV-'+Date.now().toString().slice(-7),date:today(),createdAt:Date.now(),customerId:customer?.id||'',customerName:customer?.name||'Walk-in',customerPhone:customer?.phone||'',items:lines,total,paid,received,change,balance:total-paid,paymentType:d.paymentType,dueDate:d.dueDate||''};for(const l of lines){const p=products.find(x=>x.id===l.productId);p.stock=Math.max(0,p.stock-l.qty);await put('products',p)}await put('sales',sale);if(sale.balance>0){await put('notifications',{id:uid(),time:Date.now(),type:'Credit reminder scheduled',message:`${sale.customerName}: ${money(sale.balance)} outstanding. Set a due date and contact customer with consent.`,status:'Pending'})}toast('Sale saved on this device');await render();setTimeout(()=>showBill(sale),60)});$('#cancelModal').onclick=closeModal;$('#saleCustomer').onchange=()=>{const isNew=$('#saleCustomer').value==='__new__';$('#newSaleCustomerFields').hidden=!isNew;$('#newCustomerName').required=isNew;$('#newCustomerPhone').required=isNew};function updateSummary(){const total=lines.reduce((a,l)=>a+l.price*l.qty,0),type=$('#paymentType').value,given=Math.max(0,+$('#salePaid').value||0),r2=n=>Math.round(n*100)/100;const row=(k,v,cls='')=>`<div class="inline-stat ${cls}"><span>${k}</span><strong>${v}</strong></div>`;let h='';if(!lines.length){$('#saleSummary').innerHTML='';return}$('#paidLabel').textContent=type==='Cash'?'Amount received from customer (Rs.)':'Amount paid now (Rs.)';$('#salePaid').placeholder=type==='Cash'?'Leave empty if exact amount':'0';if(type==='Cash'){const rec=given>0?given:total;h=row('Bill total',money(total))+row('Amount received',money(rec));h+=rec>=total?row('Balance to return',money(r2(rec-total)),'ok'):row('Still to pay',money(r2(total-rec)),'bad')}else{const paid=Math.min(total,given);h=row('Bill total',money(total))+row('Paid now',money(paid))+row('Balance due',money(r2(total-paid)),total-paid>0?'bad':'ok');if(given>total)h+=row('Balance to return',money(r2(given-total)),'ok')}$('#saleSummary').innerHTML=h;translateCurrent($('#saleSummary'))}
const redraw=()=>{updateSummary();$('#saleLines').innerHTML=lines.length?lines.map((l,i)=>`<div class="inline-stat"><span>${esc(l.name)} × ${l.qty}</span><strong>${money(l.price*l.qty)} <button type="button" class="btn danger small" data-remove-line="${i}">×</button></strong></div>`).join('')+`<div class="inline-stat"><strong>Total</strong><strong>${money(lines.reduce((a,l)=>a+l.price*l.qty,0))}</strong></div>`:'<p class="muted">No products added.</p>'};const addLine=(p,q)=>{if(!p||q<1||q>p.stock){toast('Check product quantity and available stock');return false}const found=lines.find(l=>l.productId===p.id);if(found){if(found.qty+q>p.stock){toast('Not enough stock');return false}found.qty+=q}else lines.push({productId:p.id,name:p.name,qty:q,price:p.price,cost:p.cost});redraw();return true};$('#addSaleLine').onclick=()=>addLine(products.find(x=>x.id===$('#saleProduct').value),+$('#saleQty').value);const scanAdd=code=>{const p=findProductByCode(products,code);if(!p){toast('No product with this barcode: '+code);return false}if(addLine(p,1)){toast('Added: '+p.name);return true}return false};$('#saleBarcode').addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();const v=e.target.value.trim();if(!v)return;if(scanAdd(v))e.target.value='';else e.target.select()});$('#saleScanBtn').onclick=()=>openScanner({title:'Scan products to add to bill',continuous:true,onCode:scanAdd});if(matchMedia('(hover:hover)').matches)$('#saleBarcode').focus();$('#saleLines').onclick=e=>{const b=e.target.closest('[data-remove-line]');if(b){lines.splice(+b.dataset.removeLine,1);redraw()}};$('#paymentType').onchange=()=>{const t=$('#paymentType').value;$('#dueDateField').hidden=t==='Cash';if(t!=='Partial')$('#salePaid').value='';updateSummary()};$('#salePaid').addEventListener('input',updateSummary);redraw();if(preId){const pp=products.find(x=>x.id===preId);if(pp)addLine(pp,1)}setVoiceForm({label:'Sale',hint:HINTS.sale,custom:(text,root)=>voiceFillSale(text,{root,products,customers,addLine,total:()=>lines.reduce((a,l)=>a+l.price*l.qty,0)})})}

async function recordCustomerPayment(customerId){const [cs,sales]=await Promise.all([all('customers'),all('sales')]);const c=cs.find(x=>x.id===customerId);const due=sales.filter(s=>s.customerId===customerId&&s.balance>0);const total=due.reduce((a,s)=>a+s.balance,0);if(!total){toast('This customer has no outstanding balance');return}openModal('Record customer payment',`<div class="notice">Payment is allocated to the oldest outstanding sale first.</div><div class="field"><label>Customer</label><input value="${esc(c.name)}" readonly></div><div class="field"><label>Total outstanding</label><input value="${money(total)}" readonly></div><form id="paymentForm"><div class="field"><label>Amount received (Rs.) *</label><input name="amount" type="number" min="0.01" max="${total}" step="0.01" required></div><div class="field"><label>Payment method</label><select name="method"><option>Cash</option><option>Bank transfer</option><option>Other</option></select></div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">Save payment</button></div></form>`,async d=>{let amount=Math.min(total,+d.amount);if(amount<=0)throw new Error('Enter a valid payment');const payment={id:uid(),customerId,time:Date.now(),amount,method:d.method};await put('payments',payment);for(const sale of due.sort((a,b)=>a.createdAt-b.createdAt)){if(amount<=0)break;const applied=Math.min(amount,sale.balance);sale.paid+=applied;sale.balance-=applied;amount-=applied;await put('sales',sale)}await put('notifications',{id:uid(),time:Date.now(),type:'Customer payment received',message:`${c.name} payment recorded: ${money(payment.amount)}`,status:'Local'});toast('Customer payment saved')});$('#cancelModal').onclick=closeModal;setVoiceForm({label:'Customer payment',hint:HINTS.payment,schema:SCHEMAS.payment})}
async function customerReminder(id){
  const [cs,sales]=await Promise.all([all('customers'),all('sales')]);
  const c=cs.find(x=>x.id===id);
  const balance=sales.filter(s=>s.customerId===id).reduce((a,s)=>a+s.balance,0);
  if(!c||balance<=0){toast('No outstanding balance for this customer');return}
  const amount=money(balance);
  const english=`Hello ${c.name}, this is a friendly reminder that your outstanding balance at our shop is ${amount}. Please contact the shop if you have already paid. Thank you.`;
  const tamil=`வணக்கம் ${c.name}, எங்கள் கடையில் நீங்கள் செலுத்த வேண்டிய நிலுவைக் கடன் தொகை ${amount} என்பதை அன்புடன் நினைவூட்டுகிறோம். ஏற்கனவே பணம் செலுத்தியிருந்தால், தயவுசெய்து கடையைத் தொடர்புகொள்ளவும். நன்றி!`;
  const msg=`${english}\n\nதமிழ்:\n${tamil}`;
  openModal('Prepare customer reminder',`<div class="reminder-intro"><strong> bilingual customer reminder</strong><span>English + தமிழ் · One message</span></div><div class="field"><label>Customer</label><input value="${esc(c.name)} · ${esc(c.phone)}" readonly></div><div class="field"><label>Outstanding amount</label><input value="${esc(amount)}" readonly></div><div class="reminder-preview"><div class="reminder-language"><span class="language-chip">EN</span><b>English message</b></div><p>${esc(english)}</p><div class="reminder-language"><span class="language-chip tamil-chip">த</span><b>தமிழ் செய்தி</b></div><p lang="ta">${esc(tamil)}</p></div><div class="field"><label>Combined message · editable</label><textarea id="reminderMessage" rows="7">${esc(msg)}</textarea></div><div class="notice">Review the message before sending. SMS/WhatsApp opens with both languages in one message. Send reminders only with customer consent.</div><div class="modal-actions"><button class="btn ghost" type="button" id="cancelModal">Close</button><button class="btn secondary" type="button" id="smsBtn">Open SMS</button><button class="btn" type="button" id="waBtn">Open WhatsApp</button></div>`,async()=>{});
  $('#cancelModal').onclick=closeModal;
  $('#smsBtn').onclick=()=>{location.href=`sms:${encodeURIComponent(c.phone)}?body=${encodeURIComponent($('#reminderMessage').value)}`};
  $('#waBtn').onclick=()=>{const phone=c.phone.replace(/\D/g,'').replace(/^0/,'94');window.open(`https://wa.me/${phone}?text=${encodeURIComponent($('#reminderMessage').value)}`,'_blank');};
}
function getOwnerProfile(){
  try{return JSON.parse(localStorage.getItem('srg-owner-profile')||'{}')}catch{return {}}
}
function openOwnerProfile(){
  const p=getOwnerProfile();
  openModal('My Profile / கடை உரிமையாளர் விவரம்',`<div class="profile-heading"><div class="profile-large-avatar">${iconSvg('people')}</div><div><b>Owner Profile</b><small class="muted">Your shop and contact details on this device</small></div></div><form id="ownerProfileForm"><div class="form-grid"><div class="field full"><label for="ownerName">Owner name / உரிமையாளர் பெயர்</label><input id="ownerName" name="ownerName" value="${esc(p.ownerName||'')}" placeholder="Enter your name"></div><div class="field"><label for="shopName">Shop name / கடை பெயர்</label><input id="shopName" name="shopName" value="${esc(p.shopName||'')}" placeholder="Enter shop name"></div><div class="field"><label for="ownerPhone">Phone number / தொலைபேசி</label><input id="ownerPhone" name="ownerPhone" type="tel" value="${esc(p.ownerPhone||'')}" placeholder="07XXXXXXXX"></div><div class="field full"><label for="ownerEmail">Email / மின்னஞ்சல்</label><input id="ownerEmail" name="ownerEmail" type="email" value="${esc(p.ownerEmail||'')}" placeholder="name@example.com"></div><div class="field full"><label for="shopAddress">Shop address / கடை முகவரி</label><textarea id="shopAddress" name="shopAddress" placeholder="Enter shop address">${esc(p.shopAddress||'')}</textarea></div></div><div class="notice">These details are saved in this browser on this device. They are not sent to a server.</div><div class="modal-actions"><button class="btn ghost" type="button" id="profileClose">Close</button><button class="btn" type="submit">Save Profile / சேமி</button></div></form>`,async data=>{localStorage.setItem('srg-owner-profile',JSON.stringify(data));toast('Profile details saved');});
  $('#profileClose').onclick=closeModal;
  setVoiceForm({label:'Owner profile',hint:HINTS.profile,schema:SCHEMAS.profile});
}

async function bindPageActions(){document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>setPage(b.dataset.goto));document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{const a=b.dataset.action;if(a==='new-sale')newSale();if(a==='add-customer')addCustomer();if(a==='add-product')addProduct();if(a==='export')exportBackup();if(a==='safety-test')testSafety();if(a==='clear-all-data')clearAllData()});document.querySelectorAll('[data-edit-customer]').forEach(b=>b.onclick=async()=>addCustomer((await all('customers')).find(c=>c.id===b.dataset.editCustomer)));document.querySelectorAll('[data-remind]').forEach(b=>b.onclick=()=>customerReminder(b.dataset.remind));document.querySelectorAll('[data-payment]').forEach(b=>b.onclick=()=>recordCustomerPayment(b.dataset.payment));document.querySelectorAll('[data-edit-product]').forEach(b=>b.onclick=async()=>addProduct((await all('products')).find(p=>p.id===b.dataset.editProduct)));document.querySelectorAll('[data-delete-product]').forEach(b=>b.onclick=async()=>{if(confirm('Delete this product?')){await del('products',b.dataset.deleteProduct);render()}});document.querySelectorAll('[data-delete-sale]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this sale permanently? The sold quantities will be returned to stock.'))return;const sale=(await all('sales')).find(x=>x.id===b.dataset.deleteSale);if(!sale)return;for(const item of sale.items||[]){const product=(await all('products')).find(p=>p.id===item.productId);if(product){product.stock=Number(product.stock||0)+Number(item.qty||0);await put('products',product)}}await del('sales',sale.id);for(const note of await all('notifications'))if(note.saleId===sale.id)await del('notifications',note.id);toast('Sale deleted and stock restored');render()});document.querySelectorAll('[data-delete-customer]').forEach(b=>b.onclick=async()=>{const linked=(await all('sales')).some(s=>s.customerId===b.dataset.deleteCustomer);if(linked){alert('This customer has sales or credit history. Delete the related sales first, then delete the customer.');return}if(confirm('Delete this customer permanently?')){await del('customers',b.dataset.deleteCustomer);toast('Customer deleted');render()}});document.querySelectorAll('[data-delete-notification]').forEach(b=>b.onclick=async()=>{if(confirm('Delete this notification?')){await del('notifications',b.dataset.deleteNotification);toast('Notification deleted');render()}});document.querySelectorAll('[data-delete-safety]').forEach(b=>b.onclick=async()=>{if(confirm('Delete this safety log?')){await del('safety',b.dataset.deleteSafety);toast('Safety log deleted');render()}});document.querySelectorAll('[data-view-sale]').forEach(b=>b.onclick=async()=>{const s=(await all('sales')).find(x=>x.id===b.dataset.viewSale);showBill(s)});document.querySelectorAll('[data-customer-history]').forEach(b=>b.onclick=async()=>{const [cs,ss]=await Promise.all([all('customers'),all('sales')]),c=cs.find(x=>x.id===b.dataset.customerHistory),rows=ss.filter(s=>s.customerId===c.id);openModal(`${c.name} · Credit history`,`${rows.map(s=>`<div class="inline-stat"><span>${s.date} · ${s.invoice}</span><b>${money(s.balance)} due</b></div>`).join('')||'<p class="muted">No purchases recorded.</p>'}<div class="modal-actions"><button class="btn" id="cancelModal">Close</button></div>`,async()=>{});$('#cancelModal').onclick=closeModal});const imp=$('#importFile');if(imp)imp.onchange=importBackup}
async function testSafety(){safetyDemo={temperature:Math.random()>.5?46:29,smoke:Math.random()>.6};const msg=`Demo safety reading: ${safetyDemo.temperature}°C, smoke ${safetyDemo.smoke?'detected':'clear'}`;await put('safety',{id:uid(),time:Date.now(),message:msg});await put('notifications',{id:uid(),time:Date.now(),type:'Safety demo',message:msg,status:'Local'});toast('Demo safety event recorded');render()}
async function clearAllData(){if(!confirm('Are you sure? This will permanently delete ALL saved shop records on this device. Export a backup first if you may need these records.'))return;if(!confirm('Final confirmation: delete sales, customers, products, payments, notifications and safety logs?'))return;for(const store of STORES){await new Promise((resolve,reject)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}localStorage.setItem('srg-data-cleared','1');toast('All shop records deleted');setPage('dashboard')}
async function exportBackup(){const data={exportedAt:new Date().toISOString()};for(const s of STORES)data[s]=await all(s);const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='smart-retail-backup-'+today()+'.json';a.click();URL.revokeObjectURL(a.href);toast('Backup exported')}
async function importBackup(e){const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());for(const s of STORES)for(const item of data[s]||[])await put(s,item);toast('Backup imported');render()}catch{toast('Invalid backup file')}}
function updateConnection(){const on=navigator.onLine;$('#connectionText').textContent=on?'Internet available':'Offline mode';$('#syncStatus').textContent=on?'● Online · local-first':'● Offline · local data';$('#syncStatus').style.color=on?'#16845b':'#ad741a';}
async function checkDueReminders(){const sales=await all('sales');for(const s of sales){if(s.balance>0&&s.dueDate&&s.dueDate<=today()){const ns=await all('notifications');if(!ns.some(n=>n.saleId===s.id&&n.type==='Credit due'))await put('notifications',{id:uid(),saleId:s.id,time:Date.now(),type:'Credit due',message:`${s.customerName} has ${money(s.balance)} due. Contact customer with consent.`,status:'Pending'})}}}
function init(){
  // IMPORTANT: store the resolved IDBDatabase, not the Promise returned by openDB().
  openDB().then(async database=>{
    db=database;
    await seed();
    await checkDueReminders();
    await render();
    if('serviceWorker' in navigator && location.protocol.startsWith('http'))
      navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Service worker unavailable:',error));
  }).catch(error=>{
    console.error('Database initialization failed:',error);
    $('#pageContent').innerHTML=`<div class="panel error-panel"><h2>Unable to open local storage</h2><p>${esc(error?.message||'Your browser could not open the local database.')}</p><p>Try opening this project through VS Code Live Server or run <code>python -m http.server 8000</code> inside the project folder, then visit <strong>http://localhost:8000</strong>.</p></div>`;
    toast('Could not open local database');
  });
  document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>setPage(b.dataset.page));
  $('#closeModal').onclick=closeModal;
  $('#modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal()};
  $('#menuBtn').onclick=()=>{const opened=$('#sidebar').classList.toggle('open');$('#sidebarScrim').classList.toggle('show',opened);$('#menuBtn').setAttribute('aria-expanded',String(opened));};
  $('#sidebarScrim').onclick=()=>{$('#sidebar').classList.remove('open');$('#sidebarScrim').classList.remove('show');$('#menuBtn').setAttribute('aria-expanded','false');};
  $('#quickNotify').onclick=()=>setPage('notifications');
  $('#profileBtn').onclick=openOwnerProfile;
  $('#modeSelect').value=appMode;$('#modeSelect').onchange=e=>setMode(e.target.value);
  const langBtn=$('#languageToggle'); if(langBtn){langBtn.textContent=appLanguage==='en'?'தமிழ்':appLanguage==='ta'?'සිංහල':'English';langBtn.title='Change language';langBtn.onclick=()=>{const next=appLanguage==='en'?'ta':appLanguage==='ta'?'si':'en';localStorage.setItem('srg-language',next);location.reload()};}
  document.documentElement.lang=appLanguage==='ta'?'ta':appLanguage==='si'?'si':'en';translateCurrent(document.body)
  window.addEventListener('online',updateConnection);
  window.addEventListener('offline',updateConnection);
  $('#dateLabel').textContent=new Date().toLocaleDateString(appLanguage==='ta'?'ta-LK':appLanguage==='si'?'si-LK':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
}
/* ===================================================================
   Barcode Scanner + Shop Expenses
   =================================================================== */
const EXPENSE_CATEGORIES=['Rent','Electricity','Water','Staff wages','Transport','Packaging & supplies','Repairs & maintenance','Phone & internet','Taxes & licences','Other'];
const PAYMENT_METHODS=['Cash','Bank transfer','Other'];
let expenseFilter={month:today().slice(0,7),category:''};
let scanState={code:'',recent:[]};
const appLocale=()=>appLanguage==='ta'?'ta-LK':appLanguage==='si'?'si-LK':'en-GB';
const sumBy=(arr,fn)=>arr.reduce((a,x)=>a+(Number(fn(x))||0),0);
const saleProfit=s=>sumBy(s.items||[],i=>(Number(i.price)-Number(i.cost||0))*Number(i.qty));

/* ---------- barcode helpers ---------- */
const normCode=s=>String(s??'').trim().toLowerCase();
/* Same barcode, ignoring case and leading zeros on all-digit codes (a UPC-A can be read as EAN-13 with a leading 0). */
function sameCode(a,b){a=normCode(a);b=normCode(b);if(!a||!b)return false;if(a===b)return true;return /^\d+$/.test(a)&&/^\d+$/.test(b)&&a.replace(/^0+/,'')===b.replace(/^0+/,'')}
function findProductByCode(products,code){return products.find(p=>sameCode(p.sku,code))}

/* ---------- camera scanner (overlay) ---------- */
const Scanner={active:false,dead:false,stream:null,timer:0,opts:null,last:{code:'',time:0},audio:null,native:null,zx:null,canvas:null};
const NATIVE_FORMATS=['ean_13','ean_8','upc_a','upc_e','code_128','code_39','code_93','itf','codabar','qr_code'];
function setScannerText(sel,txt){const el=$(sel);if(!el)return;el.textContent=txt;translateCurrent(el)}
function ensureScannerDom(){
  if($('#scannerOverlay'))return;
  const el=document.createElement('div');el.id='scannerOverlay';el.className='scanner-overlay';
  el.innerHTML=`<div class="scanner-card" role="dialog" aria-modal="true" aria-labelledby="scannerTitle"><div class="scanner-head"><h3 id="scannerTitle"></h3><button type="button" class="icon-btn" id="scannerClose" aria-label="Close">×</button></div><div class="scanner-view"><video id="scannerVideo" playsinline muted></video><div class="scan-frame"><span class="scan-line"></span></div></div><div class="scanner-status" id="scannerStatus" aria-live="polite"></div><div class="input-group"><input id="scannerManual" autocomplete="off" placeholder="Type or scan barcode here"><button type="button" class="btn secondary small" id="scannerManualBtn">Search</button></div><div class="scanner-last" id="scannerLast" aria-live="polite"></div><div class="modal-actions"><button type="button" class="btn ghost" id="scannerDone">Done</button></div></div>`;
  document.body.append(el);translateCurrent(el);
  $('#scannerClose').onclick=closeScanner;$('#scannerDone').onclick=closeScanner;
  el.addEventListener('click',e=>{if(e.target===el)closeScanner()});
  const submitManual=()=>{const i=$('#scannerManual'),v=i.value.trim();if(v){i.value='';handleScan(v,true)}};
  $('#scannerManualBtn').onclick=submitManual;
  $('#scannerManual').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submitManual()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&Scanner.active)closeScanner()});
}
function beep(){try{const A=Scanner.audio;if(!A)return;const o=A.createOscillator(),g=A.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+.09)}catch{}}
async function openScanner(opts){
  ensureScannerDom();
  Scanner.opts={continuous:false,...opts};Scanner.active=true;Scanner.dead=false;Scanner.last={code:'',time:0};
  try{Scanner.audio=Scanner.audio||new (window.AudioContext||window.webkitAudioContext)();Scanner.audio.resume?.()}catch{}
  $('#scannerOverlay').classList.add('show');
  setScannerText('#scannerTitle',opts.title||'Scan a product barcode');
  $('#scannerLast').textContent='';$('#scannerLast').className='scanner-last';
  setScannerText('#scannerStatus','Starting camera…');
  if(matchMedia('(hover:hover)').matches)$('#scannerManual').focus();
  await startCamera();
}
async function startCamera(){
  const video=$('#scannerVideo');
  if(!navigator.mediaDevices?.getUserMedia){setScannerText('#scannerStatus','Camera is not available here. Camera scanning needs HTTPS or localhost. You can still type or scan with a USB scanner below.');return}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
    if(!Scanner.active){stream.getTracks().forEach(t=>t.stop());return}
    Scanner.stream=stream;video.srcObject=stream;await video.play();
    setScannerText('#scannerStatus','Point the camera at the barcode');
    await initDecoder();
    scanLoop();
  }catch(err){
    if(!Scanner.active)return;
    const n=err?.name;
    setScannerText('#scannerStatus',n==='NotAllowedError'?'Camera permission was denied. Allow camera access in the browser settings, or type the barcode below.':n==='NotFoundError'?'No camera was found on this device. Type the barcode below.':'Could not start the camera. Type the barcode below.');
  }
}
function loadZXing(){return window.ZXing?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='./zxing.min.js';s.onload=res;s.onerror=()=>rej(new Error('ZXing failed to load'));document.head.append(s)})}
async function useZXing(){
  await loadZXing();
  const Z=window.ZXing,F=Z.BarcodeFormat,hints=new Map();
  hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,[F.EAN_13,F.EAN_8,F.UPC_A,F.UPC_E,F.CODE_128,F.CODE_39,F.CODE_93,F.ITF,F.CODABAR,F.QR_CODE]);
  hints.set(Z.DecodeHintType.TRY_HARDER,true);
  const reader=new Z.MultiFormatReader();reader.setHints(hints);
  Scanner.zx=reader;Scanner.native=null;Scanner.canvas=Scanner.canvas||document.createElement('canvas');
}
async function initDecoder(){
  Scanner.native=null;Scanner.zx=null;
  if('BarcodeDetector' in window){
    try{
      const supported=await BarcodeDetector.getSupportedFormats();
      const formats=NATIVE_FORMATS.filter(f=>supported.includes(f));
      if(formats.length){Scanner.native=new BarcodeDetector({formats});return}
    }catch{}
  }
  await useZXing();
}
async function decodeFrame(video){
  if(Scanner.native){const r=await Scanner.native.detect(video);return r.length?r[0].rawValue:''}
  const Z=window.ZXing,c=Scanner.canvas;
  if(!video.videoWidth)return '';
  const scale=Math.min(1,960/video.videoWidth);
  c.width=Math.round(video.videoWidth*scale);c.height=Math.round(video.videoHeight*scale);
  c.getContext('2d',{willReadFrequently:true}).drawImage(video,0,0,c.width,c.height);
  const bitmap=new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)));
  try{return Scanner.zx.decode(bitmap).getText()}
  catch(e){if(e instanceof Z.NotFoundException||e instanceof Z.ChecksumException||e instanceof Z.FormatException)return '';throw e}
}
async function scanLoop(){
  if(!Scanner.active||Scanner.dead)return;
  try{
    const video=$('#scannerVideo');
    if(video.readyState>=2){const code=await decodeFrame(video);if(code&&Scanner.active)handleScan(code)}
  }catch(err){
    if(Scanner.native){try{await useZXing()}catch{Scanner.dead=true;setScannerText('#scannerStatus','Barcode engine could not load. Type the barcode below.')}}
  }
  if(Scanner.active&&!Scanner.dead)Scanner.timer=setTimeout(scanLoop,110);
}
async function handleScan(code,manual=false){
  const opts=Scanner.opts;if(!opts)return;
  const now=Date.now();
  if(!manual&&code===Scanner.last.code&&now-Scanner.last.time<2000)return;
  Scanner.last={code,time:now};
  beep();navigator.vibrate?.(60);
  let ok=true;
  try{ok=(await opts.onCode(code))!==false}catch(e){console.error(e);ok=false}
  const last=$('#scannerLast');if(last){last.className='scanner-last '+(ok?'ok':'bad');last.textContent=(ok?'✓ ':'✗ ')+code}
  if(!opts.continuous&&ok)closeScanner();
}
function closeScanner(){
  const ov=$('#scannerOverlay');if(!ov||!ov.classList.contains('show'))return;
  Scanner.active=false;clearTimeout(Scanner.timer);
  Scanner.stream?.getTracks().forEach(t=>t.stop());Scanner.stream=null;
  const v=$('#scannerVideo');if(v){v.pause();v.srcObject=null}
  ov.classList.remove('show');
  const cb=Scanner.opts?.onClose;Scanner.opts=null;cb?.();
}

/* ---------- Barcode Scanner page ---------- */
function setScanCode(code){scanState.code=code;scanState.recent=[code,...scanState.recent.filter(c=>c!==code)].slice(0,8);setPage('scanner')}
function openProductScanner(){openScanner({title:'Scan a product barcode',onCode:code=>{setScanCode(code);return true}})}
async function scannerPage(){
  const products=await all('products');
  let result='';
  if(scanState.code){
    const p=findProductByCode(products,scanState.code);
    if(p){
      const cls=p.stock<=0?'red':p.stock<=10?'amber':'green';
      result=`<div class="panel scan-result"><div class="panel-head"><h3>${esc(p.name)}</h3><span class="status green">Product found</span></div><div class="inline-stat"><span>Barcode</span><strong>${esc(p.sku)}</strong></div><div class="inline-stat"><span>Category</span><strong>${esc(p.category||'-')}</strong></div><div class="inline-stat"><span>Selling price</span><strong>${money(p.price)}</strong></div><div class="inline-stat"><span>Cost price</span><strong>${money(p.cost)}</strong></div><div class="inline-stat"><span>In stock</span><span class="status ${cls}">${p.stock}</span></div><div class="inline-stat"><span>Expiry date</span><strong>${p.expiry||'-'}</strong></div><div class="toolbar" style="margin-top:14px"><button class="btn" data-x="scan-sell" data-id="${p.id}" ${p.stock>0?'':'disabled'}>Sell this item</button><button class="btn secondary" data-x="scan-addstock" data-id="${p.id}">Add stock</button><button class="btn ghost" data-x="scan-edit" data-id="${p.id}">Edit product</button></div></div>`;
    }else{
      result=`<div class="panel scan-result"><div class="panel-head"><h3>No product found</h3><span class="status amber">Not in inventory</span></div><p class="muted">Barcode: <b>${esc(scanState.code)}</b></p><p class="muted">This barcode is not saved in your products yet. You can add it as a new product.</p><div class="toolbar"><button class="btn" data-x="scan-new" data-code="${esc(scanState.code)}">＋ Add as new product</button></div></div>`;
    }
  }
  const recent=scanState.recent.length?`<div class="panel" style="margin-top:16px"><div class="panel-head"><h3>Recent scans</h3></div><div class="pill-tabs">${scanState.recent.map(c=>`<button type="button" data-x="scan-recent" data-code="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`:'';
  return `${shellIntro('Barcode Scanner','Find a product, sell it or add stock by scanning its barcode with your phone camera or a USB / Bluetooth scanner.',`<button class="btn" data-x="scan-camera">${iconSvg('scan')} Scan with camera</button>`)}${bannerHtml(HINTS.scanner,'data-x="voice-page" data-kind="scanner"')}<div class="panel"><div class="field" style="margin-bottom:8px"><label for="scanPageInput">Scan or type a barcode</label><div class="input-group"><input id="scanPageInput" autocomplete="off" placeholder="Click here, then scan with your scanner (or type) and press Enter"><button type="button" class="btn" data-x="scan-lookup">Search</button></div></div><p class="muted-note">USB and Bluetooth barcode scanners work like a keyboard: click the box above and scan. Phone camera scanning needs a secure (HTTPS / localhost) page and camera permission.</p></div>${result}${recent}`;
}
async function addStockModal(id){
  const p=(await all('products')).find(x=>x.id===id);if(!p)return;
  openModal('Add stock',`<form><div class="notice"><b>${esc(p.name)}</b></div><div class="form-grid"><div class="field"><label>Current stock</label><input value="${p.stock}" readonly></div><div class="field"><label>Quantity to add *</label><input name="qty" id="addStockQty" type="number" min="1" step="1" required></div></div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">Save changes</button></div></form>`,async d=>{
    const q=Math.floor(+d.qty);if(!(q>=1)){toast('Enter a valid amount');throw new Error('Invalid quantity')}
    const fresh=(await all('products')).find(x=>x.id===id)||p;fresh.stock=Number(fresh.stock||0)+q;await put('products',fresh);toast('Stock updated');await render()});
  $('#cancelModal').onclick=closeModal;setVoiceForm({label:'Add stock',hint:HINTS.stock,schema:SCHEMAS.stock});setTimeout(()=>$('#addStockQty')?.focus(),50);
}

/* ---------- Shop Expenses ---------- */
function dashExpenseStats(sales,expenses){
  const m=today().slice(0,7);
  const spent=sumBy(expenses.filter(e=>String(e.date||'').startsWith(m)),e=>e.amount);
  const gross=sumBy(sales.filter(s=>String(s.date||'').startsWith(m)),saleProfit);
  return `<div class="stats-grid cols2">${stat("This Month's Expenses",money(spent),'Shop running costs','wallet')}${stat("This Month's Net Profit",money(gross-spent),'Sales profit minus expenses','chart')}</div>`;
}
async function loadExpenseView(){
  const [expenses,sales]=await Promise.all([all('expenses'),all('sales')]);
  const {month,category}=expenseFilter;
  const inPeriod=d=>!month||String(d||'').startsWith(month);
  const period=expenses.filter(e=>inPeriod(e.date));
  const list=period.filter(e=>!category||e.category===category).sort((a,b)=>String(b.date).localeCompare(String(a.date))||(b.createdAt||0)-(a.createdAt||0));
  return {expenses,sales,period,list,inPeriod,month,category};
}
async function expensesPage(){
  const v=await loadExpenseView();
  const periodTotal=sumBy(v.period,e=>e.amount),todayTotal=sumBy(v.expenses.filter(e=>e.date===today()),e=>e.amount);
  const gross=sumBy(v.sales.filter(s=>v.inPeriod(s.date)),saleProfit),net=gross-periodTotal;
  const byCat={};v.period.forEach(e=>byCat[e.category]=(byCat[e.category]||0)+Number(e.amount||0));
  const cats=Object.entries(byCat).sort((a,b)=>b[1]-a[1]);
  const periodLabel=v.month?new Date(v.month+'-01T00:00:00').toLocaleDateString(appLocale(),{month:'long',year:'numeric'}):'All time';
  const allCats=[...new Set([...EXPENSE_CATEGORIES,...v.expenses.map(e=>e.category).filter(Boolean)])];
  const rows=v.list.map(e=>`<tr><td>${esc(e.date)}</td><td>${esc(e.category)}</td><td>${esc(e.description||'-')}</td><td>${esc(e.method||'-')}</td><td><strong>${money(e.amount)}</strong></td><td><button class="btn ghost small" data-x="exp-edit" data-id="${e.id}">Edit</button> <button class="btn danger small" data-x="exp-delete" data-id="${e.id}">Delete</button></td></tr>`).join('');
  return `${shellIntro('Shop Expenses','Record rent, electricity, wages and other running costs of the shop, and see your real profit after expenses.','<div class="toolbar"><button class="btn secondary" data-x="voice-new" data-kind="expense">'+MIC_SVG+' By voice</button><button class="btn" data-x="add-expense">＋ Add Expense</button></div>')}<div class="notice">Net profit = profit on sales (selling price − cost price) minus expenses. Do not record stock purchases here, because their cost is already counted in the sales profit.</div>${bannerHtml(HINTS.expfilter,'data-x="voice-page" data-kind="expfilter"')}<div class="filter-bar"><label>Month<input type="month" id="expMonth" value="${esc(v.month)}"></label><label>Category<select id="expCategory"><option value="">All categories</option>${allCats.map(c=>`<option value="${esc(c)}" ${c===v.category?'selected':''}>${esc(c)}</option>`).join('')}</select></label><button type="button" class="btn ghost small" data-x="exp-thismonth">This month</button><button type="button" class="btn ghost small" data-x="exp-alltime">All time</button><button type="button" class="btn secondary small" data-x="exp-csv">Export CSV</button></div><div class="stats-grid">${stat("Today's Expenses",money(todayTotal),'Recorded today','clock')}${stat('Period Expenses',money(periodTotal),esc(periodLabel),'wallet')}${stat('Top Category',cats.length?esc(cats[0][0]):'-',cats.length?money(cats[0][1]):'No expenses yet','box')}${stat('Net Profit',money(net),'Sales profit minus expenses','chart')}</div><div class="panel"><div class="panel-head"><h3>Expenses by category</h3><small>${esc(periodLabel)}</small></div>${cats.length?cats.map(([c,amt])=>`<div class="cat-row"><div class="cat-top"><span>${esc(c)}</span><strong>${money(amt)} <small>${Math.round(amt/periodTotal*100)}%</small></strong></div><div class="progress"><span style="width:${amt/periodTotal*100}%"></span></div></div>`).join(''):'<p class="muted">No expenses in this period.</p>'}</div>${table(['DATE','CATEGORY','DESCRIPTION','METHOD','AMOUNT','ACTIONS'],rows,'No expenses recorded yet')}`;
}
function expenseModal(existing){
  const e=existing||{};
  const cats=[...new Set([...EXPENSE_CATEGORIES,...(e.category?[e.category]:[])])];
  const methods=[...new Set([...PAYMENT_METHODS,...(e.method?[e.method]:[])])];
  openModal(existing?'Edit expense':'Add expense',`<form><div class="form-grid"><div class="field"><label>Date *</label><input name="date" type="date" required value="${esc(e.date||today())}"></div><div class="field"><label>Expense category *</label><select name="category" required>${cats.map(c=>`<option value="${esc(c)}" ${c===e.category?'selected':''}>${esc(c)}</option>`).join('')}</select></div><div class="field"><label>Amount (Rs.) *</label><input name="amount" id="expAmount" type="number" min="0.01" step="0.01" required value="${e.amount??''}"></div><div class="field"><label>Payment method</label><select name="method">${methods.map(m=>`<option value="${esc(m)}" ${m===e.method?'selected':''}>${esc(m)}</option>`).join('')}</select></div><div class="field full"><label>Description / Paid to</label><input name="description" maxlength="120" value="${esc(e.description||'')}"></div><div class="field full"><label>Notes</label><textarea name="notes">${esc(e.notes||'')}</textarea></div></div><div class="modal-actions"><button type="button" class="btn ghost" id="cancelModal">Cancel</button><button class="btn">${existing?'Save changes':'Save expense'}</button></div></form>`,async d=>{
    const amount=Math.round(+d.amount*100)/100;
    if(!(amount>0)){toast('Enter a valid amount');throw new Error('Invalid amount')}
    const obj={...e,id:e.id||uid(),date:d.date,category:d.category,amount,method:d.method,description:(d.description||'').trim(),notes:(d.notes||'').trim(),createdAt:e.createdAt||Date.now()};
    await put('expenses',obj);toast(existing?'Expense updated':'Expense saved');
    if(expenseFilter.month&&!obj.date.startsWith(expenseFilter.month))expenseFilter.month=obj.date.slice(0,7);
    await render();
  });
  $('#cancelModal').onclick=closeModal;
  setVoiceForm({label:'Expense',hint:HINTS.expense,schema:SCHEMAS.expense});
}
function csvCell(v){let s=String(v??'');if(typeof v==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
async function exportExpensesCsv(){
  const v=await loadExpenseView();
  if(!v.list.length){toast('No expenses recorded yet');return}
  const rows=[['Date','Category','Description','Payment method','Amount (Rs.)','Notes'],...v.list.map(e=>[e.date,e.category,e.description||'',e.method||'',e.amount,e.notes||''])];
  const blob=new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='shop-expenses-'+(v.month||'all-time')+'.csv';a.click();URL.revokeObjectURL(a.href);toast('Expenses CSV exported');
}

/* ---------- wiring for the new screens ---------- */
function bindExtraActions(){
  const on=(sel,fn)=>document.querySelectorAll(sel).forEach(el=>el.onclick=()=>fn(el));
  on('[data-x="scan-camera"]',openProductScanner);
  on('[data-x="scan-lookup"]',()=>{const v=$('#scanPageInput')?.value.trim();if(v)setScanCode(v)});
  const inp=$('#scanPageInput');
  if(inp){inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const v=inp.value.trim();if(v)setScanCode(v)}});if(matchMedia('(hover:hover)').matches&&!scanState.code)inp.focus()}
  on('[data-x="scan-recent"]',el=>setScanCode(el.dataset.code));
  on('[data-x="scan-sell"]',el=>newSale(el.dataset.id));
  on('[data-x="scan-addstock"]',el=>addStockModal(el.dataset.id));
  on('[data-x="scan-edit"]',async el=>addProduct((await all('products')).find(p=>p.id===el.dataset.id)));
  on('[data-x="scan-new"]',el=>addProduct(undefined,{sku:el.dataset.code}));
  on('[data-x="add-expense"]',()=>expenseModal());
  on('[data-x="exp-edit"]',async el=>expenseModal((await all('expenses')).find(e=>e.id===el.dataset.id)));
  on('[data-x="exp-delete"]',async el=>{if(!confirm('Delete this expense?'))return;await del('expenses',el.dataset.id);toast('Expense deleted');render()});
  const m=$('#expMonth');if(m)m.onchange=()=>{expenseFilter.month=m.value;render()};
  const c=$('#expCategory');if(c)c.onchange=()=>{expenseFilter.category=c.value;render()};
  on('[data-x="exp-thismonth"]',()=>{expenseFilter.month=today().slice(0,7);render()});
  on('[data-x="exp-alltime"]',()=>{expenseFilter.month='';render()});
  on('[data-x="exp-csv"]',exportExpensesCsv);
  on('[data-x="voice-page"]',el=>{const c=PAGE_VOICE[el.dataset.kind];startVoice(el,c.label,text=>runVoiceForm(c,document,text))});
  on('[data-x="voice-new"]',el=>voiceNew(el.dataset.kind));
}

/* ---------- translations for the new screens ---------- */
Object.assign(TA,{
'Barcode Scanner':'பார்கோடு ஸ்கேனர்','Shop Expenses':'கடை செலவுகள்',
'Find a product, sell it or add stock by scanning its barcode with your phone camera or a USB / Bluetooth scanner.':'தொலைபேசி கேமரா அல்லது USB / Bluetooth ஸ்கேனர் மூலம் பார்கோடை ஸ்கேன் செய்து பொருளைக் கண்டறியவும், விற்கவும் அல்லது இருப்பைச் சேர்க்கவும்.',
'Scan with camera':'கேமராவால் ஸ்கேன் செய்','Scan barcode':'பார்கோடை ஸ்கேன் செய்','Scan a product barcode':'பொருளின் பார்கோடை ஸ்கேன் செய்யுங்கள்','Scan product barcode':'பொருளின் பார்கோடை ஸ்கேன் செய்யுங்கள்','Scan products to add to bill':'பில்லில் சேர்க்க பொருட்களை ஸ்கேன் செய்யுங்கள்','Scan or type a barcode':'பார்கோடை ஸ்கேன் செய்யவும் அல்லது தட்டச்சு செய்யவும்','Scan or type barcode, press Enter':'பார்கோடை ஸ்கேன் செய்யவும் அல்லது தட்டச்சு செய்து Enter அழுத்தவும்','Click here, then scan with your scanner (or type) and press Enter':'இங்கே கிளிக் செய்து, ஸ்கேனரால் ஸ்கேன் செய்யவும் (அல்லது தட்டச்சு செய்து) Enter அழுத்தவும்','Type or scan barcode here':'பார்கோடை இங்கே தட்டச்சு செய்யவும் / ஸ்கேன் செய்யவும்',
'USB and Bluetooth barcode scanners work like a keyboard: click the box above and scan. Phone camera scanning needs a secure (HTTPS / localhost) page and camera permission.':'USB மற்றும் Bluetooth பார்கோடு ஸ்கேனர்கள் விசைப்பலகை போலவே செயல்படும்: மேலே உள்ள பெட்டியில் கிளிக் செய்து ஸ்கேன் செய்யவும். தொலைபேசி கேமரா ஸ்கேனிங்கிற்கு பாதுகாப்பான (HTTPS / localhost) பக்கமும் கேமரா அனுமதியும் தேவை.',
'Camera':'கேமரா','Search':'தேடு','Done':'முடிந்தது','Recent scans':'அண்மைய ஸ்கேன்கள்',
'Product found':'பொருள் கண்டறியப்பட்டது','No product found':'பொருள் எதுவும் கிடைக்கவில்லை','Not in inventory':'இருப்பில் இல்லை','Barcode':'பார்கோடு','Selling price':'விற்பனை விலை','Cost price':'கொள்வனவு விலை','In stock':'இருப்பில்','Expiry date':'காலாவதி தேதி',
'This barcode is not saved in your products yet. You can add it as a new product.':'இந்த பார்கோடு உங்கள் பொருட்களில் இன்னும் சேமிக்கப்படவில்லை. புதிய பொருளாகச் சேர்க்கலாம்.','Add as new product':'புதிய பொருளாகச் சேர்','Sell this item':'இந்தப் பொருளை விற்கவும்','Add stock':'இருப்பைச் சேர்','Current stock':'தற்போதைய இருப்பு','Quantity to add *':'சேர்க்க வேண்டிய அளவு *','Stock updated':'இருப்பு புதுப்பிக்கப்பட்டது',
'Starting camera…':'கேமராவைத் தொடங்குகிறது…','Point the camera at the barcode':'கேமராவை பார்கோடு மீது காட்டுங்கள்','Camera is not available here. Camera scanning needs HTTPS or localhost. You can still type or scan with a USB scanner below.':'இங்கே கேமரா கிடைக்கவில்லை. கேமரா ஸ்கேனிங்கிற்கு HTTPS அல்லது localhost தேவை. கீழே தட்டச்சு செய்யலாம் அல்லது USB ஸ்கேனரைப் பயன்படுத்தலாம்.','Camera permission was denied. Allow camera access in the browser settings, or type the barcode below.':'கேமரா அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும், அல்லது கீழே பார்கோடை தட்டச்சு செய்யவும்.','No camera was found on this device. Type the barcode below.':'இந்தச் சாதனத்தில் கேமரா இல்லை. கீழே பார்கோடை தட்டச்சு செய்யவும்.','Could not start the camera. Type the barcode below.':'கேமராவைத் தொடங்க முடியவில்லை. கீழே பார்கோடை தட்டச்சு செய்யவும்.','Barcode engine could not load. Type the barcode below.':'பார்கோடு இயந்திரம் ஏற்றப்படவில்லை. கீழே பார்கோடை தட்டச்சு செய்யவும்.',
'No product with this barcode:':'இந்த பார்கோடுடன் பொருள் இல்லை:','Added:':'சேர்க்கப்பட்டது:','This barcode is already used by:':'இந்த பார்கோடு ஏற்கனவே பயன்பாட்டில் உள்ளது:',
'Record rent, electricity, wages and other running costs of the shop, and see your real profit after expenses.':'வாடகை, மின்சாரம், சம்பளம் மற்றும் கடையின் பிற செலவுகளைப் பதிவு செய்து, செலவுகளுக்குப் பிறகான உண்மையான லாபத்தைப் பாருங்கள்.',
'Net profit = profit on sales (selling price − cost price) minus expenses. Do not record stock purchases here, because their cost is already counted in the sales profit.':'நிகர லாபம் = விற்பனை லாபம் (விற்பனை விலை − கொள்வனவு விலை) − செலவுகள். பொருள் கொள்வனவை இங்கே பதிவு செய்ய வேண்டாம்; அதன் விலை ஏற்கனவே விற்பனை லாபத்தில் கணக்கிடப்படுகிறது.',
'Add Expense':'செலவைச் சேர்','Add expense':'செலவைச் சேர்','Edit expense':'செலவைத் திருத்து','Save expense':'செலவைச் சேமி','Expense saved':'செலவு சேமிக்கப்பட்டது','Expense updated':'செலவு புதுப்பிக்கப்பட்டது','Expense deleted':'செலவு நீக்கப்பட்டது','Delete this expense?':'இந்தச் செலவை நீக்கவா?','Enter a valid amount':'சரியான தொகையை உள்ளிடவும்','Expenses CSV exported':'செலவுகள் CSV ஏற்றுமதி செய்யப்பட்டது',
'Date *':'தேதி *','Expense category *':'செலவு வகை *','Amount (Rs.) *':'தொகை (ரூ.) *','Description / Paid to':'விவரம் / யாருக்குச் செலுத்தப்பட்டது','DESCRIPTION':'விவரம்','METHOD':'முறை','AMOUNT':'தொகை',
'Month':'மாதம்','All categories':'அனைத்து வகைகள்','This month':'இந்த மாதம்','All time':'எல்லா காலமும்','Export CSV':'CSV ஏற்றுமதி',
"Today's Expenses":'இன்றைய செலவுகள்','Recorded today':'இன்று பதிவானவை','Period Expenses':'தேர்ந்தெடுத்த காலச் செலவுகள்','Top Category':'அதிக செலவு வகை','No expenses yet':'செலவுகள் இல்லை','Net Profit':'நிகர லாபம்','Sales profit minus expenses':'விற்பனை லாபம் − செலவுகள்','Shop running costs':'கடை நடத்தும் செலவுகள்',"This Month's Expenses":'இந்த மாதச் செலவுகள்',"This Month's Net Profit":'இந்த மாத நிகர லாபம்','Expenses by category':'வகை வாரியான செலவுகள்','No expenses in this period.':'இந்தக் காலத்தில் செலவுகள் இல்லை.','No expenses recorded yet':'செலவுகள் இதுவரை பதிவு செய்யப்படவில்லை',
'Rent':'வாடகை','Electricity':'மின்சாரம்','Water':'தண்ணீர்','Staff wages':'ஊழியர் சம்பளம்','Transport':'போக்குவரத்து','Packaging & supplies':'பேக்கிங் மற்றும் பொருட்கள்','Repairs & maintenance':'பழுது மற்றும் பராமரிப்பு','Phone & internet':'தொலைபேசி மற்றும் இணையம்','Taxes & licences':'வரி மற்றும் உரிமங்கள்'
});
Object.assign(SI,{
'Barcode Scanner':'තීරු කේත ස්කෑනරය','Shop Expenses':'වෙළඳසැල් වියදම්',
'Find a product, sell it or add stock by scanning its barcode with your phone camera or a USB / Bluetooth scanner.':'දුරකථන කැමරාව හෝ USB / Bluetooth ස්කෑනරයක් මගින් තීරු කේතය ස්කෑන් කර භාණ්ඩය සොයන්න, විකුණන්න හෝ තොගය එක් කරන්න.',
'Scan with camera':'කැමරාවෙන් ස්කෑන් කරන්න','Scan barcode':'තීරු කේතය ස්කෑන් කරන්න','Scan a product barcode':'භාණ්ඩයේ තීරු කේතය ස්කෑන් කරන්න','Scan product barcode':'භාණ්ඩයේ තීරු කේතය ස්කෑන් කරන්න','Scan products to add to bill':'බිල්පතට එක් කිරීමට භාණ්ඩ ස්කෑන් කරන්න','Scan or type a barcode':'තීරු කේතයක් ස්කෑන් කරන්න හෝ ටයිප් කරන්න','Scan or type barcode, press Enter':'තීරු කේතය ස්කෑන් කරන්න හෝ ටයිප් කර Enter ඔබන්න','Click here, then scan with your scanner (or type) and press Enter':'මෙහි ක්ලික් කර ස්කෑනරයෙන් ස්කෑන් කරන්න (හෝ ටයිප් කර) Enter ඔබන්න','Type or scan barcode here':'තීරු කේතය මෙහි ටයිප් කරන්න / ස්කෑන් කරන්න',
'USB and Bluetooth barcode scanners work like a keyboard: click the box above and scan. Phone camera scanning needs a secure (HTTPS / localhost) page and camera permission.':'USB සහ Bluetooth ස්කෑනර් යතුරු පුවරුවක් මෙන් ක්‍රියා කරයි: ඉහත කොටුව මත ක්ලික් කර ස්කෑන් කරන්න. දුරකථන කැමරා ස්කෑන් කිරීමට ආරක්ෂිත (HTTPS / localhost) පිටුවක් සහ කැමරා අවසරය අවශ්‍යයි.',
'Camera':'කැමරාව','Search':'සොයන්න','Done':'අවසන්','Recent scans':'මෑත ස්කෑන්',
'Product found':'භාණ්ඩය හමුවිය','No product found':'භාණ්ඩයක් හමු නොවීය','Not in inventory':'තොගයේ නැත','Barcode':'තීරු කේතය','Selling price':'විකුණුම් මිල','Cost price':'පිරිවැය මිල','In stock':'තොගයේ','Expiry date':'කල් ඉකුත්වන දිනය',
'This barcode is not saved in your products yet. You can add it as a new product.':'මෙම තීරු කේතය ඔබේ භාණ්ඩ අතර තවම සුරකින් නැත. නව භාණ්ඩයක් ලෙස එක් කළ හැක.','Add as new product':'නව භාණ්ඩයක් ලෙස එක් කරන්න','Sell this item':'මෙම භාණ්ඩය විකුණන්න','Add stock':'තොගය එක් කරන්න','Current stock':'වත්මන් තොගය','Quantity to add *':'එක් කළ යුතු ප්‍රමාණය *','Stock updated':'තොගය යාවත්කාලීන විය',
'Starting camera…':'කැමරාව ආරම්භ කරමින්…','Point the camera at the barcode':'කැමරාව තීරු කේතයට යොමු කරන්න','Camera is not available here. Camera scanning needs HTTPS or localhost. You can still type or scan with a USB scanner below.':'මෙහි කැමරාව නොමැත. කැමරා ස්කෑන් කිරීමට HTTPS හෝ localhost අවශ්‍යයි. පහතින් ටයිප් කළ හැක, නැතහොත් USB ස්කෑනරයක් භාවිතා කළ හැක.','Camera permission was denied. Allow camera access in the browser settings, or type the barcode below.':'කැමරා අවසරය ප්‍රතික්ෂේප විය. බ්‍රවුසර සැකසුම්වල අවසර දෙන්න, නැතහොත් පහතින් තීරු කේතය ටයිප් කරන්න.','No camera was found on this device. Type the barcode below.':'මෙම උපාංගයේ කැමරාවක් හමු නොවීය. පහතින් තීරු කේතය ටයිප් කරන්න.','Could not start the camera. Type the barcode below.':'කැමරාව ආරම්භ කළ නොහැකි විය. පහතින් තීරු කේතය ටයිප් කරන්න.','Barcode engine could not load. Type the barcode below.':'තීරු කේත එන්ජිම පූරණය නොවීය. පහතින් තීරු කේතය ටයිප් කරන්න.',
'No product with this barcode:':'මෙම තීරු කේතයට භාණ්ඩයක් නැත:','Added:':'එක් කළා:','This barcode is already used by:':'මෙම තීරු කේතය දැනටමත් භාවිතයේ ඇත:',
'Record rent, electricity, wages and other running costs of the shop, and see your real profit after expenses.':'කුලිය, විදුලිය, වැටුප් සහ වෙළඳසැලේ අනෙකුත් පිරිවැය සටහන් කර, වියදම් පසු සැබෑ ලාභය බලන්න.',
'Net profit = profit on sales (selling price − cost price) minus expenses. Do not record stock purchases here, because their cost is already counted in the sales profit.':'ශුද්ධ ලාභය = විකුණුම් ලාභය (විකුණුම් මිල − පිරිවැය මිල) − වියදම්. තොග මිලදී ගැනීම් මෙහි සටහන් නොකරන්න, ඒවායේ පිරිවැය දැනටමත් විකුණුම් ලාභයට ඇතුළත්ය.',
'Add Expense':'වියදමක් එක් කරන්න','Add expense':'වියදමක් එක් කරන්න','Edit expense':'වියදම සංස්කරණය','Save expense':'වියදම සුරකින්න','Expense saved':'වියදම සුරකින ලදී','Expense updated':'වියදම යාවත්කාලීන විය','Expense deleted':'වියදම මකා දමන ලදී','Delete this expense?':'මෙම වියදම මකන්නද?','Enter a valid amount':'වලංගු මුදලක් ඇතුළත් කරන්න','Expenses CSV exported':'වියදම් CSV අපනයනය විය',
'Date *':'දිනය *','Expense category *':'වියදම් වර්ගය *','Amount (Rs.) *':'මුදල (රු.) *','Description / Paid to':'විස්තරය / ගෙවූ අයට','DESCRIPTION':'විස්තරය','METHOD':'ක්‍රමය','AMOUNT':'මුදල','Payment method':'ගෙවීම් ක්‍රමය','Bank transfer':'බැංකු හුවමාරුව','Other':'වෙනත්',
'Month':'මාසය','Category':'වර්ගය','All categories':'සියලු වර්ග','This month':'මෙම මාසය','All time':'සියලු කාලය','Export CSV':'CSV අපනයනය',
"Today's Expenses":'අද වියදම්','Recorded today':'අද සටහන් කළ','Period Expenses':'තෝරාගත් කාලයේ වියදම්','Top Category':'වැඩිම වියදම් වර්ගය','No expenses yet':'තවම වියදම් නැත','Net Profit':'ශුද්ධ ලාභය','Sales profit minus expenses':'විකුණුම් ලාභය − වියදම්','Shop running costs':'වෙළඳසැල පවත්වාගෙන යාමේ වියදම්',"This Month's Expenses":'මෙම මාසයේ වියදම්',"This Month's Net Profit":'මෙම මාසයේ ශුද්ධ ලාභය','Expenses by category':'වර්ග අනුව වියදම්','No expenses in this period.':'මෙම කාලයේ වියදම් නැත.','No expenses recorded yet':'තවම වියදම් සටහන් කර නැත',
'Rent':'කුලිය','Electricity':'විදුලිය','Water':'ජලය','Staff wages':'සේවක වැටුප්','Transport':'ප්‍රවාහනය','Packaging & supplies':'ඇසුරුම් සහ සැපයුම්','Repairs & maintenance':'අලුත්වැඩියා සහ නඩත්තු','Phone & internet':'දුරකථන සහ අන්තර්ජාලය','Taxes & licences':'බදු සහ බලපත්‍ර'
});

/* ===================================================================
   Voice input: ONE mic per form / section. Say all the details in one go
   and the whole form is filled (works in English, Tamil and Sinhala).
   Uses the browser's Web Speech API (Chrome / Edge / Android Chrome / Safari).
   =================================================================== */
const SpeechRec=window.SpeechRecognition||window.webkitSpeechRecognition;
const Voice={sess:null,langKey:localStorage.getItem('srg-voice-lang')||''};
const voiceLangCode=()=>({en:'en-IN',ta:'ta-IN',si:'si-LK'})[Voice.langKey||appLanguage]||'en-IN';
const MIC_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>';

/* ---------- number / date / text helpers ---------- */
const nul=o=>Object.assign(Object.create(null),o);
const EN_NUM=nul({zero:0,oh:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,half:.5});
const EN_MULT=nul({hundred:100,thousand:1000,lakh:100000,lakhs:100000,million:1000000});
const TA_NUM=nul({'பூஜ்ஜியம்':0,'ஒன்று':1,'ஒரு':1,'இரண்டு':2,'மூன்று':3,'நான்கு':4,'ஐந்து':5,'ஆறு':6,'ஏழு':7,'எட்டு':8,'ஒன்பது':9,'பத்து':10,'இருபது':20,'முப்பது':30,'நாற்பது':40,'ஐம்பது':50,'அறுபது':60,'எழுபது':70,'எண்பது':80,'தொண்ணூறு':90,'இருநூறு':200,'முந்நூறு':300,'நானூறு':400,'ஐநூறு':500,'ஐந்நூறு':500,'அறுநூறு':600,'எழுநூறு':700,'எண்ணூறு':800,'தொள்ளாயிரம்':900});
const TA_MULT=nul({'நூறு':100,'நூற்று':100,'ஆயிரம்':1000,'ஆயிரத்து':1000,'லட்சம்':100000});
const normalizeDigits=s=>String(s??'').replace(/[௦-௯]/g,c=>c.charCodeAt(0)-0xBE6).replace(/[෦-෯]/g,c=>c.charCodeAt(0)-0xDE6);
const isNumTok=k=>/^\d/.test(k)||k in EN_NUM||k in EN_MULT||k in TA_NUM||k in TA_MULT||k==='point'||k==='புள்ளி';
const escRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const cleanText=s=>String(s??'').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const LB='(?<![\\p{L}\\p{M}\\p{N}])';

function parseSpokenNumber(text){
  const t=normalizeDigits(text).toLowerCase().replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/rupees?|rs\.?|ரூபாய்|රුපියල්/g,' ');
  const toks=t.match(/\d+(?:\.\d+)?|[a-z]+|[\u0B80-\u0BFF]+/g)||[];
  let total=0,cur=0,seen=false,frac=null;
  for(const k of toks){
    if(frac!==null){if(/^\d+$/.test(k))frac+=k;else if(k in EN_NUM&&EN_NUM[k]<10)frac+=EN_NUM[k];else if(k in TA_NUM&&TA_NUM[k]<10)frac+=TA_NUM[k];continue}
    if(k==='point'||k==='புள்ளி'){frac='';continue}
    if(/^\d/.test(k)){cur+=parseFloat(k);seen=true;continue}
    if(k in EN_NUM){cur+=EN_NUM[k];seen=true;continue}
    if(k in TA_NUM){cur+=TA_NUM[k];seen=true;continue}
    const m=EN_MULT[k]??TA_MULT[k];
    if(m){seen=true;if(m===100)cur=(cur||1)*100;else{total+=(cur||1)*m;cur=0}}
  }
  if(!seen)return null;
  let n=total+cur;if(frac)n=parseFloat(n+'.'+frac);
  return Number.isFinite(n)?n:null;
}
/* first run of number words / digits in a sentence, with its position (so it can be cut out) */
function findNumberRun(text){
  const src=normalizeDigits(text);
  const toks=[...src.matchAll(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|[\p{L}\p{M}]+/gu)].map(m=>({w:m[0].toLowerCase(),s:m.index,e:m.index+m[0].length}));
  const start=k=>isNumTok(k)&&!['point','புள்ளி','oh','half'].includes(k);
  const dig=k=>/^\d+$/.test(k);
  for(let i=0;i<toks.length;i++){
    if(!start(toks[i].w))continue;
    let j=i;
    while(j+1<toks.length){
      const n=toks[j+1].w;
      if(isNumTok(n)&&!(dig(n)&&dig(toks[j].w)))j++;
      else if(n==='and'&&j+2<toks.length&&isNumTok(toks[j+2].w)&&!['point','புள்ளி'].includes(toks[j+2].w))j+=2;
      else break;
    }
    const v=parseSpokenNumber(src.slice(toks[i].s,toks[j].e));
    if(v!==null)return {value:v,s:toks[i].s,e:toks[j].e};
  }
  return null;
}
const tokensOf=s=>cleanText(s).split(' ').filter(Boolean);
function leadingNumber(str,fillers){const tk=tokensOf(str);let i=0;while(i<tk.length&&fillers.has(tk[i]))i++;let j=i;while(j<tk.length&&(isNumTok(tk[j])||(tk[j]==='and'&&j>i&&j+1<tk.length&&isNumTok(tk[j+1]))))j++;return j>i?parseSpokenNumber(tk.slice(i,j).join(' ')):null}
function trailingNumber(str,fillers){const tk=tokensOf(str);let j=tk.length;while(j>0&&fillers.has(tk[j-1]))j--;let i=j;while(i>0){const w=tk[i-1];if(isNumTok(w))i--;else if(w==='and'&&i>1&&i<j&&isNumTok(tk[i-2])&&isNumTok(tk[i]))i--;else break}return j>i?parseSpokenNumber(tk.slice(i,j).join(' ')):null}
/* "zero seven seven one two three..." or "077 123 4567" -> one run of digits */
function joinSpokenDigits(text){
  return normalizeDigits(text).replace(/(?:\b(?:\d+|zero|oh|one|two|three|four|five|six|seven|eight|nine)\b[\s,.-]*){3,}/gi,m=>{
    const toks=m.toLowerCase().match(/\d+|[a-z]+/g),hasWord=toks.some(k=>!/^\d+$/.test(k)),digits=toks.map(k=>/^\d+$/.test(k)?k:EN_NUM[k]).join('');
    return (hasWord||digits.length>=9)?digits+' ':m;
  });
}
function digitWordsToDigits(text){
  const toks=normalizeDigits(text).toLowerCase().split(/[\s,.-]+/).filter(Boolean);
  if(!toks.length||!toks.every(k=>/^\d+$/.test(k)||(k in EN_NUM&&EN_NUM[k]<10&&k!=='half')))return null;
  return toks.map(k=>/^\d+$/.test(k)?k:EN_NUM[k]).join('');
}
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const MON_RE='(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)';
const MONTH_LOCAL=[['ஜனவரி','ජනවාරි'],['பிப்ரவரி','පෙබරවාරි'],['மார்ச்','මාර්තු'],['ஏப்ரல்','අප්‍රේල්'],['','මැයි'],['ஜூன்','ජූනි'],['ஜூலை','ජූලි'],['ஆகஸ்ட்','අගෝස්තු'],['செப்டம்பர்','සැප්තැම්බර්'],['அக்டோபர்','ඔක්තෝබර්'],['நவம்பர்','නොවැම්බර්'],['டிசம்பர்','දෙසැම්බර්']];
const normMonths=s=>{let t=String(s);MONTH_LOCAL.forEach((names,i)=>names.forEach(n=>{if(n)t=t.split(n).join(' '+MONTHS[i]+' ')}));return t};
const localIso=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const pad2=n=>String(n).padStart(2,'0');
function buildDate(y,m,d){y=+y;m=+m;d=+d;if(y<100)y+=2000;const dt=new Date(y,m-1,d);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d?localIso(dt):null}
function detectDate(text){
  const src=normalizeDigits(text),now=new Date();let m,iso;
  m=src.match(/yesterday|நேற்று|ඊයේ|tomorrow|நாளை|හෙට|today|இன்று|අද/i);
  if(m){const w=m[0].toLowerCase(),off=/yesterday|நேற்று|ඊයේ/.test(w)?-1:/tomorrow|நாளை|හෙට/.test(w)?1:0,d=new Date(now);d.setDate(d.getDate()+off);return {iso:localIso(d),s:m.index,e:m.index+m[0].length}}
  m=src.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);if(m&&(iso=buildDate(m[1],m[2],m[3])))return {iso,s:m.index,e:m.index+m[0].length};
  m=src.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);if(m&&(iso=buildDate(m[3],m[2],m[1])))return {iso,s:m.index,e:m.index+m[0].length};
  m=src.match(new RegExp('(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s+)?'+MON_RE+'\\b(?:\\s*,?\\s*(\\d{4}))?','i'));
  if(m&&(iso=buildDate(m[3]||now.getFullYear(),MONTHS.indexOf(m[2].slice(0,3).toLowerCase())+1,m[1])))return {iso,s:m.index,e:m.index+m[0].length};
  m=src.match(new RegExp('\\b'+MON_RE+'\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:\\s*,?\\s*(\\d{4}))?','i'));
  if(m&&(iso=buildDate(m[3]||now.getFullYear(),MONTHS.indexOf(m[1].slice(0,3).toLowerCase())+1,m[2])))return {iso,s:m.index,e:m.index+m[0].length};
  return null;
}
function detectMonth(text){
  const src=normalizeDigits(text),now=new Date();let m;
  m=src.match(/this month|இந்த மாதம்|මෙම මාසය/i);if(m)return {iso:localIso(now).slice(0,7),s:m.index,e:m.index+m[0].length};
  m=src.match(/last month|previous month|கடந்த மாதம்|පසුගිය මාසය/i);if(m){const d=new Date(now.getFullYear(),now.getMonth()-1,1);return {iso:localIso(d).slice(0,7),s:m.index,e:m.index+m[0].length}}
  m=src.match(/(\d{4})[-/](\d{1,2})\b/);if(m&&+m[2]>=1&&+m[2]<=12)return {iso:m[1]+'-'+pad2(+m[2]),s:m.index,e:m.index+m[0].length};
  m=src.match(new RegExp('\\b'+MON_RE+'\\b(?:\\s*,?\\s*(\\d{4}))?','i'));
  if(m)return {iso:(m[2]||now.getFullYear())+'-'+pad2(MONTHS.indexOf(m[1].slice(0,3).toLowerCase())+1),s:m.index,e:m.index+m[0].length};
  return null;
}
function parseSpokenDate(text){const d=detectDate(text);return d?d.iso:null}
function parseSpokenMonth(text){const d=detectMonth(text);if(d)return d.iso;const n=findNumberRun(text);if(n&&n.value>=1&&n.value<=12)return new Date().getFullYear()+'-'+pad2(n.value);return null}

/* ---------- dropdown matching ---------- */
const optAlt=o=>/^[A-Za-z &]+$/.test(o.value)?' '+o.value:'';   /* English value of category / method options (not ids) */
function matchOption(sel,text){
  const q=cleanText(text);if(!q)return -1;
  const words=q.split(' ').filter(w=>w.length>1||/\d/.test(w));
  let best=-1,bestScore=0;
  [...sel.options].forEach((o,i)=>{
    if(o.disabled)return;
    const ot=cleanText(o.textContent+optAlt(o));let s=0;
    if(ot&&ot.includes(q))s=2+q.length/100;
    else if(words.length){const hit=words.filter(w=>ot.includes(w)).length;s=hit/words.length;if(s<.6)s=0}
    if(s>bestScore){bestScore=s;best=i}
  });
  return best;
}
/* which option is mentioned somewhere inside a longer sentence? */
function findOptionInText(sel,text){
  const q=cleanText(text);if(!q)return null;let best=null;
  [...sel.options].forEach((o,i)=>{
    if(o.disabled||o.value==='')return;
    for(const c of [o.textContent,optAlt(o)]){
      const oc=cleanText(c);if(oc.length<3)continue;
      let hit='',score=0;
      if(q.includes(oc)){hit=oc;score=100+oc.length}
      else for(const w of oc.split(' ')){const min=/^[a-z]+$/.test(w)?4:3;if(w.length>=min&&new RegExp(LB+escRe(w),'u').test(q)&&w.length>score){hit=w;score=w.length}}
      if(score&&(!best||score>best.score))best={index:i,hit,score,value:o.textContent.trim()};
    }
  });
  return best;
}

/* ---------- turn a spoken piece into a field value ---------- */
function coerce(el,kind,text){
  text=text.trim();if(!text)return null;
  switch(kind){
    case 'number':{const r=findNumberRun(text);return r?{value:String(r.value)}:null}
    case 'date':{const d=parseSpokenDate(text);return d?{value:d}:null}
    case 'month':{const d=parseSpokenMonth(text);return d?{value:d}:null}
    case 'select':{const i=matchOption(el,text);return i<0?null:{index:i,value:el.options[i].textContent.trim()}}
    case 'phone':{const w=digitWordsToDigits(text),v=(w??text).replace(/[^\d+]/g,'');return v.length>=5?{value:v}:null}
    case 'email':{const v=text.toLowerCase().replace(/\s+at(?: the rate)?\s+/g,'@').replace(/\s+dot\s+/g,'.').replace(/\s+/g,'');return /@/.test(v)?{value:v}:null}
    case 'code':{const w=digitWordsToDigits(text);return {value:w??(/^[\d\s.,-]+$/.test(text)?text.replace(/\D/g,''):text.replace(/\s+/g,''))}}
    case 'area':return {value:text};
    default:return {value:text.replace(/[.\u0964]+$/,'')};
  }
}
function setField(root,f,text){
  const el=root.querySelector(f.sel);if(!el)return null;
  const r=coerce(el,f.kind,text);if(!r)return null;
  if(f.kind==='select')el.selectedIndex=r.index;
  else if(f.kind==='area')el.value=el.value.trim()?el.value.replace(/\s+$/,'')+' '+r.value:r.value;
  else el.value=r.value;
  el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));
  return r.value;
}
const cleanSeg=s=>{let v=s.trim(),prev;do{prev=v;v=v.replace(/^(?:is|are|was|equals?|=|:|-|of|to be|should be|ஆக|என்பது)\s+/i,'').replace(/^[:=\-–,]+\s*/,'')}while(v!==prev);return v.replace(/[\s,;.]*(?:\b(?:and|also|then|with)\b|மற்றும்|සහ)?[\s,;.]*$/i,'').trim()};
const STOPW='for|on|by|the|a|an|of|rs|rupees|paid|spent|in|and|to|is|was|at|with|please|ok';
const tidy=v=>v.replace(/\s+/g,' ').trim().replace(new RegExp('^(?:(?:'+STOPW+')\\b[\\s,.;:]*)+','i'),'').replace(new RegExp('(?:[\\s,.;:]+(?:'+STOPW+')\\b)+[\\s,.;:]*$','i'),'').replace(/[\s,.;:]+$/,'').trim();

/* ---------- generic "keyword + value" form filler ---------- */
const K=(...parts)=>parts.join('|').split('|').filter(Boolean);
function keywordHits(text,schema){
  const hits=[];
  schema.forEach((f,fi)=>(f.keys||[]).forEach(a=>{
    const re=new RegExp(LB+escRe(a).replace(/\s+/g,'\\s+')+(/^[a-z\s]+$/i.test(a)?'(?![\\p{L}\\p{M}\\p{N}])':''),'giu');
    for(const m of text.matchAll(re))hits.push({fi,s:m.index,e:m.index+m[0].length,len:m[0].length});
  }));
  hits.sort((a,b)=>b.len-a.len||a.s-b.s);
  const kept=[];
  for(const h of hits)if(!kept.some(u=>h.s<u.e&&h.e>u.s))kept.push(h);
  return kept.sort((a,b)=>a.s-b.s);
}
function fillSchema(root,schema,raw){
  const t=normMonths(joinSpokenDigits(raw)),hits=keywordHits(t,schema),filled=new Map(),failed=new Set();
  let leftover=hits.length?t.slice(0,hits[0].s):t;
  hits.forEach((h,i)=>{
    if(filled.has(h.fi))return;
    const seg=cleanSeg(t.slice(h.e,i+1<hits.length?hits[i+1].s:t.length));
    const res=seg?setField(root,schema[h.fi],seg):null;
    if(res!==null)filled.set(h.fi,res);else failed.add(h.fi);
  });
  const cut=(s,e)=>{leftover=leftover.slice(0,s)+' '+leftover.slice(e)};
  schema.forEach((f,fi)=>{            /* inference for things said without a field name */
    if(filled.has(fi)||f.primary&&f.kind==='text')return;
    const el=root.querySelector(f.sel);if(!el)return;
    let val=null,m;
    if(f.kind==='phone'&&(m=leftover.match(/\+?\d{9,}/))){val=m[0];cut(m.index,m.index+m[0].length)}
    else if(f.kind==='code'&&f.infer&&(m=leftover.match(/\d{8,}/))){val=m[0];cut(m.index,m.index+m[0].length)}
    else if(f.kind==='email'&&(m=leftover.match(/[^\s@]+@[^\s@]+\.[^\s@]+/))){val=m[0];cut(m.index,m.index+m[0].length)}
    else if(f.kind==='date'&&f.infer!==false&&(m=detectDate(leftover))){val=m.iso;cut(m.s,m.e)}
    else if(f.kind==='month'&&(m=detectMonth(leftover))){val=m.iso;cut(m.s,m.e)}
    else if(f.kind==='select'&&(m=findOptionInText(el,leftover))){val=m.value;if(!f.keepWord)leftover=leftover.replace(new RegExp(escRe(m.hit),'iu'),' ')}
    else if(f.kind==='number'&&f.infer&&(m=findNumberRun(leftover))){val=String(m.value);cut(m.s,m.e)}
    if(val!==null){const r=setField(root,f,f.kind==='select'?val:val);if(r!==null){filled.set(fi,r);failed.delete(fi)}}
  });
  const primary=schema.findIndex((f,fi)=>f.primary&&!filled.has(fi));
  if(primary>=0){const txt=tidy(leftover);if(txt){const r=setField(root,schema[primary],txt);if(r!==null){filled.set(primary,r);failed.delete(primary)}}}
  return {filled:[...filled.keys()].map(i=>schema[i].label),failed:[...failed].map(i=>schema[i].label)};
}

/* ---------- schemas for each form ---------- */
const SCHEMAS={
  customer:[
    {sel:'[name=name]',kind:'text',primary:true,label:'Name',keys:K('customer name|full name|name|customer','வாடிக்கையாளர் பெயர்|பெயர்|பேர்|நேம்|வாடிக்கையாளர்','ගනුදෙනුකරුගේ නම|නම')},
    {sel:'[name=phone]',kind:'phone',label:'Phone',keys:K('phone number|mobile number|contact number|phone|mobile|contact','தொலைபேசி எண்|தொலைபேசி இலக்கம்|போன் நம்பர்|போன் எண்|மொபைல் நம்பர்|மொபைல் எண்|தொலைபேசி|கைபேசி|ஃபோன்|போன்|நம்பர்','දුරකථන අංකය|දුරකථන|ෆෝන්')},
    {sel:'[name=address]',kind:'text',label:'Address',keys:K('address','முகவரி|அட்ரஸ்','ලිපිනය|ඇඩ්‍රස්')},
    {sel:'[name=notes]',kind:'area',label:'Notes',keys:K('notes|note|remarks|remark','குறிப்புகள்|குறிப்பு|நோட்ஸ்','සටහන්|සටහන')}],
  product:[
    {sel:'[name=name]',kind:'text',primary:true,label:'Name',keys:K('product name|item name|name','பொருளின் பெயர்|பொருள் பெயர்|பெயர்','භාණ්ඩයේ නම|නම')},
    {sel:'[name=sku]',kind:'code',infer:true,label:'Barcode',keys:K('barcode|bar code|sku|code','பார்கோடு|பார் கோடு|குறியீடு','තීරු කේතය|බාර්කෝඩ්')},
    {sel:'[name=price]',kind:'number',label:'Selling price',keys:K('selling price|sell price|price|rate','விற்பனை விலை|விலை|ரேட்|பிரைஸ்','විකුණුම් මිල|මිල')},
    {sel:'[name=cost]',kind:'number',label:'Cost price',keys:K('cost price|buying price|purchase price|cost','கொள்வனவு விலை|கொள்முதல் விலை|அடக்க விலை|காஸ்ட்','පිරිවැය මිල|පිරිවැය')},
    {sel:'[name=stock]',kind:'number',label:'Stock',keys:K('stock quantity|stock|quantity|qty|units','இருப்பு|ஸ்டாக்|எண்ணிக்கை|அளவு','තොගය|ප්‍රමාණය')},
    {sel:'[name=category]',kind:'text',label:'Category',keys:K('category|type','வகை|கேட்டகரி','වර්ගය')},
    {sel:'[name=expiry]',kind:'date',infer:false,label:'Expiry date',keys:K('expiry date|expiry|expires|expire|expiration','காலாவதி தேதி|காலாவதி','කල් ඉකුත්වන දිනය|කල් ඉකුත්')}],
  payment:[
    {sel:'[name=amount]',kind:'number',infer:true,label:'Amount',keys:K('amount|paid|received','தொகை|பெற்றது','මුදල')},
    {sel:'[name=method]',kind:'select',label:'Payment method',keys:K('payment method|method|mode','கட்டண முறை|முறை','ගෙවීම් ක්‍රමය|ක්‍රමය')}],
  expense:[
    {sel:'[name=date]',kind:'date',label:'Date',keys:K('date','தேதி','දිනය')},
    {sel:'[name=category]',kind:'select',keepWord:true,label:'Category',keys:K('category|type','வகை|கேட்டகரி','වර්ගය')},
    {sel:'[name=amount]',kind:'number',infer:true,label:'Amount',keys:K('amount','தொகை|அமவுண்ட்','මුදල')},
    {sel:'[name=method]',kind:'select',label:'Payment method',keys:K('payment method|paid by|paid via|method|mode','கட்டண முறை|முறை','ගෙවීම් ක්‍රමය|ක්‍රමය')},
    {sel:'[name=description]',kind:'text',primary:true,label:'Description',keys:K('description|details|paid to','விவரம்|யாருக்கு','විස්තරය')},
    {sel:'[name=notes]',kind:'area',label:'Notes',keys:K('notes|note|remarks|remark','குறிப்புகள்|குறிப்பு|நோட்ஸ்','සටහන්|සටහන')}],
  stock:[{sel:'[name=qty]',kind:'number',infer:true,label:'Quantity to add',keys:K('quantity|qty|amount|add','அளவு|சேர்','ප්‍රමාණය|එක් කරන්න')}],
  profile:[
    {sel:'[name=ownerName]',kind:'text',primary:true,label:'Owner name',keys:K('owner name|my name|name','உரிமையாளர் பெயர்|என் பெயர்|பெயர்','හිමිකරුගේ නම|නම')},
    {sel:'[name=shopName]',kind:'text',label:'Shop name',keys:K('shop name|store name','கடை பெயர்|கடையின் பெயர்','වෙළඳසැලේ නම')},
    {sel:'[name=ownerPhone]',kind:'phone',label:'Phone',keys:K('phone number|mobile number|phone|mobile','தொலைபேசி எண்|தொலைபேசி|கைபேசி','දුරකථන අංකය|දුරකථන')},
    {sel:'[name=ownerEmail]',kind:'email',label:'Email',keys:K('email address|email|e-mail|mail','மின்னஞ்சல்','විද්‍යුත් තැපෑල')},
    {sel:'[name=shopAddress]',kind:'area',label:'Shop address',keys:K('shop address|store address|address','கடை முகவரி|முகவரி','වෙළඳසැලේ ලිපිනය|ලිපිනය')}],
  scanner:[{sel:'#scanPageInput',kind:'code',infer:true,primary:true,label:'Barcode',keys:[]}]
};

/* ---------- Sales form: customer + several products + payment in one sentence ---------- */
function voiceFillSale(raw,ctx){
  const root=ctx.root,done=[],miss=[];
  let t=normMonths(joinSpokenDigits(raw));
  let pay=/partial|part payment|advance|பகுதி|අර්ධ/i.test(t)?'Partial':/credit|on account|pay later|கடன்|ණය/i.test(t)?'Credit':/\bcash\b|பணம்|காசு|මුදල්/i.test(t)?'Cash':'';
  const cutT=(s,e)=>{t=t.slice(0,s)+' '+t.slice(e)};
  /* due date */
  let due='',m=t.match(/(?:due(?: date)?|pay(?:ment)? date|கடன் தேதி|செலுத்த வேண்டிய தேதி|காலக்கெடு|ගෙවිය යුතු දිනය)\s*(?:on|is)?\s*([\s\S]*)$/i);
  if(m){const base=m.index+m[0].length-m[1].length,dd=detectDate(m[1]);if(dd){due=dd.iso;cutT(m.index,base+dd.e)}}
  if(due&&!pay)pay='Credit';
  /* amount paid */
  let paid=null;
  m=t.match(/\b(?:paid|pay|paying|advance|received)\b|செலுத்தியது|செலுத்தினார்|கொடுத்தார்|ගෙව්වා|ගෙවූ/i);
  if(m){const after=t.slice(m.index+m[0].length),run=findNumberRun(after);if(run&&run.s<=14){paid=run.value;cutT(m.index,m.index+m[0].length+run.e)}}
  /* phone */
  let phone='';m=t.match(/\+?\d{9,}/);if(m){phone=m[0];cutT(m.index,m.index+m[0].length)}
  /* products */
  const ct=cleanText(t),firstWords={};
  ctx.products.forEach(p=>{const w=cleanText(p.name).split(' ')[0];firstWords[w]=(firstWords[w]||0)+1});
  let mentions=[];
  ctx.products.forEach(p=>{
    const name=cleanText(p.name);if(!name)return;
    let idx=ct.indexOf(name),len=name.length;
    if(idx<0){const w=name.split(' ')[0],min=/^[a-z]+$/.test(w)?4:3;if(w.length>=min&&firstWords[w]===1){const mm=ct.match(new RegExp(LB+escRe(w),'u'));if(mm){idx=mm.index;len=w.length}}}
    if(idx>=0)mentions.push({p,idx,len});
  });
  mentions.sort((a,b)=>a.idx-b.idx||b.len-a.len);
  mentions=mentions.filter((x,i)=>!mentions.slice(0,i).some(y=>x.idx<y.idx+y.len&&x.idx+x.len>y.idx));
  const FA=new Set(['quantity','qty','x','of','nos','no','pieces','piece','packets','packet','units','unit','kg','கிலோ','எண்ணிக்கை','அளவு','ප්‍රමාණය']);
  const FB=new Set(['x','of','nos','pieces','piece','packets','units','quantity','qty']);
  const before=i=>trailingNumber(ct.slice(i?mentions[i-1].idx+mentions[i-1].len:0,mentions[i].idx),FB);
  const after=i=>leadingNumber(ct.slice(mentions[i].idx+mentions[i].len,i+1<mentions.length?mentions[i+1].idx:ct.length),FA);
  const qtyFirst=mentions.length>0&&before(0)!==null;
  let added=0;
  mentions.forEach((mn,i)=>{
    let q=qtyFirst?(before(i)??(i===mentions.length-1?after(i):null)):(after(i)??(i===0?before(i):null));
    q=Math.floor(Number(q));if(!(q>=1))q=1;
    if(ctx.addLine(mn.p,q))added++;
  });
  if(added)done.push('Products');else miss.push('Products');
  if(paid!==null&&(!pay||pay==='Credit'))pay=paid>=ctx.total()?'Cash':'Partial';
  let rest=ct;[...mentions].reverse().forEach(mn=>{rest=rest.slice(0,mn.idx)+' '.repeat(mn.len)+rest.slice(mn.idx+mn.len)});
  /* customer */
  const sel=root.querySelector('#saleCustomer'),digits=s=>String(s||'').replace(/\D/g,'').replace(/^0+/,'');
  let cust=phone?ctx.customers.find(c=>digits(c.phone)===digits(phone)):null;
  if(!cust)cust=ctx.customers.filter(c=>{const n=cleanText(c.name);return n&&new RegExp(LB+escRe(n),'u').test(rest)}).sort((a,b)=>b.name.length-a.name.length)[0]||null;
  if(cust){sel.value=cust.id;sel.dispatchEvent(new Event('change',{bubbles:true}));done.push('Customer')}
  else{
    const STOP=new Set(['phone','mobile','number','product','item','items','cash','credit','partial','paid','pay','due','quantity','qty','and','with','advance','received']);
    const nm=rest.match(/(?:new customer|customer|name|பெயர்|வாடிக்கையாளர்|නම|ගනුදෙනුකරු)\s+([\p{L}\p{M}]+(?:\s+[\p{L}\p{M}]+){0,2})/iu);
    let name='';if(nm){const ws=[];for(const w of nm[1].split(' ')){if(STOP.has(w))break;ws.push(w)}name=ws.join(' ')}
    if(name){
      sel.value='__new__';sel.dispatchEvent(new Event('change',{bubbles:true}));
      root.querySelector('#newCustomerName').value=name.replace(/(^|\s)\p{L}/gu,c=>c.toUpperCase());
      if(phone){root.querySelector('#newCustomerPhone').value=phone;done.push('Customer')}else{done.push('Name');miss.push('Phone')}
    }else if(pay==='Credit'||pay==='Partial')miss.push('Customer');
  }
  /* payment */
  if(pay){const ps=root.querySelector('#paymentType');ps.value=pay;ps.dispatchEvent(new Event('change',{bubbles:true}));done.push('Payment type')}
  if(paid!==null){const pi=root.querySelector('#salePaid');pi.value=paid;pi.dispatchEvent(new Event('input',{bubbles:true}));done.push('Amount paid')}
  if(due){const di=root.querySelector('#saleDueDate');if(di){di.value=due;done.push('Due date')}}
  return {filled:done,failed:miss};
}

/* ---------- Expenses page filter bar by voice ---------- */
function voiceFillExpFilter(raw){
  const t=normMonths(raw),done=[],miss=[];let rest=t,m;
  if(/all time|all months|எல்லா காலம்|සියලු කාලය/i.test(t)){expenseFilter.month='';done.push('Month')}
  else if(m=detectMonth(t)){expenseFilter.month=m.iso;rest=t.slice(0,m.s)+' '+t.slice(m.e);done.push('Month')}
  const sel=$('#expCategory');
  if(/all categories|all category|எல்லா வகை|සියලු වර්ග/i.test(t)){expenseFilter.category='';done.push('Category')}
  else if(sel&&(m=findOptionInText(sel,rest))){expenseFilter.category=sel.options[m.index].value;done.push('Category')}
  if(!done.length)miss.push('Month','Category');
  else render();
  return {filled:done,failed:miss};
}

/* labels in the "Filled / Could not find" messages are translated here, not in the global phrase list (short words would clash with other text) */
const VL={
ta:{'Name':'பெயர்','Phone':'தொலைபேசி','Address':'முகவரி','Notes':'குறிப்புகள்','Barcode':'பார்கோடு','Selling price':'விற்பனை விலை','Cost price':'கொள்வனவு விலை','Stock':'இருப்பு','Category':'வகை','Expiry date':'காலாவதி தேதி','Amount':'தொகை','Payment method':'கட்டண முறை','Date':'தேதி','Description':'விவரம்','Quantity to add':'சேர்க்க வேண்டிய அளவு','Owner name':'உரிமையாளர் பெயர்','Shop name':'கடை பெயர்','Email':'மின்னஞ்சல்','Shop address':'கடை முகவரி','Products':'பொருட்கள்','Customer':'வாடிக்கையாளர்','Payment type':'கட்டண வகை','Amount paid':'செலுத்திய தொகை','Due date':'செலுத்த வேண்டிய தேதி','Month':'மாதம்','Customer details':'வாடிக்கையாளர் விவரங்கள்','Product details':'பொருள் விவரங்கள்','Sale':'விற்பனை','Customer payment':'வாடிக்கையாளர் கட்டணம்','Expense':'செலவு','Add stock':'இருப்பைச் சேர்','Owner profile':'உரிமையாளர் விவரம்','Expense filters':'செலவு வடிப்பான்கள்'},
si:{'Name':'නම','Phone':'දුරකථන','Address':'ලිපිනය','Notes':'සටහන්','Barcode':'තීරු කේතය','Selling price':'විකුණුම් මිල','Cost price':'පිරිවැය මිල','Stock':'තොගය','Category':'වර්ගය','Expiry date':'කල් ඉකුත්වන දිනය','Amount':'මුදල','Payment method':'ගෙවීම් ක්‍රමය','Date':'දිනය','Description':'විස්තරය','Quantity to add':'එක් කළ යුතු ප්‍රමාණය','Owner name':'හිමිකරුගේ නම','Shop name':'වෙළඳසැලේ නම','Email':'විද්‍යුත් තැපෑල','Shop address':'වෙළඳසැලේ ලිපිනය','Products':'භාණ්ඩ','Customer':'ගනුදෙනුකරු','Payment type':'ගෙවීම් වර්ගය','Amount paid':'ගෙවූ මුදල','Due date':'ගෙවිය යුතු දිනය','Month':'මාසය','Customer details':'ගනුදෙනුකරු විස්තර','Product details':'භාණ්ඩ විස්තර','Sale':'විකුණුම','Customer payment':'ගනුදෙනුකරු ගෙවීම','Expense':'වියදම','Add stock':'තොගය එක් කරන්න','Owner profile':'හිමිකරුගේ පැතිකඩ','Expense filters':'වියදම් පෙරහන්'}
};
const vl=l=>(VL[appLanguage]||{})[l]||l;

/* ---------- hints, banners, listening panel ---------- */
const HINTS={
  customer:{en:'Example: “Name Kumar, phone 0771234567, address Vavuniya”',ta:'எடுத்துக்காட்டு: “பெயர் குமார், தொலைபேசி 0771234567, முகவரி வவுனியா”',si:'උදාහරණය: “නම කුමාර්, දුරකථන 0771234567, ලිපිනය වව්නියාව”'},
  product:{en:'Example: “Name Tea Powder, barcode 4006381333931, price 250, cost 200, stock 12, category Grocery”',ta:'எடுத்துக்காட்டு: “பெயர் Tea Powder, பார்கோடு 4006381333931, விலை 250, கொள்வனவு விலை 200, இருப்பு 12, வகை Grocery”',si:'උදාහරණය: “නම Tea Powder, තීරු කේතය 4006381333931, මිල 250, පිරිවැය 200, තොගය 12, වර්ගය Grocery”'},
  sale:{en:'Example: “Customer Kumar, 2 Milk Packet, 3 Sugar, credit, paid 500, due 25 December”. New customer: “New customer Ravi phone 0765555555”',ta:'எடுத்துக்காட்டு: “வாடிக்கையாளர் குமார், 2 Milk Packet, 3 Sugar, கடன், செலுத்தியது 500, காலக்கெடு 25 டிசம்பர்”',si:'උදාහරණය: “ගනුදෙනුකරු කුමාර්, 2 Milk Packet, 3 Sugar, ණය, ගෙව්වා 500, ගෙවිය යුතු දිනය 25 දෙසැම්බර්”'},
  payment:{en:'Example: “Amount 500, method cash” (or just “500 cash”)',ta:'எடுத்துக்காட்டு: “தொகை 500, முறை Cash” (அல்லது “500 Cash”)',si:'උදාහරණය: “මුදල 500, ක්‍රමය Cash” (හෝ “500 Cash”)'},
  expense:{en:'Example: “Electricity 3500 cash yesterday” or “Category rent, amount 50000, method bank transfer, notes December rent”',ta:'எடுத்துக்காட்டு: “மின்சாரம் 3500 பணம் நேற்று” அல்லது “வகை வாடகை, தொகை 50000, முறை Bank transfer”',si:'උදාහරණය: “විදුලිය 3500 මුදල් ඊයේ” හෝ “වර්ගය කුලිය, මුදල 50000”'},
  stock:{en:'Example: “Add 20”',ta:'எடுத்துக்காட்டு: “20 சேர்”',si:'උදාහරණය: “20 එක් කරන්න”'},
  profile:{en:'Example: “Owner name Ravi, shop name Ravi Stores, phone 0771234567, email ravi at gmail dot com, shop address Main Street Vavuniya”',ta:'எடுத்துக்காட்டு: “உரிமையாளர் பெயர் ரவி, கடை பெயர் ரவி ஸ்டோர்ஸ், தொலைபேசி 0771234567, முகவரி மெயின் ரோடு வவுனியா”',si:'උදාහරණය: “හිමිකරුගේ නම රවි, වෙළඳසැලේ නම රවි ස්ටෝර්ස්, දුරකථන 0771234567”'},
  scanner:{en:'Say the barcode digits, e.g. “four zero zero six three eight one three three three nine three one”',ta:'பார்கோடு இலக்கங்களைச் சொல்லுங்கள், எ.கா. “4006381333931”',si:'තීරු කේත ඉලක්කම් කියන්න, උදා: “4006381333931”'},
  expfilter:{en:'Example: “December 2026 rent”, “last month”, “all time electricity”',ta:'எடுத்துக்காட்டு: “டிசம்பர் 2026 வாடகை”, “இந்த மாதம்”, “எல்லா காலம்”',si:'උදාහරණය: “දෙසැම්බර් 2026 කුලිය”, “මෙම මාසය”'}
};
const vhint=h=>h[appLanguage]||h.en;
const bannerHtml=(hint,attrs='')=>`<div class="voice-banner"><button type="button" class="voice-big" ${attrs}>${MIC_SVG}<span>Speak to fill</span></button><div class="voice-banner-text"><b>Tap the mic and say all the details in one go.</b><small>${esc(vhint(hint))}</small></div></div>`;
/* one mic at the top of a pop-up form */
function setVoiceForm(cfg){
  const body=$('#modalBody');if(!body)return;
  body.querySelector('.voice-banner')?.remove();
  const holder=document.createElement('div');holder.innerHTML=bannerHtml(cfg.hint);
  const banner=holder.firstElementChild;body.prepend(banner);translateCurrent(banner);
  const btn=banner.querySelector('.voice-big');
  btn.onclick=()=>startVoice(btn,cfg.label,text=>runVoiceForm(cfg,body,text));
}
function runVoiceForm(cfg,root,text){
  const r=cfg.custom?cfg.custom(text,root):fillSchema(root,cfg.schema,text);
  voiceSummary(r);
  if(!r.filled.length)toast('Heard: “'+text+'”');
  if(r.filled.length&&cfg.after)cfg.after(root);
}
function voiceSummary({filled,failed}){
  if(filled.length)toast('🎤 Filled: '+filled.map(vl).join(', '));
  if(failed.length)toast('Could not find: '+failed.map(vl).join(', '));
  if(!filled.length&&!failed.length)toast('Nothing could be filled. Please say the field names with their values.');
}
const PAGE_VOICE={
  scanner:{label:'Barcode',schema:SCHEMAS.scanner,after:root=>root.querySelector('#scanPageInput').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}))},
  expfilter:{label:'Expense filters',custom:voiceFillExpFilter}
};
/* "By voice" quick buttons on list pages: open the form and start listening straight away */
async function voiceNew(kind){
  const open={sale:()=>newSale(),customer:()=>addCustomer(),product:()=>addProduct(),expense:()=>expenseModal()}[kind];
  if(!open)return;
  await open();await new Promise(r=>setTimeout(r,120));
  $('#modalBody .voice-big')?.click();
}

function ensureVoiceSheet(){
  if($('#voiceSheet'))return;
  const el=document.createElement('div');el.id='voiceSheet';el.className='voice-sheet';
  el.innerHTML=`<div class="voice-card" role="dialog" aria-live="polite"><div class="voice-top"><span class="voice-pulse">${MIC_SVG}</span><div class="voice-text"><b id="voiceState">Listening… speak now</b><small id="voiceFor"></small><div id="voiceHeard" class="voice-heard"></div></div></div><div class="voice-langs" aria-label="Voice language"><button type="button" data-vl="en">English</button><button type="button" data-vl="ta">தமிழ்</button><button type="button" data-vl="si">සිංහල</button></div><div class="voice-actions"><button type="button" class="btn ghost small" id="voiceCancel">Cancel</button><button type="button" class="btn small" id="voiceStop">Done</button></div></div>`;
  document.body.append(el);translateCurrent(el);
  $('#voiceCancel').onclick=()=>endVoice(true);$('#voiceStop').onclick=()=>endVoice(false);
  el.querySelectorAll('[data-vl]').forEach(b=>b.onclick=()=>{
    Voice.langKey=b.dataset.vl;localStorage.setItem('srg-voice-lang',Voice.langKey);updateVoiceLangChips();
    const s=Voice.sess;if(s){const {btn,label,onText}=s;endVoice(true);setTimeout(()=>startVoice(btn,label,onText),350)}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&Voice.sess)endVoice(true)});
}
function updateVoiceLangChips(){const cur=Voice.langKey||appLanguage;document.querySelectorAll('#voiceSheet [data-vl]').forEach(b=>b.classList.toggle('active',b.dataset.vl===cur))}
function setVoiceHeard(t){const h=$('#voiceHeard');if(h)h.textContent=t?'“'+t+'”':''}
function showVoiceSheet(label){
  ensureVoiceSheet();
  setScannerText('#voiceState','Listening… speak now');
  const f=$('#voiceFor');f.textContent=label?'Speaking into: '+vl(label):'';translateCurrent(f);
  setVoiceHeard('');updateVoiceLangChips();$('#voiceSheet').classList.add('show');
}
function hideVoiceSheet(){$('#voiceSheet')?.classList.remove('show')}
function voiceErrorMessage(err){
  return err==='not-allowed'||err==='service-not-allowed'?'Microphone permission was denied. Allow microphone access in the browser settings.'
    :err==='audio-capture'?'No microphone was found on this device.'
    :err==='network'?'Voice input needs an internet connection.'
    :'Voice input failed. Please try again.';
}
function endVoice(cancel){
  const s=Voice.sess;if(!s)return;
  s.cancelled=!!cancel;
  if(cancel){clearTimeout(s.t1);clearTimeout(s.t2);try{s.rec.abort()}catch{}s.btn.classList.remove('listening');Voice.sess=null;hideVoiceSheet();return}
  try{s.rec.stop()}catch{}
  clearTimeout(s.t1);clearTimeout(s.t2);s.t2=setTimeout(()=>s.finish&&s.finish(),1200);   /* if the browser never reports "end", finish anyway */
}
function startVoice(btn,label,onText){
  if(!SpeechRec){toast('Voice input is not supported in this browser. Please use Google Chrome or Microsoft Edge.');return}
  if(Voice.sess)endVoice(true);
  const rec=new SpeechRec(),s={rec,btn,label,onText,cancelled:false,heard:'',err:'',done:false};
  Voice.sess=s;
  rec.lang=voiceLangCode();rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;   /* continuous: a pause between fields does not cut you off */
  /* finish exactly once: whatever was heard is used, even if the browser reports an error or never says "end" */
  const finish=()=>{
    if(s.done)return;s.done=true;clearTimeout(s.t1);clearTimeout(s.t2);
    btn.classList.remove('listening');
    if(Voice.sess===s){Voice.sess=null;hideVoiceSheet()}
    try{rec.abort()}catch{}
    if(s.cancelled)return;
    if(!s.heard){toast(s.err&&s.err!=='no-speech'&&s.err!=='aborted'?voiceErrorMessage(s.err):'Did not hear anything. Please try again.');return}
    try{onText(s.heard)}catch(e){console.error(e);toast('Voice input failed. Please try again.')}
  };
  s.finish=finish;
  rec.onresult=ev=>{
    const segs=[];for(let i=0;i<ev.results.length;i++)segs.push({t:String(ev.results[i][0].transcript||'').trim(),f:!!ev.results[i].isFinal});
    let acc='';   /* some phones repeat the whole sentence in every result: keep only the longest growing version */
    for(const g of segs){if(!g.t)continue;acc=acc&&g.t.toLowerCase().startsWith(acc.toLowerCase())?g.t:(acc?acc+' '+g.t:g.t)}
    s.heard=acc;setVoiceHeard(acc);
    clearTimeout(s.t1);const last=segs[segs.length-1];
    s.t1=setTimeout(()=>{try{rec.stop()}catch{}s.t2=setTimeout(finish,1200)},last&&last.f?2000:2600);   /* stop after a short silence */
  };
  rec.onerror=ev=>{s.err=ev.error||'error'};
  rec.onend=finish;
  showVoiceSheet(label);
  try{rec.start();btn.classList.add('listening')}catch(e){Voice.sess=null;hideVoiceSheet();toast('Voice input failed. Please try again.')}
}

Object.assign(TA,{
'Amount received from customer (Rs.)':'வாடிக்கையாளரிடம் பெற்ற தொகை (ரூ.)','Amount paid now (Rs.)':'இப்போது செலுத்திய தொகை (ரூ.)','Leave empty if exact amount':'சரியான தொகையெனில் காலியாக விடவும்','Bill total':'பில் மொத்தம்','Amount received':'பெற்ற தொகை','Balance to return':'திருப்பிக் கொடுக்க வேண்டிய மீதி','Still to pay':'இன்னும் செலுத்த வேண்டியது','Paid now':'இப்போது செலுத்தியது','Balance due':'மீதித் தொகை','Cash received is less than the bill total. Choose Partial or Credit for the remaining amount.':'பெற்ற பணம் பில் மொத்தத்தை விடக் குறைவு. மீதிக்கு Partial அல்லது Credit தேர்வு செய்யவும்.',
'Heard:':'கேட்டது:','Speak to fill':'பேசி நிரப்பு','Tap the mic and say all the details in one go.':'மைக்கைத் தட்டி, எல்லா விவரங்களையும் ஒரே முறையில் சொல்லுங்கள்.','Voice sale':'குரல் விற்பனை','By voice':'குரல் மூலம்','Voice language':'குரல் மொழி',
'Listening… speak now':'கேட்கிறது… இப்போது பேசுங்கள்','Speaking into:':'இதில் பேசுகிறீர்கள்:','Filled:':'நிரப்பப்பட்டது:','Could not find:':'கண்டறிய முடியவில்லை:',
'Nothing could be filled. Please say the field names with their values.':'எதையும் நிரப்ப முடியவில்லை. புலத்தின் பெயருடன் மதிப்பையும் சொல்லுங்கள்.',
'Voice input is not supported in this browser. Please use Google Chrome or Microsoft Edge.':'இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. Google Chrome அல்லது Microsoft Edge பயன்படுத்தவும்.',
'Microphone permission was denied. Allow microphone access in the browser settings.':'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் மைக்ரோஃபோனை அனுமதிக்கவும்.',
'No microphone was found on this device.':'இந்தச் சாதனத்தில் மைக்ரோஃபோன் இல்லை.','Voice input needs an internet connection.':'குரல் உள்ளீட்டிற்கு இணைய இணைப்பு தேவை.','Voice input failed. Please try again.':'குரல் உள்ளீடு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.','Did not hear anything. Please try again.':'எதுவும் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
});
Object.assign(SI,{
'Amount received from customer (Rs.)':'ගනුදෙනුකරුගෙන් ලැබූ මුදල (රු.)','Amount paid now (Rs.)':'දැන් ගෙවූ මුදල (රු.)','Leave empty if exact amount':'නිවැරදි මුදල නම් හිස්ව තබන්න','Bill total':'බිල්පත් එකතුව','Amount received':'ලැබුණු මුදල','Balance to return':'ආපසු දිය යුතු ඉතිරිය','Still to pay':'තවම ගෙවිය යුතු','Paid now':'දැන් ගෙවූ','Balance due':'ඉතිරි මුදල','Cash received is less than the bill total. Choose Partial or Credit for the remaining amount.':'ලැබුණු මුදල බිල්පත් එකතුවට වඩා අඩුයි. ඉතිරියට Partial හෝ Credit තෝරන්න.',
'Heard:':'ඇසුණේ:','Speak to fill':'කතා කර පුරවන්න','Tap the mic and say all the details in one go.':'මයික් එක ඔබා, සියලු විස්තර එකවර කියන්න.','Voice sale':'හඬ විකුණුම','By voice':'හඬින්','Voice language':'හඬ භාෂාව',
'Listening… speak now':'සවන් දෙමින්… දැන් කතා කරන්න','Speaking into:':'කතා කරන්නේ:','Filled:':'පුරවන ලදී:','Could not find:':'සොයාගත නොහැකි විය:',
'Nothing could be filled. Please say the field names with their values.':'කිසිවක් පුරවා ගැනීමට නොහැකි විය. ක්ෂේත්‍රයේ නම සහ අගය කියන්න.',
'Voice input is not supported in this browser. Please use Google Chrome or Microsoft Edge.':'මෙම බ්‍රවුසරයේ හඬ ඇතුළත් කිරීම සහාය නොදක්වයි. Google Chrome හෝ Microsoft Edge භාවිතා කරන්න.',
'Microphone permission was denied. Allow microphone access in the browser settings.':'මයික්‍රොෆෝන් අවසරය ප්‍රතික්ෂේප විය. බ්‍රවුසර සැකසුම්වල අවසර දෙන්න.',
'No microphone was found on this device.':'මෙම උපාංගයේ මයික්‍රොෆෝනයක් හමු නොවීය.','Voice input needs an internet connection.':'හඬ ඇතුළත් කිරීමට අන්තර්ජාල සම්බන්ධතාවක් අවශ්‍යයි.','Voice input failed. Please try again.':'හඬ ඇතුළත් කිරීම අසාර්ථක විය. නැවත උත්සාහ කරන්න.','Did not hear anything. Please try again.':'කිසිවක් ඇසුණේ නැත. නැවත උත්සාහ කරන්න.',
});


init();
