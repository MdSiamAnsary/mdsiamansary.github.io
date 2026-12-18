/* ════════════════════════════════════════════════════════════
   PUBLICATION DATA — edit here. The Publications page and the
   landing-page charts and totals are all built from this file.
   ════════════════════════════════════════════════════════════ */
const ME = 'Md. Siam Ansary';
const PEOPLE = {
  'Amina Brinto':       'https://orcid.org/0009-0004-8920-1438',
  'Awaleen Nawar Suha': 'https://www.linkedin.com/in/awaleennawarsuha'
};
const REPO = 'https://github.com/MdSiamAnsary/ClassificationTasks';

const THEMES = {
  aitext:  { name: 'AI-Generated Text Detection',  repo: REPO,
             desc: 'Ensemble, multi-representation and quantum machine learning methods for distinguishing human from machine-written text in English and Bengali, including a new Bengali dataset and machine unlearning for label-noise correction.' },
  struct:  { name: 'Structural Health Monitoring', repo: REPO,
             desc: 'Concrete crack detection with CLIP transfer learning, physics-informed ensembles for compressive strength, and surveys of damage detection in civil infrastructure.' },
  summ:    { name: 'Text Summarization',
             desc: 'Extractive and abstractive summarization of news, medical and Bengali health documents.' },
  food:    { name: 'Food & Nutrition',
             desc: 'Calorie prediction from recipes and CLIP-based food freshness evaluation.' },
  stock:   { name: 'Stock Market Analysis',
             desc: 'Machine learning for price direction, breakout stocks and candlestick-pattern-based profitability.' },
  emotion: { name: 'Emotional Vulnerability Detection',
             desc: 'Transformer–ensemble NLP for detecting emotional vulnerability in cancer patient and caregiver narratives.' },
  heart:   { name: 'Heart Disease Detection',
             desc: 'A survey of machine learning, deep learning and explainable AI approaches.' },
  birth:   { name: 'Birth Weight Prediction',
             desc: 'A stacking ensemble with Bayesian optimisation and explainable AI for maternal and neonatal care.' },
  robot:   { name: 'Robotics in Health Care',
             desc: 'A survey of applications and challenges of robotics in health care.' },
  cyber:   { name: 'Cybersecurity',
             desc: 'Machine learning-based spear-phishing email detection.' }
};
const THEME_ORDER = ['aitext', 'struct', 'summ', 'food', 'stock', 'emotion', 'heart', 'birth', 'robot', 'cyber'];

