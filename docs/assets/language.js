/* Built-in site language switcher: no external translation service */
(()=> {
 const KEY='vivobook-site-language';
 const dictionaries={
 'en':{
 '项目首页':'Home','EFI 下载':'EFI Download','版本与更新':'Changelog','完整指南':'Installation Guide','常见问题':'FAQ','鸣谢与联系':'Acknowledgements & Contact','GitHub':'GitHub',
 '跟随系统':'Follow system','浅色模式':'Light mode','深色模式':'Dark mode','自动':'Auto','切换主题模式':'Toggle theme','选择网站语言':'Select language',
 '把 macOS 带到 VivoBook。为 FL8700JP / X509JP 打造的 EFI 配置、硬件适配记录与安装资源。':'Bring macOS to VivoBook. EFI configuration, hardware compatibility notes, and installation resources for FL8700JP / X509JP.',
 '获取 EFI 下载 ↗':'Download EFI ↗','查看完整安装指南':'View installation guide','选择你的 macOS 版本':'Choose your macOS version','全部版本与更新记录 ↗':'All releases and changelog ↗',
 '适用于 Catalina 与 Big Sur 的 EFI 配置包。':'EFI package for Catalina and Big Sur.','Monterey 专用 EFI 配置包。':'EFI package for Monterey.','适用于 Ventura 与 Sonoma 的配置包。':'EFI package for Ventura and Sonoma.','Sequoia 对应 EFI 配置包。':'EFI package for Sequoia.','面向 macOS 26 的 EFI 配置包。':'EFI package for macOS 26.',
 '安装与排障手册':'Installation & Troubleshooting Manual','查看 BIOS、ACPI、EDID、安装步骤和问题处理。':'BIOS, ACPI, EDID, installation steps, and troubleshooting.','打开完整指南 ↗':'Open full guide ↗','下载 EFI ↗':'Download EFI ↗',
 '硬件兼容性一览':'Hardware Compatibility','查看详细说明 ↗':'View details ↗','组件':'Component','设备':'Device','状态':'Status','备注':'Notes','可用':'Working','部分可用':'Partially working','不支持':'Not supported','已知问题':'Known issue',
 '状态为当前项目记录，具体表现可能因 macOS 版本、驱动版本和硬件批次而异。':'Status reflects current project testing; results may vary by macOS version, driver version, and hardware revision.',
 '下载、安装与问题解答，一处查阅':'Downloads, installation, and answers in one place','设备规格':'Device Specifications','查看 CPU、核显、独显、音频、无线网卡与触控板等设备信息。':'View CPU, integrated and discrete graphics, audio, wireless, trackpad, and other hardware details.',
 '安装流程':'Installation Process','从 BIOS 设置、EFI 准备、ACPI / EDID 检查到安装后迁移。':'From BIOS setup and EFI preparation to ACPI / EDID checks and post-install migration.',
 '常见问题':'FAQ','整理 48 个常见问题，分为安装与启动、硬件与功能、配置与维护三类，支持关键词搜索与分类查阅。':'Browse 48 FAQs across installation and boot, hardware and features, and configuration and maintenance, with keyword search and category filters.',
 '浏览常见问题 ↗':'Browse FAQs ↗','进入完整文档中心 ↗':'Open documentation ↗','查看全部常见问题':'View all FAQs','提交问题反馈':'Report an issue',
 '安装、分区或升级前请备份数据与 EFI。Hackintosh 并非 Apple 官方支持方案；请使用合法获取的 macOS 安装资源，并自行生成和保管 SMBIOS 信息。':'Back up your data and EFI before installation, partitioning, or upgrades. Hackintosh is not supported by Apple. Use legally obtained macOS installation resources and generate and protect your own SMBIOS information.',
 'Maintained by':'Maintained by','GitHub Repository':'GitHub Repository','MIT License':'MIT License',
 'ENGINEERED FOR VIVOBOOK · POWERED BY OPENCORE':'MADE FOR VIVOBOOK · POWERED BY OPENCORE','DOWNLOAD CENTER':'DOWNLOAD CENTER','HARDWARE STATUS':'HARDWARE STATUS','PROJECT DETAILS':'PROJECT DETAILS',
 'Integrated Graphics':'Integrated Graphics','EFI packages':'EFI packages','Version 1.0.5':'Version 1.0.5',
 '鸣谢与联系':'Acknowledgements & Contact','鸣谢与联系.':'Acknowledgements & Contact.','感谢参与维护、测试、驱动开发，以及持续分享技术资料的开发者和开源社区。':'Thanks to the developers and open-source community for maintenance, testing, driver development, and sharing technical resources.',
 '项目团队':'Project Team','项目维护':'Project Maintainer','测试验证':'Testing & Validation','联系方式与反馈':'Contact & Feedback','项目邮箱':'Project Email','技术交流与问题反馈':'Technical discussion and issue reports',
 '语言切换':'Language','选择网站语言':'Select language','自动':'Auto','简体中文':'简体中文','繁體中文':'繁體中文','English':'English',
 '版本与更新记录.':'Version History.','这里记录项目各版本的功能变化、兼容性调整与问题修复。页面只展示更新日志，不提供版本下载。':'A record of feature changes, compatibility updates, and fixes across project releases. This page contains changelog entries only; downloads are not provided.',
 '共 20 个版本':'20 releases','最新版本 v2.6.1':'Latest: v2.6.1','VERSION HISTORY':'VERSION HISTORY',
 '完整安装与维护指南':'Installation & Maintenance Guide','常见问题.':'Frequently Asked Questions.','全部问题':'All questions','安装与启动':'Installation & Boot','硬件与功能':'Hardware & Features','配置与维护':'Configuration & Maintenance',
 '搜索问题，例如：黑屏、Wi-Fi、触控板、升级 macOS…':'Search: black screen, Wi-Fi, trackpad, macOS update…','点击问题展开解答':'Select a question to view the answer','仍未解决？提交反馈 ↗':'Still need help? Submit feedback ↗',
 '项目首页':'Home','获取 EFI 下载 ↗':'Get EFI ↗','查看完整安装指南':'View installation guide',
 '设备规格、BIOS 设置、EFI 准备、安装步骤、兼容性说明与故障排查。建议按目录顺序阅读，操作前先完成数据和 EFI 备份。':'Device specifications, BIOS settings, EFI preparation, installation steps, compatibility notes, and troubleshooting. Follow the sections in order and back up your data and EFI first.',
 '把 macOS 带到 VivoBook。为 FL8700JP / X509JP 打造的 EFI 配置、硬件适配记录与安装资源。':'Bring macOS to VivoBook. EFI configuration, hardware compatibility notes, and installation resources for FL8700JP / X509JP.',
 '感谢参与维护、测试、驱动开发，以及持续分享技术资料的开发者和开源社区。':'With appreciation to everyone maintaining, testing, developing drivers, and sharing technical resources.'
 }};
 const traditional={'项目':'項目','首页':'首頁','下载':'下載','版本':'版本','更新':'更新','完整':'完整','指南':'指南','常见':'常見','问题':'問題','鸣谢':'鳴謝','联系':'聯繫','感谢':'感謝','参与':'參與','维护':'維護','测试':'測試','驱动':'驅動','开发':'開發','以及':'以及','持续':'持續','分享':'分享','技术':'技術','资料':'資料','开发者':'開發者','开源':'開源','社区':'社區','团队':'團隊','邮箱':'郵箱','反馈':'反饋','语言':'語言','选择':'選擇','网站':'網站','简体中文':'簡體中文','自动':'自動','全部':'全部','安装':'安裝','启动':'啟動','硬件':'硬體','功能':'功能','配置':'配置','维护':'維護','搜索':'搜尋','例如':'例如','黑屏':'黑屏','触控板':'觸控板','升级':'升級','点击':'點擊','展开':'展開','解答':'解答','版本记录':'版本紀錄','更新记录':'更新紀錄','记录':'紀錄','页面':'頁面','显示':'顯示','下载':'下載','不提供':'不提供','获取':'取得','设备':'設備','规格':'規格','设置':'設定','准备':'準備','步骤':'步驟','说明':'說明','建议':'建議','顺序':'順序','阅读':'閱讀','操作':'操作','备份':'備份','数据':'資料','问题':'問題','项目':'專案','首页':'首頁','联系':'聯繫','鸣谢':'鳴謝','与':'與','为':'為','带':'帶','到':'到','这':'這','里':'裡','各':'各','个':'個','后':'後','务':'務','发':'發','现':'現','过':'過','应':'應','统':'統','体':'體','内':'內','开':'開','关':'關','时':'時','间':'間','电':'電','脑':'腦','显':'顯','示':'示','问':'問','题':'題','区':'區','别':'別','数':'數','据':'據','优':'優','化':'化','换':'換','繁':'繁','简':'簡','语':'語','种':'種','选':'選','择':'擇','项':'項','目':'目','联':'聯','谢':'謝'};
 function toTraditional(s){return Array.from(s).map(ch=>traditional[ch]||ch).join('')}
 function localizeChinese(value){
  const names=[
   [/OPENCORE PROJECT/g,'OPENCORE项目'],[/INTEL ICE LAKE/g,'英特尔冰湖平台'],[/ENGINEERED FOR VIVOBOOK/g,'专为华硕灵耀打造'],[/POWERED BY OPENCORE/g,'采用OPENCORE引导'],
   [/DOWNLOAD CENTER/g,'下载中心'],[/HARDWARE STATUS/g,'硬件状态'],[/PROJECT DETAILS/g,'项目详情'],[/VERSION HISTORY/g,'版本记录'],
   [/PROCESSOR/g,'处理器'],[/GRAPHICS/g,'图形处理器'],[/BOOTLOADER/g,'启动引导'],[/LATEST RELEASE/g,'最新版本'],[/LATEST/g,'最新'],[/DOCUMENTATION/g,'文档'],
   [/LEGACY/g,'旧版系统'],[/MONTEREY/g,'蒙特雷'],[/VENTURA/g,'文图拉'],[/SONOMA/g,'索诺玛'],[/SEQUOIA/g,'红杉'],[/TAHOE/g,'太浩'],
   [/Integrated Graphics/g,'集成显卡'],[/EFI packages/g,'EFI 配置包'],[/Version 1\\.0\\.5/g,'版本 1.0.5'],[/Ice Lake/g,'冰湖'],[/Core i7/g,'酷睿 i7'],[/Iris Plus/g,'锐炬 Plus'],[/OpenCore/g,'OpenCore'],
   [/Catalina/g,'卡特琳娜'],[/Big Sur/g,'大苏尔'],[/Monterey/g,'蒙特雷'],[/Ventura/g,'文图拉'],[/Sonoma/g,'索诺玛'],[/Sequoia/g,'红杉'],[/Tahoe/g,'太浩']
  ];
  for(const [pattern,label] of names)value=value.replace(pattern,label);
  return value;
 }
 function apply(lang){
  const dict=dictionaries[lang]||{};
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{const raw=n.nodeValue,trim=raw.trim();if(!trim)return;let value=trim;
   if(lang==='en')value=dict[trim]||trim;
   else {value=localizeChinese(trim);if(lang==='zh-TW')value=toTraditional(value);}
   if(value!==trim)n.nodeValue=raw.replace(trim,value);
  });
  document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>['placeholder','aria-label','title'].forEach(attr=>{const p=el.getAttribute(attr);if(!p)return;if(lang==='en'&&dict[p])el.setAttribute(attr,dict[p]);else if(lang==='zh-TW')el.setAttribute(attr,toTraditional(localizeChinese(p)));else if(lang==='zh-CN')el.setAttribute(attr,localizeChinese(p));}));
  document.documentElement.lang=lang;
 }
 const select=document.getElementById('site-language');if(!select)return;
 let pref='auto';try{pref=localStorage.getItem(KEY)||'auto'}catch(e){}
 const browser=(navigator.languages?.[0]||navigator.language||'zh-CN').toLowerCase();
 const resolve=v=>v==='auto'?(browser.startsWith('en')?'en':/zh-(tw|hk|mo)/.test(browser)?'zh-TW':'zh-CN'):v;
 const current=resolve(pref);select.value=pref;apply(current);
 select.addEventListener('change',()=>{pref=select.value;try{localStorage.setItem(KEY,pref)}catch(e){};location.reload()});
})();
