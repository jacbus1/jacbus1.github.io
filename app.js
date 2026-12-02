'use strict';
const $=s=>document.querySelector(s);
let language=document.documentElement.lang==='zh-Hant'?'zh':'en';
const zh={navWork:'精選作品',navAbout:'關於我',navExperience:'工作經驗',navToolkit:'能力與工具',location:'加拿大 · 大多倫多地區',discipline:'合規 / AML / 風險',heroTitle:'讓複雜問題<br><em>變得清晰可行。</em>',heroDescription:'我的專長是 Compliance／AML／Risk，尤其是加密貨幣及區塊鏈營運。我結合這些實務經驗、數據分析與實用 AI，建立更清晰的調查及工作流程。',explore:'探索我的作品',meet:'認識 Jacky',heroFoot:'把 Crypto 合規、AML 與風險專業，轉化為實用系統。',scroll:'向下探索',workEyebrow:'精選作品',workTitle:'把想法<em>變成作品。</em>',demoNote:'獨立示範作品。所有展示個案、交易和市場數據均為合成示例。',demoAlertCount:'50,000 筆示範警報',amlDescription:'本示例展示採用人工覆核（human-in-the-loop）的反洗錢系統。從警報分流到整理證據，系統旨在自動處理大部分例行調查工作。獲授權的覆核人員會評估證據，並就結案、上報及是否提交可疑交易報告（STR）作最終決定。',amlProjectContact:'如想了解工作流程的細節，歡迎透過 LinkedIn 聯絡我。',amlPoint1:'L1 分流與 L2 調查隊列',amlPoint2:'證據核實、處置理據與人工品質覆核',amlPoint3:'交易監察、分析及須經批准的流程改進',caseStudy:'閱讀項目介紹',marketIntro:'市場研究工作區，展示交易時段摘要及多時段股票分析。',aboutEyebrow:'我的思考方式',aboutTitle:'關鍵問題是：<br><em>「證據告訴我們甚麼？」</em>',aboutLead:'我的核心專長是合規、AML 及風險管理，尤其專注於加密貨幣、區塊鏈營運與數碼資產。',aboutBody:'我的背景涵蓋支付、數碼資產、AML 調查及合規營運，曾處理複雜的 fiat／crypto 個案、KYC／KYB、加強盡職審查、監管報告及跨境支付流程。',aboutBody2:'我把這些經驗帶入系統設計：用數據提出更好的問題，以 AI 減少重複工作，並清楚保留證據、例外情況及人工判斷。',profileSource:'在 LinkedIn 閱讀我的專業背景',principle1:'先理解背景，再判斷。',principle1body:'警報是起點。交易模式、交易對手與客戶背景，都是評估的重要依據。',principle2:'讓推理可被覆核。',principle2body:'區分觀察、假設與缺失資料。結論需要經得起第二位分析員的檢視。',principle3:'讓自動化保留判斷。',principle3body:'圍繞分析員建立實用輔助，保留決策責任，明示不確定性。',experienceEyebrow:'專業經驗',experienceTitle:'建立於<em>實務的基礎。</em>',experience1:'複雜的 fiat 及加密貨幣調查、風險為本警報處置、STR 調查敘述、分析員指導，以及運用 SQL、Python 和安全 AI 環境改善工作流程。',experience2:'負責 fiat／crypto 的區塊鏈營運、合規、AML／ATF 及金融犯罪風險，涵蓋 MLRO 職責、KYC／KYB、EDD、制裁篩查、STR 報告及區塊鏈調查；亦包括協議研究、OTC 交易、流動性、結算及對賬，並與銀行、支付服務商及機構交易對手協調。',earlyTitle:'早期工作經驗',earlyCompany:'數碼資產 · 商業數據分析 · 財富管理',experience4:'獨立數碼資產 OTC 服務、運用 SQL／Python／Excel 作商業分析及儀表板，以及在香港的財務顧問經驗。',experienceSource:'經驗根據我的 LinkedIn 及本人更新整理。這裡的項目為獨立示範作品，不代表任何僱主系統或背書。',toolkitEyebrow:'專業範疇與工具',toolkitTitle:'專業深度。<br><em>技術探索。</em>',toolkitIntro:'我的核心專長是 Crypto 領域的合規、AML 及風險；數據分析、AI 與開發工具則支援這些專業。選擇一個範疇，了解其應用。',toolsSource:'專業能力根據 LinkedIn 背景整理；AI、雲端及企業工具亦包括本人自述的熟悉範疇。各項目介紹會獨立列明有文件支持的實作技術。',contactEyebrow:'保持聯繫',contactTitle:'好的問題，<br><em>值得深入交流。</em>',contactBody:'如果你關注 Crypto 合規、AML、區塊鏈營運或風險控制，歡迎交流如何以實務分析及科技支援這些工作。',connect:'在 LinkedIn 聯絡我',footerDemo:'所有項目例子均為 Demo 示範。',privacy:'私隱及 Demo 說明'};
Object.assign(zh, {
  riskProjectCopy: '歷史回測比較固定配置、風險控制策略與固定現金配置。儀表板展示各策略的最大回撤、年化報酬與回撤走勢。',
  riskProjectOpen: '閱讀案例',
});
Object.assign(zh,{"heroTitle": "Crypto 合規。<br><em>AML 與風險。</em>", "heroDescription": "我有 8+ 年金融服務經驗，其中 5+ 年涉及數碼資產及跨境支付營運。我專注 Crypto 合規、AML 調查及風險控制，並運用 SQL、Python 及 AI 輔助工作流程支援分析與營運。", "aboutLead": "我的專長結合合規、AML 及風險管理，以及 Crypto 營運、鏈上調查和跨境支付實務。", "aboutBody": "目前在 Wealthsimple（經 Procom 合約安排）調查加密貨幣、法幣及投資交易，追蹤資金流與錢包敞口、評估交易對手風險，並記錄及升級調查結果。我使用 SQL、Snowflake、Python 與儀表板驗證數據、調查監察缺口及改善營運控制。", "aboutBody2": "此前在 HPB LINK LTD aka Yesbit，我負責合規及 MLRO 職責，並參與 OTC 數碼資產、支付與結算流程；與銀行、PSP、流動性供應商及技術團隊協調異常處理，並在保留人工覆核的前提下建立 AI 輔助流程。", "experience1": "端到端調查加密貨幣、法幣及投資交易，分析資金流、錢包敞口與交易對手風險，並處理升級個案。以 80–90 個檢查點設計 AI agent 輔助調查流程，保留人工覆核；使用 SQL、Snowflake、Python 及 Jira 驗證數據、調查監察缺口及改善控制。", "experience2": "負責加拿大 MSB 的合規、AML／ATF 及 MLRO 職責，涵蓋 OTC 加密貨幣交易、區塊鏈轉帳、fiat／crypto 支付及跨境結算。統籌 KYC／KYB、EDD、制裁、資金來源審查及監管報告；處理支付、交易與對賬異常，並建立 SQL 儀表板、SOP 及保留人工覆核的 AI 輔助流程。", "experienceData": "運用 SQL、Python 及 Excel 分析商業與營運數據，建立 Power BI／Excel 儀表板，並進行數據清理、驗證及根因分析，支援營運決策。", "experienceFinance": "為高淨值及機構客戶提供財富管理與投資組合服務，涵蓋股票、REITs、外匯、原油及期貨，並進行敞口監察、對賬及績效報告。", "experienceSource": "金融服務、數碼資產及受監管營運的工作經驗。項目為獨立示範作品，不代表僱主系統或背書。", "credentialsHeading": "區塊鏈情報專業認證", "credentialsCopy": "Chainalysis Certified Advanced Investigator（CCAI）· Chainalysis Certified Investigator（CCI）· Elliptic Agentic On-Chain Risk Practitioner", "profileLanguages": "語言：English · 廣東話 · 普通話", "toolsSource": "工具及能力涵蓋專業工作與獨立項目；各項目介紹會另外列明有文件支持的實作技術。"});
Object.assign(zh,{marketDashboardTitle:'市場總覽',marketDashboardCaption:'本機市場總覽英文全頁截圖。市場摘要以 2026 年 11 月 27 日交易時段為參考，持倉為合成示例。',amlMonitoringView:'交易警報監察儀表板',amlProjectTitle:'法幣與加密資產反洗錢調查及可疑交易申報系統',amlWorkflowLink:'查看調查系統',amlDashboardLink:'開啟示範儀表板',amlScreenshotLink:'開啟儀表板截圖 →',amlSystemPreviewTitle:'Agentic AI 主導的調查與 STR 人工覆核流程',amlSystemPreviewCaption:'根據我在警報初審、L2 調查研究及案件品質覆核的實務經驗，90–95% 的流程可自動化，包括整理證據及草擬可疑交易報告。其餘 5–10% 涉及需要人手判斷的重大決策。每宗案件是否結案、升級調查或提交報告，均由獲授權的覆核人員決定。',amlSystemScreenshotLink:'開啟調查系統截圖 →',v3Title:'多時段股票研究',v3Copy:'11 月 27 日的 NVDA 研究畫面比較一小時、四小時與日線，並標出每項分析採用的已收盤 K 線。篩選器只展示已有評估的項目。',v3Open:'查看完整研究截圖',v3ChartCredit:'圖表來源',demoNote:'獨立示範作品，涵蓋虛構 AML 交易及已儲存的市場研究示例。',marketFoot:'截圖保留畫面所示日期的市場研究資料。'});
Object.assign(zh,{heroTitle:'法幣與加密資產<br><em>合規 / AML / 風險</em>',heroFoot:'法幣與加密資產交易監察、調查及風險控制。'});
Object.assign(zh,{"experienceTitle": "專業經歷 — 紮實的實務基礎", "role0Point0": "調查法幣、加密貨幣及投資交易，從審閱警報到記錄個案處理結果。", "role0Point1": "追蹤鏈上資金流，評估錢包及交易對手風險，並上報可疑活動。", "role0Point2": "使用 Central 1 EFM 及 Interac OAS 審查可疑或暫扣的電子轉帳，記錄調查結果並撰寫 FINTRAC 可疑交易報告。", "role0Point3": "使用 SQL、Snowflake 及 Python 驗證個案數據、找出監察缺口，並追蹤調查質素及處理量。", "role0Point4": "設計包含 80–90 個檢查點的 AI 輔助調查流程，涵蓋分流、證據驗證及個案處理，並保留人工監督。", "role1Point0": "擔任加拿大貨幣服務企業的 MLRO，負責反洗錢及反恐融資計劃和監管報告。", "role1Point1": "統籌個人及企業客戶審查，涵蓋 KYC/KYB、加強盡職審查、制裁及資金來源。", "role1Point2": "監察場外加密資產交易、鏈上轉帳，以及法幣與加密資產的跨境結算。", "role1Point3": "使用 SQL 核對支付及結算紀錄，與銀行、支付機構及流動性夥伴處理異常。", "role1Point4": "建立監察儀表板、上報程序及 AI 輔助審查流程，以支援調查及資料查詢。", "role2Point0": "使用 SQL、Python 及 Excel 分析業務與營運數據，識別趨勢及異常。", "role2Point1": "建立 Power BI 及 Excel 儀表板，追蹤營運效率。", "role2Point2": "清理及驗證數據、調查問題成因，並向業務及技術團隊提出建議。", "role3Point0": "就投資、信託、保險及保證金融資向高資產客戶與機構客戶提供建議。", "role3Point1": "管理涵蓋美股、港股、房地產投資信託、外匯、原油及期貨的客戶投資組合。", "role3Point2": "監察資產配置、市場風險敞口、組合估值及投資回報。", "role3Point3": "審查交易紀錄、核對持倉與現金結餘，並編製表現報告。", "role4Point0": "提供數碼資產場外交易服務。", "role4Point1": "執行客戶身分核實及盡職審查。", "role4Point2": "與英國、香港及新加坡的數碼資產場外交易公司合作。"});
Object.assign(zh, {
  heroTitle: '高級 AML 分析員<br><em>法幣與加密資產調查</em>',
  heroDescription: '我追蹤資金流、評估交易對手風險，並記錄調查結果以供升級覆核及 FINTRAC 申報。此前我在加拿大貨幣服務企業擔任 MLRO，帶領 AML／ATF 及監管申報工作。',
  heroCredentials: 'Chainalysis CCAI 及 CCI',
  heroCaseStudy: '查看 AML 個案',
  heroLinkedIn: '在 LinkedIn 聯絡',
  amlCaseLabel: '合成用例',
  amlCaseTitle: '法幣／加密資產 AML 個案分流與調查',
  amlCaseResult: "這個模擬個案展示分析員如何判斷異常活動是否需要上報，並綜合客戶盡職審查、法幣支付紀錄及鏈上證據。",
  amlCaseTriggerLabel: "界定調查範圍",
  amlCaseTrigger: "找出觸發警報的活動，核對客戶的預期交易模式及過往個案，界定需調查的帳戶、日期及交易對手。",
  amlCaseDirectLabel: "重建資金流向",
  amlCaseDirect: "按時間整理存款、轉帳及提款。在 AML-DEMO-03 中，收到的 24,000 加元裏，有 21,600 加元在最後一筆存款後 52 分鐘內轉至加密資產交易所。",
  amlCaseIndirectLabel: "綜合評估證據",
  amlCaseIndirect: "把支付模式與客戶背景比對，考慮合理解釋。涉及加密資產轉帳時，再區分直接與間接敞口。本例的提款錢包與已標記地址群相隔兩跳，錢包擁有人仍未獲核實。",
  amlCaseDecisionLabel: "記錄決定並覆核",
  amlCaseDecision: "記錄證據、待解問題，以及結案、持續監察、索取資料或上報的理由。本例先由質量覆核人員核對交易紀錄及客戶背景差異，再交由獲授權人員評估是否提交可疑交易報告（STR）。",
  amlCaseOwnership: '我制定警報分流、證據核實及人工品質覆核步驟，並在儀表板製作原型。下方的 50,000 筆警報為合成測試規模。',
  amlCaseSource: 'FINTRAC 貨幣服務企業指標指引',
});
Object.assign(zh,{independentLabel:'獨立項目',independentTitle:'股票市場研究'});
zh.workTitle='反洗錢調查項目';
Object.assign(zh,{"marketIntro": "這個研究工作區把交易時段摘要與一小時、四小時及日線圖並列，讓讀者判斷短線走勢是否獲較長時段的數據支持。", "riskProjectCopy": "我以歷史數據比較三種美股、美國國債與黃金配置方法：固定權重、按預期短缺調整風險，以及配置固定比例現金。回測呈現各方案的最大回撤與年化回報。", "marketDashboardCaption": "這是 2026 年 11 月 27 日交易時段的市場摘要，畫面持倉為示例。"});
const english={};document.querySelectorAll('[data-i18n]').forEach(e=>english[e.dataset.i18n]=e.innerHTML);
function setLanguage(){document.documentElement.lang=language==='en'?'en':'zh-Hant';document.querySelectorAll('[data-i18n]').forEach(e=>e.innerHTML=language==='zh'?(zh[e.dataset.i18n]||english[e.dataset.i18n]):english[e.dataset.i18n]);$('#close-dialog').textContent=language==='en'?'Close':'關閉';}
function openPrivacy(){$('#case-content').innerHTML=language==='en'?'<h2>Privacy & demo notes</h2><p>This portfolio uses no analytics, advertising scripts or contact form. Interactive examples run locally in your browser and do not call AI or financial data providers.</p><p>The AML cases, counterparties, and transactions use synthetic data. Market research screenshots show saved application views. No real member data, client records or private source repositories are published here.</p><p>Professional experience is based on my November 2026 CV and updates, with further background on <a href="https://www.linkedin.com/in/jacky-huang-ca/" target="_blank" rel="noopener noreferrer">Jacky Huang’s LinkedIn profile</a>. Skills also include tools self-described by Jacky. Projects are independent and do not imply employer or vendor endorsement.</p>':'<h2>私隱及 Demo 說明</h2><p>本作品集沒有分析追蹤、廣告程式或聯絡表格。互動示例在瀏覽器本機運行，不會呼叫 AI 或金融數據供應商。</p><p>AML 個案、交易對手及交易採用合成資料。市場研究截圖則為應用程式中已擷取的畫面。沒有公開真實會員資料、客戶記錄或私人原始碼儲存庫。</p><p>專業經驗根據本人 2026 年 11 月 CV 及更新整理；技能亦包括本人自述的工具範疇。項目為獨立作品，不代表僱主或供應商背書。</p>';$('#case-dialog').showModal();$('#case-dialog').scrollTop=0;}
document.addEventListener('click',e=>{const button=e.target.closest('button');if(!button)return;if(button.dataset.case==='privacy')openPrivacy();if(button.id==='close-dialog')$('#case-dialog').close();});
$('#case-dialog').addEventListener('click',e=>{if(e.target===$('#case-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
setLanguage();

// Keep existing bookmarks working after moving the case study to its own page.
if (location.hash === '#aml-case-study') location.replace('aml-case-study.html');

const toolsViewport = document.querySelector('.tool-scroll');
const toolsList = toolsViewport.querySelector('ul');
const motionButton = document.getElementById('tool-motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const duplicate = toolsList.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
toolsList.after(duplicate);
let playing = !reducedMotion.matches;
let visible = false;
let frame = 0;
let last = 0;
let position = 0;

function tick(time) {
  const distance = toolsList.getBoundingClientRect().width;
  if (distance > 0) {
    position = (position + Math.min(time - last, 100) * .021) % distance;
    toolsViewport.scrollLeft = position;
  }
  last = time;
  frame = requestAnimationFrame(tick);
}
function updateMotion() {
  cancelAnimationFrame(frame);
  motionButton.hidden = false;
  motionButton.textContent = language === 'zh' ? (playing ? '暫停' : '播放') : (playing ? 'Pause' : 'Play');
  if (playing && visible && !document.hidden && !toolsViewport.matches(':hover,:focus-within')) {
    position = toolsViewport.scrollLeft;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}
motionButton.addEventListener('click', () => { playing = !playing; updateMotion(); });
reducedMotion.addEventListener('change', () => { playing = !reducedMotion.matches; updateMotion(); });
for (const event of ['mouseenter','mouseleave','focusin','focusout']) {
  toolsViewport.addEventListener(event, () => requestAnimationFrame(updateMotion));
}
document.addEventListener('visibilitychange', updateMotion);
new IntersectionObserver(entries => { visible = entries[0].isIntersecting; updateMotion(); }).observe(toolsViewport);
updateMotion();