const PUBS = [
  // ── JOURNALS ──
  { id:'J1', type:'journal', theme:'robot', year:2026,
    title:'A comprehensive survey of applications and challenges of robotics in health care',
    authors:[ME,'Amina Brinto','Mst. Humyarah'], venue:'Discover Robotics', publisher:'Springer Nature', vol:'2', issue:'1',
    doi:'10.1007/s44430-026-00057-x', idx:[],
    dates:'Accepted 26 November 2026 · Published 11 December 2026',
    url:'https://link.springer.com/article/10.1007/s44430-026-00057-x' },

  { id:'J2', type:'journal', theme:'birth', year:2026,
    title:'An enhanced multi-stage adaptive weighted stacking ensemble with Bayesian optimisation and comprehensive explainable artificial intelligence for regression-based birth weight prediction in maternal and neonatal Care',
    authors:['Amina Brinto',ME,'Mst. Humyarah'], venue:'Discover Informatics', publisher:'Springer Nature', vol:'1', issue:'1',
    doi:'10.1007/s44564-026-00051-w', idx:[],
    dates:'Accepted 23 November 2026 · Published 7 December 2026',
    url:'https://link.springer.com/article/10.1007/s44564-026-00051-w' },

  { id:'J3', type:'journal', theme:'aitext', year:2026,
    title:'An Empirical Evaluation of Newton-Step Machine Unlearning for Label-Noise Correction in AI-Generated Text Detection',
    authors:[ME], venue:'Applied AI Letters', publisher:'Wiley', vol:'8', issue:'1',
    doi:'10.1002/ail2.70061', idx:['Q3','DOAJ'],
    dates:'Accepted 17 November 2026 · Published 27 November 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1002/ail2.70061', code:REPO },

  { id:'J4', type:'journal', theme:'struct', year:2026,
    title:'A hybrid stacking ensemble framework with domain-informed feature engineering for accurate prediction of concrete compressive strength',
    authors:[ME], venue:'Discover Civil Engineering', publisher:'Springer Nature', vol:'3', issue:'1',
    doi:'10.1007/s44290-026-00667-9', idx:['DOAJ'],
    dates:'Accepted 23 October 2026 · Published 2 November 2026',
    url:'https://link.springer.com/article/10.1007/s44290-026-00667-9' },

  { id:'J5', type:'journal', theme:'emotion', year:2026,
    title:'Attention-guided hybrid transformer-ensemble framework for emotional vulnerability detection in cancer patient and caregiver narratives',
    authors:[ME], venue:'Discover Informatics', publisher:'Springer Nature', vol:'1', issue:'1',
    doi:'10.1007/s44564-026-00028-9', idx:[],
    dates:'Accepted 8 October 2026 · Published 14 October 2026',
    url:'https://link.springer.com/article/10.1007/s44564-026-00028-9' },

  { id:'J6', type:'journal', theme:'aitext', year:2026,
    title:'Detection of Bangla AI-Generated Texts Using a Quantum Kernel Support Vector Machine',
    authors:[ME], venue:'Applied AI Letters', publisher:'Wiley', vol:'7', issue:'3',
    doi:'10.1002/ail2.70051', idx:['Q3','DOAJ'],
    dates:'Accepted 5 October 2026 · Published 12 October 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1002/ail2.70051' },

  { id:'J7', type:'journal', theme:'heart', year:2026,
    title:'A comprehensive survey of machine and deep learning as well as explainable artificial intelligence approaches for heart disease detection',
    authors:[ME], venue:'Discover Informatics', publisher:'Springer Nature', vol:'1', issue:'1',
    doi:'10.1007/s44564-026-00019-w', idx:[],
    dates:'Accepted 15 September 2026 · Published 23 September 2026',
    url:'https://link.springer.com/article/10.1007/s44564-026-00019-w' },

  { id:'J8', type:'journal', theme:'struct', year:2026,
    title:'A Comprehensive Survey on Concrete Crack Detection',
    authors:[ME], venue:'Shock and Vibration', publisher:'Wiley', vol:'2026', issue:'1',
    doi:'10.1155/vib/4950659', idx:['Q3','SCIE','DOAJ'],
    dates:'Accepted 25 July 2026 · Published 28 August 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1155/vib/4950659' },

  { id:'J9', type:'journal', theme:'struct', year:2026,
    title:'Physics-Informed and Uncertainty-Aware Stacking Ensemble for Robust Prediction of Concrete Compressive Strength',
    authors:[ME], venue:'Shock and Vibration', publisher:'Wiley', vol:'2026', issue:'1',
    doi:'10.1155/vib/3817773', idx:['Q3','SCIE','DOAJ'],
    dates:'Accepted 26 June 2026 · Published 4 August 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1155/vib/3817773' },

  { id:'J10', type:'journal', theme:'food', year:2026,
    title:'Transformer-Based Contextual Modeling for Predicting Calories From Recipes',
    authors:[ME,'Amina Brinto'], venue:'Applied AI Letters', publisher:'Wiley', vol:'7', issue:'4',
    doi:'10.1002/ail2.70036', idx:['Q3','DOAJ'],
    dates:'Accepted 17 June 2026 · Published 1 July 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1002/ail2.70036',
    code:'https://github.com/MdSiamAnsary/Calorie-Prediction' },

  { id:'J11', type:'journal', theme:'aitext', year:2026,
    title:'A Multirepresentation Stacked Ensemble for AI-Generated Text Detection',
    authors:[ME], venue:'International Journal of Intelligent Systems', publisher:'Wiley', vol:'2026', issue:'1',
    doi:'10.1155/int/3992539', idx:['Q1','SCIE','DOAJ'],
    dates:'Accepted 10 April 2026 · Published 26 May 2026',
    url:'https://onlinelibrary.wiley.com/doi/10.1155/int/3992539', code:REPO },

  { id:'J12', type:'journal', theme:'struct', year:2026,
    title:'Transfer Learning With CLIP for Intelligent Concrete Crack Detection in Structural Health Monitoring',
    authors:[ME], venue:'Shock and Vibration', publisher:'Wiley', vol:'2026', issue:'1',
    doi:'10.1155/vib/4194403', idx:['Q3','SCIE','DOAJ'],
    dates:'Accepted 29 January 2026 · Published 16 February 2026',
    note:'At the time of publication, the journal was Q2.',
    url:'https://onlinelibrary.wiley.com/doi/10.1155/vib/4194403', code:REPO },

  { id:'J13', type:'journal', theme:'food', year:2026,
    title:'Food Freshness Evaluation Using a CLIP-Based Architecture',
    authors:[ME,'Amina Brinto','Shaila Sajnin Keya'], venue:'ENP Engineering Science Journal', publisher:'Ecole Nationale Polytechnique', vol:'5', issue:'2',
    idx:['DOAJ'], dates:'Published 11 January 2026',
    url:'https://enpesj.enp.edu.dz/index.php/enpesj/article/view/344', code:REPO },

  { id:'J14', type:'journal', theme:'struct', year:2025,
    title:'Structural Damage Detection in Civil Infrastructures',
    authors:[ME,'Awaleen Nawar Suha'], venue:'European Journal of Electrical Engineering and Computer Science', publisher:'European Open Science', vol:'9', issue:'6',
    idx:[], dates:'Published 7 November 2025',
    url:'https://eu-opensci.org/index.php/ejece/article/view/19758', code:REPO },

  { id:'J15', type:'journal', theme:'stock', year:2025,
    title:'Prediction of Profitable Stock using Candlestick Patterns with ML',
    authors:[ME], venue:'European Journal of Electrical Engineering and Computer Science', publisher:'European Open Science', vol:'9', issue:'5',
    idx:[], dates:'Published 1 September 2025',
    url:'http://ejece.org/index.php/ejece/article/view/738',
    code:'https://github.com/MdSiamAnsary/Prediction-of-Profitable-Stock-using-Candlestick-Patterns' },

  { id:'J16', type:'journal', theme:'cyber', year:2025,
    title:'Machine Learning-based Detection of Spear Phishing Emails',
    authors:[ME], venue:'International Journal of Computer Applications', publisher:'Foundation of Computer Science, NY', vol:'187', issue:'24',
    idx:[], dates:'Published July 2025',
    url:'https://www.ijcaonline.org/archives/volume187/number24/machine-learning-based-detection-of-spear-phishing-emails/', code:REPO },

  { id:'J17', type:'journal', theme:'stock', year:2023,
    title:'Machine Learning for Predicting the Stock Price Direction with Trading Indicators',
    authors:[ME], venue:'ENP Engineering Science Journal', publisher:'Ecole Nationale Polytechnique', vol:'3', issue:'2',
    idx:['DOAJ'], dates:'Published 31 December 2023',
    url:'https://enpesj.enp.edu.dz/index.php/enpesj/article/view/178',
    code:'https://github.com/MdSiamAnsary/Prediction-of-Stock-Price-Direction-with-Trading-Indicators' },

  { id:'J18', type:'journal', theme:'stock', year:2022,
    title:'Breakout Stocks Identification using Machine Learning Approaches',
    authors:[ME], venue:'ENP Engineering Science Journal', publisher:'Ecole Nationale Polytechnique', vol:'2', issue:'2',
    idx:['DOAJ'], dates:'Published 28 December 2022',
    url:'https://enpesj.enp.edu.dz/index.php/enpesj/article/view/173',
    code:'https://github.com/MdSiamAnsary/Breakout-Stocks-Identification-using-ML' },

  // ── CONFERENCES ──
  { id:'C1', type:'conference', theme:'aitext', year:2026,
    title:'Identifying AI Generated Scientific Abstracts using Quantum Machine Learning',
    authors:[ME], venue:'International Conference on Intelligent Data Analysis and Applications (IDAA 2025)', short:'IDAA 2025',
    publisher:'Atlantis Press (Springer Nature)', series:'Advances in Intelligent Systems Research',
    held:'12–13 December 2025', dates:'Online 8 June 2026',
    note:'Published as a chapter in the Advances in Intelligent Systems Research series.',
    url:'https://www.atlantis-press.com/proceedings/idaa-25/126024889', code:REPO },

  { id:'C2', type:'conference', theme:'aitext', year:2026,
    title:'MISTY: Multidimensional Identification of Synthetic Text Yield',
    authors:[ME], venue:'2025 IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)', short:'IEEE SPICSCON 2025',
    publisher:'IEEE', held:'21–22 November 2025', dates:'Online 11 May 2026',
    url:'https://ieeexplore.ieee.org/abstract/document/11504262', code:REPO },

  { id:'C3', type:'conference', theme:'aitext', year:2026,
    title:'Stacking Ensemble Approach for AI Generated Text Detection with Appropriate Feature Selection',
    authors:[ME], venue:'2025 IEEE 4th International Conference on Robotics, Automation, Artificial-Intelligence and Internet-of-Things (RAAICON)', short:'IEEE RAAICON 2025',
    publisher:'IEEE', held:'27–28 November 2025', dates:'Online 7 May 2026',
    url:'https://ieeexplore.ieee.org/document/11502163', code:REPO },

  { id:'C4', type:'conference', theme:'food', year:2026,
    title:'Calorie Estimation using Ensemble Technique from Recipes of Bangladeshi Foods',
    authors:[ME,'Amina Brinto'], venue:'2025 IEEE 2nd International Conference on Computing, Applications and Systems (COMPAS)', short:'IEEE COMPAS 2025',
    publisher:'IEEE', held:'23–24 October 2025', dates:'Online 12 February 2026',
    url:'https://ieeexplore.ieee.org/document/11381855',
    code:'https://github.com/MdSiamAnsary/Calorie-Prediction' },

  { id:'C5', type:'conference', theme:'aitext', year:2025,
    title:'Identification of AI Generated Texts Using an Ensemble Method',
    authors:[ME,'Nawshin Tabassum Tanny'], venue:'2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)', short:'QPAIN 2025',
    publisher:'IEEE', held:'31 July – 2 August 2025', dates:'Online 30 September 2025',
    url:'https://ieeexplore.ieee.org/document/11171775', code:REPO },

  { id:'C6', type:'conference', theme:'aitext', year:2025,
    title:'A Novel Dataset for Identifying AI Generated Bengali Texts',
    authors:[ME], venue:'2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)', short:'QPAIN 2025',
    publisher:'IEEE', held:'31 July – 2 August 2025', dates:'Online 29 September 2025',
    url:'https://ieeexplore.ieee.org/document/11171930', code:REPO },

  { id:'C7', type:'conference', theme:'summ', year:2025,
    title:'A Novel Dataset for Abstractive Summarization of Bengali Health Documents',
    authors:[ME], venue:'2024 IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)', short:'IEEE BECITHCON 2024',
    publisher:'IEEE', held:'28–29 November 2024', dates:'Online 17 April 2025',
    url:'https://ieeexplore.ieee.org/document/10962590' },

  { id:'C8', type:'conference', theme:'stock', year:2023,
    title:'Prediction of Stock Price Direction with Trading Indicators using Machine Learning Techniques',
    authors:[ME,'Amina Brinto'], venue:'2022 IEEE International Women in Engineering (WIE) Conference on Electrical and Computer Engineering (WIECON-ECE)', short:'IEEE WIECON-ECE 2022',
    publisher:'IEEE', held:'30–31 December 2022', dates:'Online 19 June 2023',
    url:'https://ieeexplore.ieee.org/document/10150983',
    code:'https://github.com/MdSiamAnsary/Prediction-of-Stock-Price-Direction-with-Trading-Indicators' },

  { id:'C9', type:'conference', theme:'summ', year:2023,
    title:'Newspaper Article Summarization Using Combinational Method',
    authors:[ME], venue:'2023 International Conference on Power, Instrumentation, Control and Computing (PICC)', short:'PICC 2023',
    publisher:'IEEE', held:'19–21 April 2023', dates:'Online 8 June 2023',
    url:'https://ieeexplore.ieee.org/document/10142440',
    code:'https://github.com/MdSiamAnsary/Newspaper-Article-Summarization-Using-Combinational-Method' },

  { id:'C10', type:'conference', theme:'summ', year:2022,
    title:'A Hybrid Approach for Extractive Summarization of Medical Documents',
    authors:[ME], venue:'2021 IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)', short:'IEEE BECITHCON 2021',
    publisher:'IEEE', held:'4–5 December 2021', dates:'Online 19 September 2022',
    url:'https://ieeexplore.ieee.org/document/9893674' },

  { id:'C11', type:'conference', theme:'summ', year:2021,
    title:'A Hybrid Approach for Automatic Extractive Summarization',
    authors:[ME], venue:'2021 International Conference on Information and Communication Technology for Sustainable Development (ICICT4SD)', short:'ICICT4SD 2021',
    publisher:'IEEE', held:'27–28 February 2021', dates:'Online 12 April 2021',
    url:'https://ieeexplore.ieee.org/document/9396855/' }
];
