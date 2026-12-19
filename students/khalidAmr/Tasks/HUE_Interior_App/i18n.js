/* HUE i18n — English / العربية / Français / Italiano / 한국어. Add rows below: [english, ar, fr, it, ko]. Unlisted text stays in English. */
(() => {
  const L = [
    ['en', 'English'], ['ar', 'العربية'], ['fr', 'Français'], ['it', 'Italiano'], ['ko', '한국어']
  ];
  const R = [
    ["Home", "الرئيسية", "Accueil", "Home", "홈"], ["Explore styles", "استكشف الأنماط", "Explorer les styles", "Esplora gli stili", "스타일 둘러보기"], ["My moodboard", "لوحتي", "Mon moodboard", "Il mio moodboard", "내 무드보드"], ["Budget planner", "مخطط الميزانية", "Planificateur de budget", "Pianificatore budget", "예산 플래너"], ["Designers", "المصممون", "Designers", "Designer", "디자이너"], ["Work & contact", "أعمالنا وتواصل", "Réalisations & contact", "Lavori e contatti", "작업 및 문의"],
    ["Come on in.", "تفضّلي بالدخول.", "Entrez.", "Entra pure.", "어서 오세요."], ["Your next favorite space starts with a few ideas.", "مساحتك المفضلة القادمة تبدأ ببعض الأفكار.", "Votre prochain espace préféré commence par quelques idées.", "Il tuo prossimo spazio preferito inizia da qualche idea.", "다음 마음에 드는 공간은 몇 가지 아이디어에서 시작됩니다."],
    ["Make yourself at home.", "اعتبري نفسك في بيتك.", "Faites comme chez vous.", "Fai come a casa tua.", "편하게 지내세요."], ["Create a profile and start shaping your space.", "أنشئي ملفك وابدئي تشكيل مساحتك.", "Créez un profil et commencez à façonner votre espace.", "Crea un profilo e inizia a dare forma al tuo spazio.", "프로필을 만들고 공간을 디자인해 보세요."],
    ["Log in", "تسجيل الدخول", "Se connecter", "Accedi", "로그인"], ["Create account", "إنشاء حساب", "Créer un compte", "Crea account", "계정 만들기"], ["Log in to HUE", "ادخلي إلى HUE", "Se connecter à HUE", "Accedi a HUE", "HUE 로그인"], ["Create my profile", "أنشئ ملفي", "Créer mon profil", "Crea il mio profilo", "프로필 만들기"],
    ["Email address", "البريد الإلكتروني", "Adresse e-mail", "Indirizzo e-mail", "이메일 주소"], ["Password", "كلمة المرور", "Mot de passe", "Password", "비밀번호"], ["Your name", "اسمك", "Votre nom", "Il tuo nome", "이름"], ["Keep me signed in", "ابقيني مسجلة", "Rester connecté", "Resta connesso", "로그인 유지"], ["Forgot password?", "نسيتِ كلمة المرور؟", "Mot de passe oublié ?", "Password dimenticata?", "비밀번호를 잊으셨나요?"], ["Show", "إظهار", "Afficher", "Mostra", "보기"], ["Hide", "إخفاء", "Masquer", "Nascondi", "숨기기"],
    ["Explore without signing in", "استكشفي بدون تسجيل", "Explorer sans se connecter", "Esplora senza accedere", "로그인 없이 둘러보기"], ["See our work", "شاهدي أعمالنا", "Voir nos réalisations", "Guarda i nostri lavori", "작업 보기"], ["View our work", "شاهدي أعمالنا", "Voir nos réalisations", "Guarda i nostri lavori", "작업 보기"],
    ["Let’s talk about your space.", "لنتحدث عن مساحتك.", "Parlons de votre espace.", "Parliamo del tuo spazio.", "당신의 공간에 대해 이야기해요."], ["Tell us what you have in mind, or browse the rooms we’ve designed first. Either way, we’re happy to hear from you.", "أخبرينا بما في بالك، أو تصفحي الغرف التي صممناها أولاً. في الحالتين يسعدنا سماعك.", "Dites-nous ce que vous avez en tête, ou parcourez d’abord les pièces que nous avons conçues. Nous serons ravis de vous lire.", "Raccontaci cosa hai in mente, o guarda prima gli ambienti che abbiamo progettato. Ci fa piacere sentirti.", "생각하고 계신 것을 알려 주시거나 먼저 저희가 디자인한 공간을 둘러보세요."],
    ["Phone", "الهاتف", "Téléphone", "Telefono", "전화"], ["WhatsApp", "واتساب", "WhatsApp", "WhatsApp", "WhatsApp"], ["Message us directly", "راسلينا مباشرة", "Écrivez-nous directement", "Scrivici direttamente", "바로 메시지 보내기"], ["Studio", "الاستوديو", "Studio", "Studio", "스튜디오"], ["Website", "الموقع", "Site web", "Sito web", "웹사이트"], ["Email", "البريد", "E-mail", "E-mail", "이메일"],
    ["A few of our favorite projects. Open any one to see what we did and how it came together.", "بعض مشاريعنا المفضلة. افتحي أي مشروع لتري ما فعلناه وكيف اكتمل.", "Quelques-uns de nos projets préférés. Ouvrez-en un pour voir ce que nous avons fait.", "Alcuni dei nostri progetti preferiti. Aprine uno per vedere cosa abbiamo fatto.", "마음에 드는 프로젝트들입니다. 열어서 과정을 확인해 보세요."], ["All", "الكل", "Tout", "Tutti", "전체"],
    ["Start a project with us.", "ابدئي مشروعك معنا.", "Lancez un projet avec nous.", "Inizia un progetto con noi.", "저희와 프로젝트를 시작하세요."], ["What are we designing?", "ماذا سنصمم؟", "Que concevons-nous ?", "Cosa progettiamo?", "무엇을 디자인할까요?"], ["Budget (EGP)", "الميزانية (جنيه)", "Budget (EGP)", "Budget (EGP)", "예산 (EGP)"], ["Tell us about the space", "حدثينا عن المساحة", "Parlez-nous de l’espace", "Parlaci dello spazio", "공간에 대해 알려 주세요"], ["Send by email", "إرسال بالبريد", "Envoyer par e-mail", "Invia via e-mail", "이메일로 보내기"], ["Open in WhatsApp", "فتح في واتساب", "Ouvrir dans WhatsApp", "Apri in WhatsApp", "WhatsApp으로 열기"],
    ["Your budget, thoughtfully divided.", "ميزانيتك، موزعة بعناية.", "Votre budget, réparti avec soin.", "Il tuo budget, diviso con cura.", "정성껏 나눈 예산"], ["Update my plan", "حدّثي خطتي", "Mettre à jour mon plan", "Aggiorna il mio piano", "플랜 업데이트"], ["Total planning budget (EGP)", "إجمالي الميزانية (جنيه)", "Budget total (EGP)", "Budget totale (EGP)", "총 예산 (EGP)"], ["Cheaper option", "بديل أرخص", "Option moins chère", "Opzione più economica", "더 저렴한 옵션"], ["Back to original", "العودة للأصلي", "Revenir à l’original", "Torna all’originale", "원래대로"], ["Compare", "قارني", "Comparer", "Confronta", "비교"], ["Request a consultation", "اطلبي استشارة", "Demander une consultation", "Richiedi una consulenza", "상담 요청"], ["See portfolio", "شاهدي الأعمال", "Voir le portfolio", "Vedi il portfolio", "포트폴리오 보기"],
    ["Thoughtfully made for the way you live.", "صُنع بعناية لطريقة عيشك.", "Pensé pour votre façon de vivre.", "Pensato per il tuo modo di vivere.", "당신의 삶에 맞춰 정성껏 만들었습니다."], ["Settings", "الإعدادات", "Réglages", "Impostazioni", "설정"], ["Your settings", "إعداداتك", "Vos réglages", "Le tue impostazioni", "내 설정"], ["Light mode", "الوضع الفاتح", "Mode clair", "Modalità chiara", "라이트 모드"], ["Dark mode", "الوضع الداكن", "Mode sombre", "Modalità scura", "다크 모드"], ["System default", "افتراضي النظام", "Par défaut du système", "Predefinito di sistema", "시스템 기본값"], ["Appearance", "المظهر", "Apparence", "Aspetto", "화면"], ["Accent color", "لون التمييز", "Couleur d’accent", "Colore principale", "강조 색상"], ["Reset preferences", "إعادة الضبط", "Réinitialiser", "Ripristina", "초기화"],
    ["discover", "اكتشف", "Découvrir", "Scopri", "발견"],
    ["create", "أنشئ", "Créer", "Crea", "만들기"],
    ["warm", "دافئ", "Chaleureux", "Caldo", "따뜻함"],
    ["natural", "طبيعي", "Naturel", "Naturale", "자연스러움"],
    ["bold", "جريء", "Audacieux", "Audace", "대담함"],
    ["refined", "راقٍ", "Raffiné", "Raffinato", "세련됨"],
    ["soft", "ناعم", "Doux", "Morbido", "부드러움"],
    ["earthy", "ترابي", "Terreux", "Terroso", "흙빛"],
    ["sketch", "رسم أولي", "Esquisse", "Schizzo", "스케치"],
    ["material", "الخامة", "Matière", "Materiale", "소재"],
    ["atmosphere", "الأجواء", "Atmosphère", "Atmosfera", "분위기"],
    ["make it yours", "اجعلها لك", "Faites-en la vôtre", "Rendila tua", "나만의 것으로"],
    ["a new way to feel at home", "طريقة جديدة لتشعر بأنك في بيتك", "Une nouvelle façon de se sentir chez soi", "Un nuovo modo di sentirsi a casa", "집처럼 느끼는 새로운 방법"],
    ["a little inspiration", "قليل من الإلهام", "Un peu d’inspiration", "Un po’ di ispirazione", "약간의 영감"],
    ["around you", "حولك", "Autour de vous", "Intorno a te", "당신을 중심으로"],
    ["made around you ↗", "صُنع حولك ↗", "Conçu autour de vous ↗", "Creato intorno a te ↗", "당신을 위해 만들었어요 ↗"],
    ["scroll to explore ↓", "مرّر للاستكشاف ↓", "Faites défiler pour explorer ↓", "Scorri per esplorare ↓", "스크롤하여 둘러보기 ↓"],
    ["step 01", "الخطوة 01", "Étape 01", "Passo 01", "1단계"],
    ["step 02", "الخطوة 02", "Étape 02", "Passo 02", "2단계"],
    ["step 03", "الخطوة 03", "Étape 03", "Passo 03", "3단계"],
    ["step 04", "الخطوة 04", "Étape 04", "Passo 04", "4단계"],
    ["your space, your story", "مساحتك، قصتك", "Votre espace, votre histoire", "Il tuo spazio, la tua storia", "나의 공간, 나의 이야기"],
    ["let’s find your feeling", "لنكتشف إحساسك", "Trouvons votre ressenti", "Troviamo la tua sensazione", "당신의 느낌을 찾아봐요"],
    ["color has a feeling", "للّون إحساس", "La couleur a un ressenti", "Il colore ha una sensazione", "색에는 느낌이 있어요"],
    ["make it real", "اجعلها حقيقية", "Rendez-le réel", "Rendilo reale", "현실로 만들기"],
    ["a more personal way to design your space", "طريقة أكثر شخصية لتصميم مساحتك", "Une façon plus personnelle de concevoir votre espace", "Un modo più personale di progettare il tuo spazio", "내 공간을 더 개인적으로 디자인하는 방법"],
    ["interior design, personalized", "تصميم داخلي مخصّص لك", "Décoration d’intérieur personnalisée", "Interior design su misura", "맞춤형 인테리어 디자인"],
    ["start designing", "ابدأ التصميم", "Commencer à concevoir", "Inizia a progettare", "디자인 시작하기"],
    ["see how it works", "شاهد كيف يعمل", "Voir comment ça marche", "Scopri come funziona", "사용 방법 보기"],
    ["a space that", "مساحة", "Un espace qui", "Uno spazio che", "당신을 닮은"],
    ["feels like you.", "تشبهك.", "vous ressemble.", "ti somiglia.", "공간."],
    ["behind every", "وراء كل", "Derrière chaque", "Dietro ogni", "모든"],
    ["beautiful space.", "مساحة جميلة.", "bel espace.", "spazio bellissimo.", "아름다운 공간 뒤에는."],
    ["from “i like this”", "من «يعجبني هذا»", "De « j’aime ça »", "Da «mi piace»", "“마음에 들어요”에서"],
    ["to", "إلى", "à", "a", "→"],
    ["“this is me.”", "«هذا أنا.»", "« c’est moi. »", "«questo sono io.»", "“이게 나야.”"],
    ["which mood feels", "أي أجواء", "Quelle ambiance vous", "Quale atmosfera ti", "어떤 분위기가"],
    ["most like you?", "تشبهك أكثر؟", "ressemble le plus ?", "somiglia di più?", "가장 나다운가요?"],
    ["beautiful ideas.", "أفكار جميلة.", "De belles idées.", "Belle idee.", "아름다운 아이디어."],
    ["grounded in reality.", "مبنية على الواقع.", "Ancrées dans le réel.", "Con i piedi per terra.", "현실에 단단히 닿아."],
    ["your ideas,", "أفكارك،", "Vos idées,", "Le tue idee,", "당신의 아이디어를,"],
    ["all in one feeling.", "كلها في إحساس واحد.", "réunies en un seul ressenti.", "tutte in una sola sensazione.", "하나의 느낌으로."],
    ["your ideas, in", "أفكارك في", "Vos idées, dans", "Le tue idee, in", "당신의 아이디어를"],
    ["one living moodboard.", "لوحة حيّة واحدة.", "un moodboard vivant.", "un moodboard vivo.", "하나의 살아있는 무드보드에."],
    ["ready to find", "جاهز لاكتشاف", "Prêt à trouver", "Pronto a trovare", "찾을 준비 되셨나요"],
    ["your hue?", "HUE الخاص بك؟", "votre HUE ?", "il tuo HUE?", "나의 HUE를?"],
    ["your canvas", "لوحتك", "Votre toile", "La tua tela", "나의 캔버스"],
    ["rooms we’ve", "الغرف التي", "Les pièces", "Gli ambienti", "우리가 만든"],
    ["shaped.", "صمّمناها.", "que nous avons façonnées.", "che abbiamo progettato.", "공간들."],
    ["continue", "متابعة", "Continuer", "Continua", "계속"],
    ["continue →", "متابعة ←", "Continuer →", "Continua →", "계속 →"],
    ["next →", "التالي ←", "Suivant →", "Avanti →", "다음 →"],
    ["← back", "→ رجوع", "← Retour", "← Indietro", "← 뒤로"],
    ["← previous", "→ السابق", "← Précédent", "← Precedente", "← 이전"],
    ["start again ↻", "ابدأ من جديد ↻", "Recommencer ↻", "Ricomincia ↻", "다시 시작 ↻"],
    ["optional", "اختياري", "Facultatif", "Facoltativo", "선택"],
    ["favorite", "مفضلة", "Favori", "Preferito", "즐겨찾기"],
    ["save moodboard", "حفظ اللوحة", "Enregistrer le moodboard", "Salva moodboard", "무드보드 저장"],
    ["clear saved boards", "مسح اللوحات المحفوظة", "Effacer les boards enregistrés", "Cancella i board salvati", "저장된 보드 삭제"],
    ["no saved boards yet — create your first one.", "لا توجد لوحات محفوظة بعد — أنشئ أولى لوحاتك.", "Aucun board enregistré — créez le premier.", "Nessun board salvato — crea il primo.", "저장된 보드가 없습니다 — 첫 보드를 만들어 보세요."],
    ["close design quiz", "إغلاق الاختبار", "Fermer le quiz", "Chiudi il quiz", "퀴즈 닫기"],
    ["close project", "إغلاق المشروع", "Fermer le projet", "Chiudi il progetto", "프로젝트 닫기"],
    ["close settings", "إغلاق الإعدادات", "Fermer les réglages", "Chiudi le impostazioni", "설정 닫기"],
    ["open settings", "فتح الإعدادات", "Ouvrir les réglages", "Apri le impostazioni", "설정 열기"],
    ["open appearance settings", "فتح إعدادات المظهر", "Ouvrir les réglages d’apparence", "Apri le impostazioni dell’aspetto", "화면 설정 열기"],
    ["appearance settings", "إعدادات المظهر", "Réglages d’apparence", "Impostazioni dell’aspetto", "화면 설정"],
    ["open navigation", "فتح القائمة", "Ouvrir la navigation", "Apri la navigazione", "메뉴 열기"],
    ["open navigation menu", "فتح قائمة التنقل", "Ouvrir le menu", "Apri il menu", "메뉴 열기"],
    ["main navigation", "التنقل الرئيسي", "Navigation principale", "Navigazione principale", "메인 메뉴"],
    ["language", "اللغة", "Langue", "Lingua", "언어"],
    ["show password", "إظهار كلمة المرور", "Afficher le mot de passe", "Mostra password", "비밀번호 보기"],
    ["phone number", "رقم الهاتف", "Numéro de téléphone", "Numero di telefono", "전화번호"],
    ["google", "جوجل", "Google", "Google", "Google"],
    ["facebook", "فيسبوك", "Facebook", "Facebook", "Facebook"],
    ["sign in to hue", "تسجيل الدخول إلى HUE", "Se connecter à HUE", "Accedi a HUE", "HUE 로그인"],
    ["at least 6 characters", "6 أحرف على الأقل", "Au moins 6 caractères", "Almeno 6 caratteri", "6자 이상"],
    ["full name", "الاسم بالكامل", "Nom complet", "Nome completo", "전체 이름"],
    ["what should we call you?", "بماذا نناديك؟", "Comment vous appeler ?", "Come ti chiamiamo?", "어떻게 불러 드릴까요?"],
    ["this is a front-end demo, so no real account is created.", "هذه نسخة تجريبية، لذلك لا يتم إنشاء حساب حقيقي.", "Ceci est une démo : aucun vrai compte n’est créé.", "Questa è una demo: nessun account reale viene creato.", "데모 버전이라 실제 계정은 만들어지지 않습니다."],
    ["hide the panel and view the room", "إخفاء اللوحة ومشاهدة الغرفة", "Masquer le panneau et voir la pièce", "Nascondi il pannello e guarda la stanza", "패널 숨기고 공간 보기"],
    ["view the room", "مشاهدة الغرفة", "Voir la pièce", "Guarda la stanza", "공간 보기"],
    ["choose a mood", "اختر الأجواء", "Choisir une ambiance", "Scegli un’atmosfera", "분위기 선택"],
    ["personalize the highlight color across hue.", "خصّص لون التمييز في HUE.", "Personnalisez la couleur d’accent de HUE.", "Personalizza il colore principale di HUE.", "HUE의 강조 색상을 바꿔 보세요."],
    ["follow your device setting", "اتبع إعداد جهازك", "Suivre le réglage de l’appareil", "Segui l’impostazione del dispositivo", "기기 설정 따르기"],
    ["our approach", "منهجنا", "Notre approche", "Il nostro approccio", "우리의 접근 방식"],
    ["find your style", "اكتشف أسلوبك", "Trouvez votre style", "Trova il tuo stile", "내 스타일 찾기"],
    ["warm minimal", "مينيماليزم دافئ", "Minimalisme chaleureux", "Minimalismo caldo", "따뜻한 미니멀"],
    ["modern organic", "عضوي عصري", "Organique moderne", "Organico moderno", "모던 오가닉"],
    ["contemporary bold", "معاصر جريء", "Contemporain audacieux", "Contemporaneo audace", "컨템퍼러리 볼드"],
    ["quiet luxury", "فخامة هادئة", "Luxe discret", "Lusso discreto", "콰이어트 럭셔리"],
    ["soft natural", "طبيعي ناعم", "Naturel doux", "Naturale morbido", "소프트 내추럴"],
    ["warm modern living", "معيشة عصرية دافئة", "Salon moderne chaleureux", "Living moderno e caldo", "따뜻한 모던 리빙"],
    ["all styles", "كل الأنماط", "Tous les styles", "Tutti gli stili", "모든 스타일"],
    ["explore all styles", "استكشف كل الأنماط", "Explorer tous les styles", "Esplora tutti gli stili", "모든 스타일 보기"],
    ["use this direction ↗", "استخدم هذا الاتجاه ↗", "Choisir cette direction ↗", "Usa questa direzione ↗", "이 방향 선택 ↗"],
    ["warm & natural", "دافئ وطبيعي", "Chaleureux et naturel", "Caldo e naturale", "따뜻하고 자연스러운"],
    ["bold & expressive", "جريء ومعبّر", "Audacieux et expressif", "Audace ed espressivo", "대담하고 표현력 있는"],
    ["quiet & refined", "هادئ وراقٍ", "Calme et raffiné", "Calmo e raffinato", "차분하고 세련된"],
    ["living room", "غرفة المعيشة", "Salon", "Soggiorno", "거실"],
    ["bedroom", "غرفة النوم", "Chambre", "Camera da letto", "침실"],
    ["dining room", "غرفة الطعام", "Salle à manger", "Sala da pranzo", "식당"],
    ["home office", "مكتب منزلي", "Bureau à domicile", "Studio domestico", "홈 오피스"],
    ["sage", "مريمية", "Sauge", "Salvia", "세이지"],
    ["ochre", "أوكر", "Ocre", "Ocra", "오커"],
    ["terracotta", "تيراكوتا", "Terre cuite", "Terracotta", "테라코타"],
    ["muted plum", "برقوق هادئ", "Prune atténué", "Prugna tenue", "차분한 플럼"],
    ["earth & clay", "أرض وطين", "Terre et argile", "Terra e argilla", "흙과 점토"],
    ["deep & dramatic", "عميق ودرامي", "Profond et dramatique", "Intenso e drammatico", "깊고 드라마틱"],
    ["light & airy", "فاتح وخفيف", "Clair et aéré", "Chiaro e arioso", "밝고 가벼운"],
    ["cairo", "القاهرة", "Le Caire", "Il Cairo", "카이로"],
    ["giza", "الجيزة", "Gizeh", "Giza", "기자"],
    ["new cairo", "القاهرة الجديدة", "Le Nouveau Caire", "Nuovo Cairo", "뉴 카이로"],
    ["alexandria", "الإسكندرية", "Alexandrie", "Alessandria", "알렉산드리아"],
    ["cairo, egypt", "القاهرة، مصر", "Le Caire, Égypte", "Il Cairo, Egitto", "이집트 카이로"],
    ["project name", "اسم المشروع", "Nom du projet", "Nome del progetto", "프로젝트 이름"],
    ["room", "الغرفة", "Pièce", "Stanza", "공간"],
    ["room type", "نوع الغرفة", "Type de pièce", "Tipo di stanza", "공간 유형"],
    ["design direction", "اتجاه التصميم", "Direction de design", "Direzione di design", "디자인 방향"],
    ["planning budget", "ميزانية التخطيط", "Budget prévisionnel", "Budget di pianificazione", "계획 예산"],
    ["planning range", "نطاق التخطيط", "Fourchette prévue", "Fascia di pianificazione", "계획 범위"],
    ["flexible estimate", "تقدير مرن", "Estimation flexible", "Stima flessibile", "유연한 추정"],
    ["sample plan", "خطة نموذجية", "Plan type", "Piano di esempio", "샘플 플랜"],
    ["color mood", "أجواء الألوان", "Ambiance des couleurs", "Atmosfera dei colori", "컬러 무드"],
    ["the feeling you want", "الإحساس الذي تريده", "Le ressenti recherché", "La sensazione che vuoi", "원하는 느낌"],
    ["your starting palette", "لوحة ألوانك المبدئية", "Votre palette de départ", "La tua palette iniziale", "시작 팔레트"],
    ["your space plan", "خطة مساحتك", "Le plan de votre espace", "Il piano del tuo spazio", "내 공간 플랜"],
    ["the hue edit", "مختارات HUE", "La sélection HUE", "La selezione HUE", "HUE 에디트"],
    ["my hue", "HUE الخاص بي", "Mon HUE", "Il mio HUE", "나의 HUE"],
    ["hue / your profile", "HUE / ملفك", "HUE / Votre profil", "HUE / Il tuo profilo", "HUE / 내 프로필"],
    ["hue / concept board", "HUE / لوحة الفكرة", "HUE / Board concept", "HUE / Concept board", "HUE / 컨셉 보드"],
    ["designed", "صُمّم", "Conçu", "Progettato", "디자인됨"],
    ["which space are we shaping?", "أي مساحة سنصمّمها؟", "Quel espace allons-nous façonner ?", "Quale spazio stiamo progettando?", "어떤 공간을 만들까요?"],
    ["which mood speaks to you?", "أي أجواء تناسبك؟", "Quelle ambiance vous parle ?", "Quale atmosfera ti parla?", "어떤 분위기가 마음에 드나요?"],
    ["which palette feels right?", "أي لوحة ألوان تناسبك؟", "Quelle palette vous convient ?", "Quale palette senti giusta?", "어떤 팔레트가 맞나요?"],
    ["what budget feels comfortable?", "ما الميزانية المريحة لك؟", "Quel budget vous convient ?", "Quale budget ti sembra adatto?", "편안한 예산은 어느 정도인가요?"],
    ["what matters most?", "ما الأهم بالنسبة لك؟", "Qu’est-ce qui compte le plus ?", "Cosa conta di più?", "가장 중요한 것은?"],
    ["find my hue", "اكتشف HUE الخاص بي", "Trouver mon HUE", "Trova il mio HUE", "나의 HUE 찾기"],
    ["save my hue profile", "احفظ ملف HUE الخاص بي", "Enregistrer mon profil HUE", "Salva il mio profilo HUE", "내 HUE 프로필 저장"],
    ["create my hue →", "أنشئ HUE الخاص بي ←", "Créer mon HUE →", "Crea il mio HUE →", "나의 HUE 만들기 →"],
    ["build my moodboard", "ابنِ لوحتي", "Créer mon moodboard", "Crea il mio moodboard", "내 무드보드 만들기"],
    ["start collecting your ideas", "ابدأ بجمع أفكارك", "Commencez à rassembler vos idées", "Inizia a raccogliere le tue idee", "아이디어 모으기 시작"],
    ["under egp 15k", "أقل من 15 ألف ج.م", "Moins de 15 k EGP", "Meno di 15k EGP", "15k EGP 미만"],
    ["under 15,000 egp", "أقل من 15,000 ج.م", "Moins de 15 000 EGP", "Meno di 15.000 EGP", "15,000 EGP 미만"],
    ["lighting", "الإضاءة", "Éclairage", "Illuminazione", "조명"],
    ["furniture & essentials", "الأثاث والأساسيات", "Mobilier et essentiels", "Arredi ed essenziali", "가구와 필수품"],
    ["materials & finishes", "الخامات والتشطيبات", "Matériaux et finitions", "Materiali e finiture", "소재와 마감"],
    ["finishing touches", "اللمسات الأخيرة", "Touches finales", "Tocchi finali", "마무리 디테일"],
    ["keep room for the unexpected.", "اترك مساحة للمفاجآت.", "Gardez de la place pour l’imprévu.", "Lascia spazio all’imprevisto.", "예상 밖의 일을 위한 여유를 두세요."],
    ["total for these pieces", "إجمالي هذه القطع", "Total de ces pièces", "Totale di questi pezzi", "이 제품들의 합계"],
    ["original pick", "الاختيار الأصلي", "Choix d’origine", "Scelta originale", "원래 선택"],
    ["pieces for your living room", "قطع لغرفة المعيشة", "Pièces pour votre salon", "Pezzi per il tuo soggiorno", "거실을 위한 제품"],
    ["3-seat sofa", "كنبة 3 مقاعد", "Canapé 3 places", "Divano a 3 posti", "3인용 소파"],
    ["coffee table", "طاولة قهوة", "Table basse", "Tavolino", "커피 테이블"],
    ["floor lamp", "أباجورة أرضية", "Lampadaire", "Lampada da terra", "플로어 램프"],
    ["wool rug", "سجادة صوف", "Tapis en laine", "Tappeto in lana", "울 러그"],
    ["approximate egp prices. tap “cheaper option” to swap a piece for a similar, lower-cost one.", "أسعار تقريبية بالجنيه. اضغط «بديل أرخص» لاستبدال القطعة بأخرى مشابهة وأقل تكلفة.", "Prix EGP approximatifs. Touchez « Option moins chère » pour remplacer une pièce par une similaire moins coûteuse.", "Prezzi EGP indicativi. Tocca «Opzione più economica» per sostituire un pezzo con uno simile e meno costoso.", "EGP 기준 대략적인 가격입니다. “더 저렴한 옵션”을 눌러 비슷한 저가 제품으로 바꿔 보세요."],
    ["your space", "مساحتك", "Votre espace", "Il tuo spazio", "내 공간"],
    ["show us the room you want to change.", "أرِنا الغرفة التي تريد تغييرها.", "Montrez-nous la pièce à transformer.", "Mostraci la stanza che vuoi cambiare.", "바꾸고 싶은 공간을 보여 주세요."],
    ["take a photo", "التقط صورة", "Prendre une photo", "Scatta una foto", "사진 찍기"],
    ["upload from gallery", "رفع من المعرض", "Importer depuis la galerie", "Carica dalla galleria", "갤러리에서 올리기"],
    ["remove photo", "حذف الصورة", "Supprimer la photo", "Rimuovi foto", "사진 삭제"],
    ["no photo yet", "لا توجد صورة بعد", "Pas encore de photo", "Nessuna foto", "아직 사진이 없습니다"],
    ["length (m)", "الطول (م)", "Longueur (m)", "Lunghezza (m)", "길이 (m)"],
    ["width (m)", "العرض (م)", "Largeur (m)", "Larghezza (m)", "너비 (m)"],
    ["height (m)", "الارتفاع (م)", "Hauteur (m)", "Altezza (m)", "높이 (m)"],
    ["what would you like to change?", "ماذا تريد أن تغيّر؟", "Que souhaitez-vous changer ?", "Cosa vorresti cambiare?", "무엇을 바꾸고 싶으세요?"],
    ["save my space", "احفظ مساحتي", "Enregistrer mon espace", "Salva il mio spazio", "내 공간 저장"],
    ["share with a designer", "شارك مع مصمم", "Partager avec un designer", "Condividi con un designer", "디자이너에게 공유"],
    ["enter length and width to see the area.", "أدخل الطول والعرض لعرض المساحة.", "Saisissez longueur et largeur pour voir la surface.", "Inserisci lunghezza e larghezza per vedere l’area.", "길이와 너비를 입력하면 면적이 표시됩니다."],
    ["find your designer", "اعثر على مصممك", "Trouvez votre designer", "Trova il tuo designer", "디자이너 찾기"],
    ["someone who gets", "شخص يفهم", "Quelqu’un qui comprend", "Qualcuno che capisce", "이해해 주는 사람"],
    ["your taste.", "ذوقك.", "vos goûts.", "i tuoi gusti.", "당신의 취향."],
    ["filter by style, then request a consultation with the engineer who fits your taste.", "صفِّ حسب الأسلوب ثم اطلب استشارة من المهندس الذي يناسب ذوقك.", "Filtrez par style, puis demandez une consultation avec l’ingénieur qui vous correspond.", "Filtra per stile, poi richiedi una consulenza con l’ingegnere più adatto al tuo gusto.", "스타일로 필터링한 뒤 취향에 맞는 엔지니어에게 상담을 요청하세요."],
    ["eng. heba", "م. هبة", "Ing. Heba", "Ing. Heba", "헤바 엔지니어"],
    ["eng. sami", "م. سامي", "Ing. Sami", "Ing. Sami", "사미 엔지니어"],
    ["eng. sara", "م. سارة", "Ing. Sara", "Ing. Sara", "사라 엔지니어"],
    ["filter projects by style", "تصفية المشاريع حسب الأسلوب", "Filtrer les projets par style", "Filtra i progetti per stile", "스타일별 프로젝트 필터"],
    ["scope", "النطاق", "Périmètre", "Ambito", "범위"],
    ["year", "السنة", "Année", "Anno", "연도"],
    ["location", "الموقع", "Lieu", "Luogo", "위치"],
    ["style", "الأسلوب", "Style", "Stile", "스타일"],
    ["full room design", "تصميم غرفة كامل", "Conception complète d’une pièce", "Progettazione completa della stanza", "전체 공간 디자인"],
    ["hue studio", "استوديو HUE", "HUE Studio", "HUE Studio", "HUE 스튜디오"],
    ["70% warm minimal · 30% modern organic, based on your palette", "70% مينيماليزم دافئ · 30% عضوي عصري، بحسب لوحة ألوانك", "70 % minimalisme chaleureux · 30 % organique moderne, d’après votre palette", "70% minimalismo caldo · 30% organico moderno, in base alla tua palette", "70% 따뜻한 미니멀 · 30% 모던 오가닉 (팔레트 기준)"],
    ["a balanced update", "تحديث متوازن", "Une mise à jour équilibrée", "Un aggiornamento equilibrato", "균형 잡힌 업데이트"],
    ["a feeling that fits.", "إحساس يناسبك.", "Un ressenti qui vous va.", "Una sensazione su misura.", "나에게 맞는 느낌."],
    ["a full, considered transformation", "تحويل كامل ومدروس", "Une transformation complète et réfléchie", "Una trasformazione completa e ponderata", "충분히 고민한 전체 변신"],
    ["a little more focus and flow", "مزيد من التركيز والانسيابية", "Un peu plus de concentration et de fluidité", "Un po’ più di concentrazione e fluidità", "조금 더 집중되고 자연스럽게"],
    ["a little more you, in every corner.", "مزيد منك في كل زاوية.", "Un peu plus de vous, dans chaque coin.", "Un po’ più te, in ogni angolo.", "구석구석 조금 더 나답게."],
    ["a place to gather and unwind", "مكان للتجمع والاسترخاء", "Un lieu pour se retrouver et se détendre", "Un posto per riunirsi e rilassarsi", "모이고 쉬어 가는 공간"],
    ["a plan that feels good.", "خطة تريحك.", "Un plan qui fait du bien.", "Un piano che ti fa stare bene.", "기분 좋은 계획."],
    ["a sample moodboard inspired by warm modern interiors. your chosen direction and notes can be saved locally in this demo.", "لوحة أفكار نموذجية مستوحاة من الديكور العصري الدافئ. يمكن حفظ اتجاهك وملاحظاتك محلياً في هذه النسخة التجريبية.", "Un moodboard d’exemple inspiré des intérieurs modernes chaleureux. Votre direction et vos notes peuvent être enregistrées localement dans cette démo.", "Un moodboard di esempio ispirato agli interni moderni e caldi. La direzione scelta e le note possono essere salvate in locale in questa demo.", "따뜻한 모던 인테리어에서 영감을 얻은 샘플 무드보드입니다. 선택한 방향과 메모는 이 데모에서 기기에 저장됩니다."],
    ["a starting direction for your bedroom, shaped around a earth & clay palette. this is a concept recommendation — refine it as you collect pieces and materials.", "اتجاه مبدئي لغرفة نومك، مبني على لوحة ألوان الأرض والطين. هذه توصية أولية — طوّرها مع جمع القطع والخامات.", "Une direction de départ pour votre chambre, autour d’une palette terre et argile. C’est une recommandation conceptuelle — affinez-la au fil de vos choix.", "Una direzione iniziale per la tua camera, costruita su una palette terra e argilla. È una proposta concettuale: perfezionala man mano che scegli pezzi e materiali.", "흙과 점토 팔레트를 바탕으로 한 침실의 시작 방향입니다. 컨셉 제안이니 제품과 소재를 고르며 다듬어 보세요."],
    ["a starting estimate helps hue keep your ideas grounded. you can refine it later.", "التقدير المبدئي يساعد HUE على إبقاء أفكارك واقعية. يمكنك تعديله لاحقاً.", "Une première estimation aide HUE à garder vos idées réalistes. Vous pourrez l’affiner plus tard.", "Una stima iniziale aiuta HUE a mantenere le tue idee concrete. Potrai perfezionarla più tardi.", "시작 예산이 있으면 HUE가 아이디어를 현실적으로 잡아 줍니다. 나중에 조정할 수 있어요."],
    ["a starting plan for your living room.", "خطة مبدئية لغرفة معيشتك.", "Un plan de départ pour votre salon.", "Un piano iniziale per il tuo soggiorno.", "거실을 위한 시작 플랜."],
    ["a starting point that feels like you.", "نقطة بداية تشبهك.", "Un point de départ qui vous ressemble.", "Un punto di partenza che ti somiglia.", "나를 닮은 시작점."],
    ["a starting point, made flexible.", "نقطة بداية مرنة.", "Un point de départ, flexible.", "Un punto di partenza flessibile.", "유연하게 만든 시작점."],
    ["a thoughtful refresh", "تجديد مدروس", "Un renouveau réfléchi", "Un rinnovamento ponderato", "세심한 리프레시"],
    ["and adds up.", "وتتراكم بذكاء.", "Et tout s’additionne.", "E i conti tornano.", "그리고 딱 맞아떨어지는."],
    ["and grounded.", "وواقعية.", "et réaliste.", "e concreto.", "그리고 현실적인."],
    ["before a room comes together, there are sketches, material choices, light studies, and little decisions that make it feel right. hue helps you bring those ideas into one clear direction.", "قبل أن تكتمل الغرفة، هناك رسومات واختيارات خامات ودراسات إضاءة وقرارات صغيرة تجعلها مريحة. يساعدك HUE على جمع هذه الأفكار في اتجاه واضح.", "Avant qu’une pièce prenne forme, il y a des croquis, des choix de matières, des études de lumière et de petites décisions qui la rendent juste. HUE vous aide à réunir ces idées dans une direction claire.", "Prima che una stanza prenda forma ci sono schizzi, scelte di materiali, studi della luce e piccole decisioni che la rendono giusta. HUE ti aiuta a riunire queste idee in una direzione chiara.", "공간이 완성되기 전에는 스케치, 소재 선택, 조명 검토, 그리고 작은 결정들이 있습니다. HUE가 그 아이디어를 하나의 분명한 방향으로 모아 드립니다."],
    ["bring color, texture, furniture, and lighting together in a living moodboard that evolves with you.", "اجمع اللون والملمس والأثاث والإضاءة في لوحة حيّة تتطور معك.", "Réunissez couleur, texture, mobilier et éclairage dans un moodboard vivant qui évolue avec vous.", "Riunisci colore, texture, arredi e luce in un moodboard vivo che cresce con te.", "색, 질감, 가구, 조명을 함께 담아 나와 함께 자라는 무드보드를 만들어 보세요."],
    ["build a thoughtful palette and collect furniture, materials, and lighting in one place.", "ابنِ لوحة ألوان مدروسة واجمع الأثاث والخامات والإضاءة في مكان واحد.", "Composez une palette réfléchie et rassemblez mobilier, matières et éclairage au même endroit.", "Costruisci una palette curata e raccogli arredi, materiali e luci in un unico posto.", "세심한 팔레트를 만들고 가구, 소재, 조명을 한곳에 모으세요."],
    ["calm, edited, warm", "هادئ ومنتقى ودافئ", "Calme, épuré, chaleureux", "Calmo, essenziale, caldo", "차분하고 정돈된 따뜻함"],
    ["calm, warm, uncluttered, with natural textures...", "هادئ ودافئ وغير مزدحم بخامات طبيعية...", "Calme, chaleureux, dégagé, avec des textures naturelles…", "Calmo, caldo, ordinato, con texture naturali…", "차분하고 따뜻하며 깔끔하고 자연스러운 질감…"],
    ["character in every detail", "شخصية في كل تفصيلة", "Du caractère dans chaque détail", "Carattere in ogni dettaglio", "디테일마다 개성을"],
    ["charcoal, walnut, and muted accents", "فحمي وجوزي ولمسات هادئة", "Charbon, noyer et accents sourds", "Antracite, noce e accenti tenui", "차콜, 월넛, 차분한 포인트"],
    ["choose the design direction you naturally gravitate toward.", "اختر اتجاه التصميم الذي تميل إليه بطبيعتك.", "Choisissez la direction de design vers laquelle vous allez naturellement.", "Scegli la direzione di design a cui ti avvicini d’istinto.", "자연스럽게 끌리는 디자인 방향을 선택하세요."],
    ["choose the look that feels right to you. your preference is saved on this device.", "اختر الشكل الذي يناسبك. يتم حفظ تفضيلك على هذا الجهاز.", "Choisissez le style qui vous convient. Votre préférence est enregistrée sur cet appareil.", "Scegli l’aspetto che senti giusto. La preferenza viene salvata su questo dispositivo.", "마음에 드는 모습을 고르세요. 설정은 이 기기에 저장됩니다."],
    ["choose the rooms, textures, and moods that speak to you. no design jargon needed.", "اختر الغرف والملمس والأجواء التي تعجبك. بدون مصطلحات تصميم معقدة.", "Choisissez les pièces, textures et ambiances qui vous parlent. Sans jargon.", "Scegli stanze, texture e atmosfere che ti parlano. Niente paroloni.", "마음에 드는 공간, 질감, 분위기를 고르세요. 어려운 용어는 필요 없어요."],
    ["collect what moves you", "اجمع ما يلهمك", "Rassemblez ce qui vous touche", "Raccogli ciò che ti emoziona", "마음을 움직이는 것을 모으세요"],
    ["color story 01", "قصة اللون 01", "Histoire de couleur 01", "Storia di colore 01", "컬러 스토리 01"],
    ["confident contrast and character", "تباين واثق وشخصية", "Contraste affirmé et caractère", "Contrasto sicuro e carattere", "자신감 있는 대비와 개성"],
    ["confident contrasts and memorable statement pieces.", "تباينات واثقة وقطع مميزة لا تُنسى.", "Des contrastes affirmés et des pièces signature mémorables.", "Contrasti sicuri e pezzi d’impatto da ricordare.", "자신감 있는 대비와 기억에 남는 포인트 가구."],
    ["deep, calm, low-glare contrast", "تباين عميق وهادئ بإبهار منخفض", "Contraste profond, calme et peu éblouissant", "Contrasto profondo, calmo e poco abbagliante", "깊고 차분하며 눈부심이 적은 대비"],
    ["e.g. my calm bedroom", "مثال: غرفة نومي الهادئة", "p. ex. ma chambre apaisante", "es. la mia camera tranquilla", "예: 나의 차분한 침실"],
    ["earth, softened.", "الأرض، بنعومة.", "La terre, adoucie.", "La terra, addolcita.", "부드러워진 흙빛."],
    ["earthy texture, gentle curves, and a grounded mood.", "ملمس ترابي ومنحنيات ناعمة وأجواء مستقرة.", "Texture terreuse, courbes douces et ambiance ancrée.", "Texture terrose, curve morbide e atmosfera concreta.", "흙의 질감, 부드러운 곡선, 안정적인 분위기."],
    ["explore design directions by mood, not by rules. save the one that feels closest to home and make it your own.", "استكشف اتجاهات التصميم حسب الإحساس لا القواعد. احفظ الأقرب لبيتك واجعله لك.", "Explorez les directions par ambiance, pas par règles. Gardez celle qui vous semble la plus proche de chez vous.", "Esplora le direzioni di design per atmosfera, non per regole. Salva quella che senti più vicina a casa e rendila tua.", "규칙이 아닌 분위기로 디자인 방향을 둘러보세요. 집처럼 느껴지는 방향을 저장해 나만의 것으로 만드세요."],
    ["find the feeling", "اعثر على الإحساس", "Trouvez le ressenti", "Trova la sensazione", "느낌을 찾아보세요"],
    ["find your point of view.", "اعثر على وجهة نظرك.", "Trouvez votre point de vue.", "Trova il tuo punto di vista.", "나만의 관점을 찾으세요."],
    ["give your board a purpose. save your project name, room, style, and the feeling you want to create.", "امنح لوحتك هدفاً. احفظ اسم مشروعك وغرفتك وأسلوبك والإحساس الذي تريده.", "Donnez un but à votre board. Enregistrez le nom du projet, la pièce, le style et le ressenti recherché.", "Dai uno scopo al tuo board. Salva nome del progetto, stanza, stile e la sensazione che vuoi creare.", "보드에 목적을 주세요. 프로젝트 이름, 공간, 스타일, 원하는 느낌을 저장하세요."],
    ["good design, real life", "تصميم جيد، حياة حقيقية", "Un bon design, la vraie vie", "Buon design, vita reale", "좋은 디자인, 현실의 삶"],
    ["great design starts with understanding you. discover your style, shape your space, and make every detail feel at home.", "التصميم الرائع يبدأ بفهمك. اكتشف أسلوبك وشكّل مساحتك واجعل كل تفصيلة تشبه بيتك.", "Un grand design commence par vous comprendre. Découvrez votre style, façonnez votre espace et sentez-vous chez vous dans chaque détail.", "Il grande design parte dal capirti. Scopri il tuo stile, dai forma al tuo spazio e fai sentire ogni dettaglio come a casa.", "좋은 디자인은 당신을 이해하는 데서 시작합니다. 스타일을 찾고, 공간을 만들고, 모든 디테일을 집처럼 느끼게 하세요."],
    ["hue home", "HUE الرئيسية", "Accueil HUE", "Home HUE", "HUE 홈"],
    ["hue turns your taste, your space, and your budget into a design direction that feels unmistakably yours.", "يحوّل HUE ذوقك ومساحتك وميزانيتك إلى اتجاه تصميم يشبهك تماماً.", "HUE transforme vos goûts, votre espace et votre budget en une direction de design qui vous ressemble.", "HUE trasforma gusto, spazio e budget in una direzione di design inconfondibilmente tua.", "HUE는 취향, 공간, 예산을 나만의 디자인 방향으로 바꿔 줍니다."],
    ["hue · home design expression", "HUE · المنزل · التصميم · التعبير", "HUE · Maison · Design · Expression", "HUE · Casa · Design · Espressione", "HUE · 홈 · 디자인 · 표현"],
    ["illustrative planning split only. actual prices vary by location, material, size, and supplier.", "توزيع تقريبي للتخطيط فقط. تختلف الأسعار الفعلية حسب الموقع والخامة والحجم والمورّد.", "Répartition indicative uniquement. Les prix réels varient selon le lieu, la matière, la taille et le fournisseur.", "Ripartizione puramente indicativa. I prezzi reali variano per luogo, materiale, dimensioni e fornitore.", "예시용 배분입니다. 실제 가격은 지역, 소재, 크기, 공급업체에 따라 다릅니다."],
    ["ivory, linen, and soft taupe", "عاجي وكتان وتوبي ناعم", "Ivoire, lin et taupe doux", "Avorio, lino e talpa morbido", "아이보리, 린넨, 소프트 토프"],
    ["keep your plan close.", "ابقَ قريباً من خطتك.", "Gardez votre plan à portée de main.", "Tieni il tuo piano a portata di mano.", "플랜을 가까이에 두세요."],
    ["let's design", "لنصمّم", "Concevons", "Progettiamo", "함께 디자인해요"],
    ["made for meals and moments", "مصمم للوجبات واللحظات", "Pensé pour les repas et les moments", "Pensato per pasti e momenti", "식사와 순간을 위한 공간"],
    ["make it comfortable", "اجعلها مريحة", "Rendez-la confortable", "Rendila confortevole", "편안하게 만드세요"],
    ["make the pieces work together.", "اجعل القطع تعمل معاً.", "Faites dialoguer les pièces.", "Fai lavorare i pezzi insieme.", "제품들이 함께 어우러지게."],
    ["modern soul", "روح عصرية", "Âme moderne", "Anima moderna", "모던한 감성"],
    ["mood / 01", "الأجواء / 01", "Ambiance / 01", "Atmosfera / 01", "무드 / 01"],
    ["more room to layer details", "مساحة أكبر لطبقات التفاصيل", "Plus de place pour superposer les détails", "Più spazio per stratificare i dettagli", "디테일을 겹겹이 더할 여유"],
    ["natural calm", "هدوء طبيعي", "Calme naturel", "Calma naturale", "자연스러운 평온"],
    ["natural materials, gentle shapes", "خامات طبيعية وأشكال ناعمة", "Matières naturelles, formes douces", "Materiali naturali, forme morbide", "자연 소재, 부드러운 형태"],
    ["natural textures, easy calm", "ملمس طبيعي وهدوء سلس", "Textures naturelles, calme tranquille", "Texture naturali, calma easy", "자연스러운 질감, 편안한 평온"],
    ["not just a pretty room.", "ليست مجرد غرفة جميلة.", "Pas juste une jolie pièce.", "Non solo una bella stanza.", "예쁜 방 이상의 공간."],
    ["or continue with", "أو تابع عبر", "ou continuer avec", "oppure continua con", "또는 다음으로 계속"],
    ["plan a space that fits", "خطط لمساحة تناسبك", "Planifiez un espace qui vous correspond", "Pianifica uno spazio su misura", "나에게 맞는 공간 계획하기"],
    ["restful, personal, and calm", "مريح وشخصي وهادئ", "Reposant, personnel et calme", "Rilassante, personale e calmo", "편안하고 개인적이며 차분한"],
    ["sage, cream, and pale oak", "مريمي وكريمي وبلوط فاتح", "Sauge, crème et chêne clair", "Salvia, crema e rovere chiaro", "세이지, 크림, 연한 오크"],
    ["sage, linen, pale oak, and a little visual quiet.", "مريمي وكتان وبلوط فاتح وقليل من الهدوء البصري.", "Sauge, lin, chêne clair et un peu de calme visuel.", "Salvia, lino, rovere chiaro e un po’ di quiete visiva.", "세이지, 린넨, 연한 오크, 그리고 약간의 시각적 고요."],
    ["save a design direction, name your project, and keep a visual starting point for your next room refresh.", "احفظ اتجاه تصميم وسمِّ مشروعك واحتفظ بنقطة بداية بصرية لتجديد غرفتك القادمة.", "Enregistrez une direction, nommez votre projet et gardez un point de départ visuel pour votre prochaine rénovation.", "Salva una direzione, dai un nome al progetto e conserva un punto di partenza visivo per il prossimo rinnovo.", "디자인 방향을 저장하고 프로젝트 이름을 정해 다음 공간 리프레시의 시작점으로 삼으세요."],
    ["save your moodboard and keep an eye on your budget as your ideas come together.", "احفظ لوحتك وتابع ميزانيتك بينما تتشكل أفكارك.", "Enregistrez votre moodboard et gardez un œil sur votre budget à mesure que vos idées prennent forme.", "Salva il moodboard e tieni d’occhio il budget mentre le idee prendono forma.", "무드보드를 저장하고 아이디어가 모이는 동안 예산도 함께 확인하세요."],
    ["set a starting budget and see one possible way to divide it across furniture, materials, lighting, and finishing touches. adjust the numbers to fit your real project.", "حدد ميزانية مبدئية وشاهد طريقة ممكنة لتوزيعها على الأثاث والخامات والإضاءة واللمسات الأخيرة. عدّل الأرقام لتناسب مشروعك الحقيقي.", "Fixez un budget de départ et voyez une façon de le répartir entre mobilier, matières, éclairage et finitions. Ajustez les chiffres à votre vrai projet.", "Imposta un budget iniziale e guarda un modo possibile di dividerlo tra arredi, materiali, luci e rifiniture. Adatta i numeri al tuo progetto reale.", "시작 예산을 정하고 가구, 소재, 조명, 마감에 나누는 한 가지 방법을 확인하세요. 실제 프로젝트에 맞게 숫자를 조정하세요."],
    ["share a few details and we’ll take it from there. you can send this by email or open it straight in whatsapp.", "شاركنا بعض التفاصيل وسنكمل نحن. يمكنك إرسالها بالبريد أو فتحها مباشرة في واتساب.", "Partagez quelques détails, on s’occupe du reste. Envoyez-les par e-mail ou ouvrez-les directement dans WhatsApp.", "Condividi qualche dettaglio e ci pensiamo noi. Puoi inviarlo via e-mail o aprirlo direttamente su WhatsApp.", "몇 가지만 알려 주시면 이어서 도와드릴게요. 이메일로 보내거나 WhatsApp으로 바로 열 수 있습니다."],
    ["simple forms, soft warmth", "أشكال بسيطة ودفء ناعم", "Formes simples, douceur chaleureuse", "Forme semplici, calore morbido", "단순한 형태, 부드러운 온기"],
    ["soft lines, honest materials", "خطوط ناعمة وخامات صادقة", "Lignes douces, matières honnêtes", "Linee morbide, materiali sinceri", "부드러운 선, 솔직한 소재"],
    ["soft lines, honest materials, and space to breathe.", "خطوط ناعمة وخامات صادقة ومساحة للتنفس.", "Lignes douces, matières honnêtes et de l’espace pour respirer.", "Linee morbide, materiali sinceri e spazio per respirare.", "부드러운 선, 솔직한 소재, 숨 쉴 공간."],
    ["start with the room you want to make feel more like you.", "ابدأ بالغرفة التي تريدها أن تشبهك أكثر.", "Commencez par la pièce que vous voulez rendre plus à vous.", "Parti dalla stanza che vuoi far sentire più tua.", "더 나답게 만들고 싶은 공간부터 시작하세요."],
    ["subtle details, tactile finishes, and timeless balance.", "تفاصيل رقيقة وتشطيبات ملموسة وتوازن لا يزول.", "Détails subtils, finitions tactiles et équilibre intemporel.", "Dettagli sottili, finiture tattili ed equilibrio senza tempo.", "섬세한 디테일, 촉감 좋은 마감, 시간을 넘는 균형."],
    ["subtle details, timeless finishes", "تفاصيل رقيقة وتشطيبات خالدة", "Détails subtils, finitions intemporelles", "Dettagli sottili, finiture senza tempo", "섬세한 디테일, 시간을 넘는 마감"],
    ["take a photo or upload one, then add the size. save it with your moodboard or share it with a designer.", "التقط صورة أو ارفع واحدة ثم أضف المقاسات. احفظها مع لوحتك أو شاركها مع مصمم.", "Prenez une photo ou importez-en une, puis ajoutez les dimensions. Enregistrez-la avec votre moodboard ou partagez-la avec un designer.", "Scatta o carica una foto, poi aggiungi le dimensioni. Salvala con il moodboard o condividila con un designer.", "사진을 찍거나 올린 뒤 크기를 입력하세요. 무드보드와 함께 저장하거나 디자이너에게 공유할 수 있어요."],
    ["terracotta, sand, and warm neutrals", "تيراكوتا ورملي وألوان محايدة دافئة", "Terre cuite, sable et neutres chauds", "Terracotta, sabbia e neutri caldi", "테라코타, 샌드, 따뜻한 뉴트럴"],
    ["texture / light / form", "الملمس / الضوء / الشكل", "Texture / lumière / forme", "Texture / luce / forma", "질감 / 빛 / 형태"],
    ["the process / 001", "العملية / 001", "Le processus / 001", "Il processo / 001", "과정 / 001"],
    ["the soft minimalist", "المينيماليست الناعم", "Le minimaliste doux", "Il minimalista morbido", "소프트 미니멀리스트"],
    ["the thinking behind the feeling", "التفكير وراء الإحساس", "La réflexion derrière le ressenti", "Il pensiero dietro la sensazione", "느낌 뒤에 있는 생각"],
    ["there is no wrong answer — pick the colors you would love to live with.", "لا توجد إجابة خاطئة — اختر الألوان التي تحب العيش معها.", "Il n’y a pas de mauvaise réponse — choisissez les couleurs avec lesquelles vous aimeriez vivre.", "Non ci sono risposte sbagliate: scegli i colori con cui ti piacerebbe vivere.", "정답은 없어요 — 함께 살고 싶은 색을 고르세요."],
    ["thoughtful choices. spaces with soul.", "اختيارات مدروسة. مساحات لها روح.", "Des choix réfléchis. Des espaces avec une âme.", "Scelte ponderate. Spazi con un’anima.", "세심한 선택. 영혼이 있는 공간."],
    ["three simple steps to move from inspiration overload to a space with intention.", "ثلاث خطوات بسيطة للانتقال من زحمة الإلهام إلى مساحة بقصد واضح.", "Trois étapes simples pour passer du trop-plein d’inspiration à un espace avec intention.", "Tre semplici passi per passare dal sovraccarico di ispirazione a uno spazio con intenzione.", "영감 과부하에서 의도가 담긴 공간으로 가는 세 가지 간단한 단계."],
    ["understated, considered, timeless", "غير متكلف ومدروس وخالد", "Sobre, réfléchi, intemporel", "Sobrio, ponderato, senza tempo", "절제되고 사려 깊으며 시간을 초월한"],
    ["warm contemporary living room with sculptural furniture and natural textures", "غرفة معيشة معاصرة دافئة بأثاث نحتي وملمس طبيعي", "Salon contemporain chaleureux avec mobilier sculptural et textures naturelles", "Soggiorno contemporaneo e caldo con arredi scultorei e texture naturali", "조각적인 가구와 자연스러운 질감의 따뜻한 컨템퍼러리 거실"],
    ["warm terracotta tones with tactile, lived-in character.", "درجات تيراكوتا دافئة بطابع ملموس ومريح.", "Tons terre cuite chaleureux au caractère tactile et habité.", "Toni terracotta caldi con un carattere tattile e vissuto.", "촉감이 살아 있는 따뜻한 테라코타 톤."],
    ["warm, airy, easy on the eyes", "دافئ وخفيف ومريح للعين", "Chaleureux, aéré, reposant pour les yeux", "Caldo, arioso, riposante per gli occhi", "따뜻하고 가벼우며 눈이 편안한"],
    ["which rooms, what you like, what isn’t working today…", "أي غرف، وما تحبه، وما لا يناسبك اليوم…", "Quelles pièces, ce que vous aimez, ce qui ne va pas aujourd’hui…", "Quali stanze, cosa ti piace, cosa non funziona oggi…", "어떤 공간인지, 좋아하는 것, 지금 불편한 점…"],
    ["you want to live in.", "تحب أن تعيش فيها.", "où vous voulez vivre.", "in cui vuoi vivere.", "살고 싶은 공간."],
    ["your budget belongs in the design conversation from day one. hue helps you explore the possibilities without losing sight of what feels comfortable.", "مكان ميزانيتك في حوار التصميم منذ اليوم الأول. يساعدك HUE على استكشاف الاحتمالات دون أن تفقد الإحساس بما يريحك.", "Votre budget a sa place dans la conversation dès le premier jour. HUE vous aide à explorer les possibles sans perdre de vue ce qui vous convient.", "Il tuo budget ha un posto nella conversazione di design fin dal primo giorno. HUE ti aiuta a esplorare le possibilità senza perdere di vista ciò che ti fa stare bene.", "예산은 첫날부터 디자인 대화의 일부입니다. HUE는 편안함을 잃지 않으면서 가능성을 탐색하도록 도와요."],
    ["your first hue profile", "ملف HUE الأول الخاص بك", "Votre premier profil HUE", "Il tuo primo profilo HUE", "나의 첫 HUE 프로필"],
    ["your journey, reimagined", "رحلتك، بتصوّر جديد", "Votre parcours, réinventé", "Il tuo percorso, reinventato", "새롭게 그려지는 나의 여정"],
    ["your next chapter starts at home", "فصلك القادم يبدأ من البيت", "Votre prochain chapitre commence chez vous", "Il tuo prossimo capitolo inizia a casa", "다음 이야기는 집에서 시작됩니다"],
    ["your personal design direction", "اتجاه تصميمك الشخصي", "Votre direction de design personnelle", "La tua direzione di design personale", "나만의 디자인 방향"],
    ["your preferences are ready to keep. you can revisit this flow and explore other directions anytime.", "تفضيلاتك جاهزة للحفظ. يمكنك العودة لهذه الخطوات واستكشاف اتجاهات أخرى في أي وقت.", "Vos préférences sont prêtes à être conservées. Vous pouvez revenir à ce parcours et explorer d’autres directions à tout moment.", "Le tue preferenze sono pronte da conservare. Puoi riprendere questo percorso ed esplorare altre direzioni in qualsiasi momento.", "선호도가 저장될 준비가 됐어요. 언제든 다시 돌아와 다른 방향을 탐색할 수 있습니다."],
    ["your taste, with a little clarity", "ذوقك، بقليل من الوضوح", "Vos goûts, avec un peu de clarté", "Il tuo gusto, con un po’ di chiarezza", "당신의 취향, 조금 더 선명하게"]
  ];
  const D = {};
  R.forEach(r => {
    D[r[0].toLowerCase()] = r.slice(1);
  });
  const ix = {
    ar: 0, fr: 1, it: 2, ko: 3
  };
  let lang = 'en';
  try {
    lang = localStorage.getItem('hueLang') || 'en';
  } catch (e) {}
  const ATTR = ['placeholder', 'aria-label', 'title'];
  function tr(s) {
    if (lang === 'en') return null;
    const k = s.replace(/\s+/g, ' ').trim().toLowerCase();
    if (D[k]) return D[k][ix[lang]];
    let m = k.match(/^(\d+ [\/\u2014] )(.+)$/);
    if (m && D[m[2]]) return m[1] + D[m[2]][ix[lang]];
    m = k.match(/^from egp (.+)$/);
    if (m) return { ar: 'من ', fr: 'À partir de ', it: 'Da ', ko: '' }[lang] + 'EGP ' + m[1] + (lang === 'ko' ? '부터' : '');
    const parts = k.split(' \u00b7 ');
    if (parts.length > 1 && parts.some(p => D[p])) return parts.map(p => (D[p] ? D[p][ix[lang]] : p)).join(' \u00b7 ');
    return null;
  }
  function node(n) {
    if (n.nodeType === 3) {
      const p = n.parentNode && n.parentNode.nodeName;
      if (/SCRIPT|STYLE|OPTION/.test(p))
        return;
      if (n.__o === undefined)
        n.__o = n.nodeValue;
      const t = tr(n.__o);
      const w = n.__o.match(/^\s*/)[0], e = n.__o.match(/\s*$/)[0];
      n.nodeValue = t ? w + t + e : n.__o;
    } else if (n.nodeType === 1) {
      ATTR.forEach(a => {
        if (!n.hasAttribute(a))
          return;
        n['__' + a] = n['__' + a] ?? n.getAttribute(a);
        const t = tr(n['__' + a]);
        n.setAttribute(a, t || n['__' + a]);
      });
      n.childNodes.forEach(node);
    }
  }
  let busy = false;
  function run() {
    busy = true;
    node(document.body);
    busy = false;
  }
  function font() {
    const f = {
      ar: 'Cairo:wght@400;600', ko: 'Noto+Sans+KR:wght@400;600'
    }[lang];
    if (f && !document.getElementById('f-' + lang)) {
      const l = document.createElement('link');
      l.id = 'f-' + lang;
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + f + '&display=swap';
      document.head.appendChild(l);
    }
  }
  function apply() {
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    font();
    run();
    const s = document.getElementById('langSel');
    if (s)
      s.value = lang;
  }
  const st = document.createElement('style');
  st.textContent = `html[lang=ar]{--serif:'Cairo',serif;--sans:'Cairo',sans-serif}html[lang=ar] body{letter-spacing:0}html[lang=ko]{--serif:'Noto Sans KR',serif;--sans:'Noto Sans KR',sans-serif}html[lang=ar] *{letter-spacing:0!important}.lang-sel{background:transparent;color:inherit;border:1px solid var(--line,rgba(255,255,255,.3));border-radius:99px;padding:8px 12px;font:500 12px var(--sans,sans-serif);cursor:pointer}.lang-sel option{color:#222}.lang-fixed{position:fixed;top:16px;right:16px;z-index:50;color:#f6efe6;background:rgba(20,14,10,.4);backdrop-filter:blur(10px)}html[dir=rtl] .lang-fixed{right:auto;left:16px}`;
  document.head.appendChild(st);
  function mount() {
    const s = document.createElement('select');
    s.id = 'langSel';
    s.className = 'lang-sel';
    s.setAttribute('aria-label', 'Language');
    s.innerHTML = L.map(l => `<option value="${l[0]}">${l[1]}</option>`).join('');
    s.onchange = () => {
      lang = s.value;
      try {
        localStorage.setItem('hueLang', lang);
      } catch (e) {}
      apply();
    };
    const h = document.querySelector('.header-actions');
    if (h)
      h.prepend(s);
    else {
      s.classList.add('lang-fixed');
      document.body.appendChild(s);
    }
  }
  function start() {
    mount();
    apply();
    new MutationObserver(m => {
      if (busy || lang === 'en')
        return;
      run();
    }).observe(document.body, {
      childList: true, subtree: true
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
