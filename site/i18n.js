/* The Morning Button: texts of the page in every language.
 * The daily story itself is translated each morning (see config/languages.txt);
 * this file only holds the fixed texts: button, messages and footer.
 * {source} and {date} are filled in by the page.
 * Everything after the = sign below must stay valid JSON (the self-check reads it).
 */
window.MORNING_I18N = {
  "en": {
    "name": "English",
    "locale": "en-GB",
    "dir": "ltr",
    "strings": {
      "language": "Language",
      "tagline": "One good news story a day.",
      "press": "Press for today's good news",
      "more": "One more?",
      "comeBack": "That's today's good news. Come back tomorrow.",
      "loadFailed": "Sorry, the good news didn't load. Please check your connection and try again.",
      "today": "Today",
      "meta": "From {source}, published {date}",
      "note": "This is the most recent story. A new one usually arrives each morning.",
      "read": "Read the full story",
      "readHidden": "on the publisher's website",
      "footerAbout": "A new story arrives every morning, around 06:17 Rome time. Stories are chosen and summarised by AI (Claude) from good-news websites, and each one links to the original article.",
      "footerPromise": "No ads, no tracking, no accounts."
    }
  },
  "zh": {
    "name": "中文（简体）",
    "locale": "zh-Hans",
    "dir": "ltr",
    "strings": {
      "language": "语言",
      "tagline": "每天一则好消息。",
      "press": "点击查看今天的好消息",
      "more": "再来一则？",
      "comeBack": "这就是今天的好消息。明天再来吧。",
      "loadFailed": "抱歉，消息没有加载成功。请检查网络连接后重试。",
      "today": "今天",
      "meta": "来源：{source}，发布于{date}",
      "note": "这是最新的一则消息。新消息通常每天早上发布。",
      "read": "阅读全文（英文）",
      "readHidden": "（发布方网站）",
      "footerAbout": "每天早上罗马时间 06:17 左右发布一则新消息。消息由人工智能（Claude）从好消息网站中挑选、总结并翻译，每则都附有原文链接。",
      "footerPromise": "没有广告，没有追踪，无需注册账号。"
    }
  },
  "hi": {
    "name": "हिन्दी",
    "locale": "hi-IN",
    "dir": "ltr",
    "strings": {
      "language": "भाषा",
      "tagline": "हर दिन एक अच्छी ख़बर।",
      "press": "आज की अच्छी ख़बर के लिए दबाएँ",
      "more": "एक और?",
      "comeBack": "यही आज की अच्छी ख़बर है। कल फिर आइए।",
      "loadFailed": "माफ़ कीजिए, ख़बर लोड नहीं हो पाई। कृपया अपना कनेक्शन जाँचें और फिर से कोशिश करें।",
      "today": "आज",
      "meta": "{source} से, {date} को प्रकाशित",
      "note": "यह सबसे ताज़ा ख़बर है। आम तौर पर हर सुबह एक नई ख़बर आती है।",
      "read": "पूरी ख़बर पढ़ें (अंग्रेज़ी में)",
      "readHidden": "प्रकाशक की वेबसाइट पर",
      "footerAbout": "हर सुबह, रोम के समय के अनुसार लगभग 06:17 बजे, एक नई ख़बर आती है। ख़बरें अच्छी ख़बरों वाली वेबसाइटों से एआई (Claude) द्वारा चुनी, संक्षेप में लिखी और अनुवादित की जाती हैं, और हर ख़बर के साथ मूल लेख का लिंक होता है।",
      "footerPromise": "कोई विज्ञापन नहीं, कोई ट्रैकिंग नहीं, कोई खाता नहीं।"
    }
  },
  "es": {
    "name": "Español",
    "locale": "es-ES",
    "dir": "ltr",
    "strings": {
      "language": "Idioma",
      "tagline": "Una buena noticia al día.",
      "press": "Pulsa para ver la buena noticia de hoy",
      "more": "¿Otra más?",
      "comeBack": "Esa es la buena noticia de hoy. Vuelve mañana.",
      "loadFailed": "Lo sentimos, la noticia no se ha cargado. Comprueba tu conexión e inténtalo de nuevo.",
      "today": "Hoy",
      "meta": "De {source}, publicada el {date}",
      "note": "Esta es la noticia más reciente. Normalmente llega una nueva cada mañana.",
      "read": "Leer la noticia completa (en inglés)",
      "readHidden": "en el sitio web del medio",
      "footerAbout": "Cada mañana, hacia las 06:17 hora de Roma, llega una noticia nueva. Una inteligencia artificial (Claude) elige, resume y traduce las noticias a partir de sitios de buenas noticias, y cada una enlaza con el artículo original.",
      "footerPromise": "Sin anuncios, sin rastreo, sin cuentas."
    }
  },
  "ar": {
    "name": "العربية",
    "locale": "ar",
    "dir": "rtl",
    "strings": {
      "language": "اللغة",
      "tagline": "خبر سار واحد كل يوم.",
      "press": "اضغط لتقرأ خبر اليوم السار",
      "more": "خبر آخر؟",
      "comeBack": "هذا هو خبر اليوم السار. عُد غدًا.",
      "loadFailed": "عذرًا، لم يتم تحميل الخبر. يُرجى التحقق من اتصالك والمحاولة مرة أخرى.",
      "today": "اليوم",
      "meta": "من {source}، نُشر في {date}",
      "note": "هذا أحدث خبر. عادةً ما يصل خبر جديد كل صباح.",
      "read": "اقرأ الخبر كاملًا (بالإنجليزية)",
      "readHidden": "على موقع الناشر",
      "footerAbout": "يصل خبر جديد كل صباح، نحو الساعة 06:17 بتوقيت روما. يختار الذكاء الاصطناعي (Claude) الأخبار من مواقع الأخبار السارة ويلخّصها ويترجمها، ويرتبط كل خبر بالمقال الأصلي.",
      "footerPromise": "بلا إعلانات، بلا تتبّع، بلا حسابات."
    }
  },
  "fr": {
    "name": "Français",
    "locale": "fr-FR",
    "dir": "ltr",
    "strings": {
      "language": "Langue",
      "tagline": "Une bonne nouvelle par jour.",
      "press": "Appuyez pour la bonne nouvelle du jour",
      "more": "Encore une\u00a0?",
      "comeBack": "C'est la bonne nouvelle du jour. Revenez demain.",
      "loadFailed": "Désolé, la nouvelle ne s'est pas chargée. Vérifiez votre connexion et réessayez.",
      "today": "Aujourd'hui",
      "meta": "Source\u00a0: {source}, publié le {date}",
      "note": "C'est la nouvelle la plus récente. Une nouvelle arrive en général chaque matin.",
      "read": "Lire l'article complet (en anglais)",
      "readHidden": "sur le site de l'éditeur",
      "footerAbout": "Une nouvelle histoire arrive chaque matin, vers 06:17 heure de Rome. Les histoires sont choisies, résumées et traduites par une IA (Claude) à partir de sites de bonnes nouvelles, et chacune renvoie à l'article original.",
      "footerPromise": "Pas de publicité, pas de pistage, pas de compte."
    }
  },
  "bn": {
    "name": "বাংলা",
    "locale": "bn-BD",
    "dir": "ltr",
    "strings": {
      "language": "ভাষা",
      "tagline": "প্রতিদিন একটি ভালো খবর।",
      "press": "আজকের ভালো খবর দেখতে চাপুন",
      "more": "আরেকটা?",
      "comeBack": "এটাই আজকের ভালো খবর। আগামীকাল আবার আসুন।",
      "loadFailed": "দুঃখিত, খবরটি লোড হয়নি। আপনার সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
      "today": "আজ",
      "meta": "{source} থেকে, প্রকাশিত {date}",
      "note": "এটি সবচেয়ে সাম্প্রতিক খবর। সাধারণত প্রতিদিন সকালে একটি নতুন খবর আসে।",
      "read": "পুরো খবরটি পড়ুন (ইংরেজিতে)",
      "readHidden": "প্রকাশকের ওয়েবসাইটে",
      "footerAbout": "প্রতিদিন সকালে, রোমের সময় অনুযায়ী প্রায় 06:17-এ, একটি নতুন খবর আসে। ভালো খবরের ওয়েবসাইট থেকে এআই (Claude) খবরগুলো বেছে নেয়, সংক্ষেপ করে ও অনুবাদ করে, এবং প্রতিটি খবরের সঙ্গে মূল নিবন্ধের লিংক থাকে।",
      "footerPromise": "কোনো বিজ্ঞাপন নেই, কোনো ট্র্যাকিং নেই, কোনো অ্যাকাউন্ট নেই।"
    }
  },
  "pt": {
    "name": "Português",
    "locale": "pt-BR",
    "dir": "ltr",
    "strings": {
      "language": "Idioma",
      "tagline": "Uma boa notícia por dia.",
      "press": "Toque para ver a boa notícia de hoje",
      "more": "Mais uma?",
      "comeBack": "Essa é a boa notícia de hoje. Volte amanhã.",
      "loadFailed": "Desculpe, a notícia não carregou. Verifique sua conexão e tente novamente.",
      "today": "Hoje",
      "meta": "De {source}, publicada em {date}",
      "note": "Esta é a notícia mais recente. Normalmente chega uma nova a cada manhã.",
      "read": "Ler o artigo completo (em inglês)",
      "readHidden": "no site da publicação",
      "footerAbout": "Uma nova notícia chega toda manhã, por volta das 06:17, horário de Roma. As notícias são escolhidas, resumidas e traduzidas por uma IA (Claude) a partir de sites de boas notícias, e cada uma leva ao artigo original.",
      "footerPromise": "Sem anúncios, sem rastreamento, sem contas."
    }
  },
  "ru": {
    "name": "Русский",
    "locale": "ru-RU",
    "dir": "ltr",
    "strings": {
      "language": "Язык",
      "tagline": "Одна хорошая новость в день.",
      "press": "Нажмите, чтобы узнать хорошую новость дня",
      "more": "Ещё одну?",
      "comeBack": "Это хорошая новость на сегодня. Возвращайтесь завтра.",
      "loadFailed": "К сожалению, новость не загрузилась. Проверьте подключение и попробуйте ещё раз.",
      "today": "Сегодня",
      "meta": "Источник: {source}, опубликовано {date}",
      "note": "Это самая свежая новость. Обычно новая появляется каждое утро.",
      "read": "Читать статью полностью (на английском)",
      "readHidden": "на сайте издателя",
      "footerAbout": "Каждое утро, около 06:17 по римскому времени, появляется новая история. Истории выбирает, кратко пересказывает и переводит ИИ (Claude) на основе сайтов с хорошими новостями, и каждая ведёт на оригинальную статью.",
      "footerPromise": "Без рекламы, без отслеживания, без регистрации."
    }
  },
  "id": {
    "name": "Bahasa Indonesia",
    "locale": "id-ID",
    "dir": "ltr",
    "strings": {
      "language": "Bahasa",
      "tagline": "Satu kabar baik setiap hari.",
      "press": "Tekan untuk kabar baik hari ini",
      "more": "Satu lagi?",
      "comeBack": "Itulah kabar baik hari ini. Kembali lagi besok.",
      "loadFailed": "Maaf, kabar tidak berhasil dimuat. Periksa koneksi Anda dan coba lagi.",
      "today": "Hari ini",
      "meta": "Dari {source}, terbit {date}",
      "note": "Ini kabar terbaru. Kabar baru biasanya datang setiap pagi.",
      "read": "Baca berita selengkapnya (dalam bahasa Inggris)",
      "readHidden": "di situs web penerbit",
      "footerAbout": "Kabar baru datang setiap pagi, sekitar pukul 06:17 waktu Roma. Kabar dipilih, diringkas, dan diterjemahkan oleh AI (Claude) dari situs-situs kabar baik, dan setiap kabar terhubung ke artikel aslinya.",
      "footerPromise": "Tanpa iklan, tanpa pelacakan, tanpa akun."
    }
  },
  "ur": {
    "name": "اردو",
    "locale": "ur-PK",
    "dir": "rtl",
    "strings": {
      "language": "زبان",
      "tagline": "ہر دن ایک اچھی خبر۔",
      "press": "آج کی اچھی خبر کے لیے دبائیں",
      "more": "ایک اور؟",
      "comeBack": "یہی آج کی اچھی خبر ہے۔ کل دوبارہ آئیں۔",
      "loadFailed": "معذرت، خبر لوڈ نہیں ہو سکی۔ براہِ کرم اپنا کنکشن چیک کریں اور دوبارہ کوشش کریں۔",
      "today": "آج",
      "meta": "{source} سے، {date} کو شائع ہوئی",
      "note": "یہ سب سے تازہ خبر ہے۔ عام طور پر ہر صبح ایک نئی خبر آتی ہے۔",
      "read": "پوری خبر پڑھیں (انگریزی میں)",
      "readHidden": "ناشر کی ویب سائٹ پر",
      "footerAbout": "ہر صبح، روم کے وقت کے مطابق تقریباً 06:17 پر، ایک نئی خبر آتی ہے۔ مصنوعی ذہانت (Claude) اچھی خبروں کی ویب سائٹس سے خبریں منتخب کرتی ہے، ان کا خلاصہ اور ترجمہ کرتی ہے، اور ہر خبر اصل مضمون سے منسلک ہوتی ہے۔",
      "footerPromise": "نہ اشتہار، نہ ٹریکنگ، نہ اکاؤنٹ۔"
    }
  },
  "de": {
    "name": "Deutsch",
    "locale": "de-DE",
    "dir": "ltr",
    "strings": {
      "language": "Sprache",
      "tagline": "Jeden Tag eine gute Nachricht.",
      "press": "Drücken für die gute Nachricht des Tages",
      "more": "Noch eine?",
      "comeBack": "Das ist die gute Nachricht von heute. Komm morgen wieder.",
      "loadFailed": "Leider konnte die Nachricht nicht geladen werden. Bitte prüfe deine Verbindung und versuche es erneut.",
      "today": "Heute",
      "meta": "Von {source}, veröffentlicht am {date}",
      "note": "Das ist die neueste Nachricht. Normalerweise kommt jeden Morgen eine neue.",
      "read": "Ganzen Artikel lesen (auf Englisch)",
      "readHidden": "auf der Website des Verlags",
      "footerAbout": "Jeden Morgen gegen 06:17 Uhr römischer Zeit erscheint eine neue Nachricht. Die Nachrichten werden von einer KI (Claude) aus Good-News-Websites ausgewählt, zusammengefasst und übersetzt, und jede verlinkt auf den Originalartikel.",
      "footerPromise": "Keine Werbung, kein Tracking, keine Konten."
    }
  },
  "ja": {
    "name": "日本語",
    "locale": "ja-JP",
    "dir": "ltr",
    "strings": {
      "language": "言語",
      "tagline": "毎日ひとつ、いいニュースを。",
      "press": "押して今日のいいニュースを見る",
      "more": "もうひとつ？",
      "comeBack": "これが今日のいいニュースです。また明日来てください。",
      "loadFailed": "申し訳ありません。ニュースを読み込めませんでした。接続を確認して、もう一度お試しください。",
      "today": "今日",
      "meta": "出典：{source}（{date}公開）",
      "note": "これは最新のニュースです。新しいニュースは通常毎朝届きます。",
      "read": "記事全文を読む（英語）",
      "readHidden": "（発行元のサイト）",
      "footerAbout": "毎朝、ローマ時間の06:17ごろに新しいニュースが届きます。ニュースはAI（Claude）がグッドニュースのサイトから選び、要約し、翻訳しています。どのニュースにも元の記事へのリンクがあります。",
      "footerPromise": "広告なし、追跡なし、アカウント不要。"
    }
  },
  "it": {
    "name": "Italiano",
    "locale": "it-IT",
    "dir": "ltr",
    "strings": {
      "language": "Lingua",
      "tagline": "Una bella notizia al giorno.",
      "press": "Premi per la bella notizia di oggi",
      "more": "Un'altra?",
      "comeBack": "Questa è la bella notizia di oggi. Torna domani.",
      "loadFailed": "Spiacenti, la notizia non si è caricata. Controlla la connessione e riprova.",
      "today": "Oggi",
      "meta": "Da {source}, pubblicata il {date}",
      "note": "Questa è la notizia più recente. Di solito ne arriva una nuova ogni mattina.",
      "read": "Leggi l'articolo completo (in inglese)",
      "readHidden": "sul sito dell'editore",
      "footerAbout": "Ogni mattina, verso le 06:17 ora di Roma, arriva una nuova notizia. Le notizie sono scelte, riassunte e tradotte da un'intelligenza artificiale (Claude) a partire da siti di buone notizie, e ognuna rimanda all'articolo originale.",
      "footerPromise": "Niente pubblicità, niente tracciamento, niente account."
    }
  }
};
