/* Sphere home page — behaviour + language engine.
   One template, one English wording list; English fills any missing line.
   Wallet and friend-page logic lives on their own pages. */
var STRINGS = window.SPHERE_STRINGS;
/* Privacy + deletion pages wording: English master (November policy wording with
   milestone-2 brief updates); fr/ar interim until the translation endpoint. */
(function mergeLegalStrings(){
  var S = window.SPHERE_STRINGS;
  var L = {
    en:{ pv_title:"Sphere privacy policy",
  pv2_001:"Sphere privacy policy",
  pv2_002:"Last updated: 27 December 2026",
  pv2_003:"Capture files stay on your phone. Framing and Sorting send a capture’s text to Sphere Cloud. Cloud Reading sends its image.",
  pv2_004:"Who we are",
  pv2_005:"Sphere is published by Yacine Zairi, who is responsible for how your personal data is used (the “data controller”). For any question about this policy or your data, write to Yacine@kubeai.info.",
  pv2_006:"Minimum age",
  pv2_007:"Sphere is for people aged 16 or over. If you are under 16, please do not create an account. If you believe someone under 16 has created one, write to Yacine@kubeai.info and we will delete it.",
  pv2_008:"What Sphere does",
  pv2_009:"Sphere is a floating capture tool for Android. A small sphere floats over your other apps. You use it to take screenshots, long auto-scrolled screenshots and screen recordings. Sphere turns them into titled text. It can also file captures into projects and write a prompt for an AI tool from a capture. This policy calls that prompt a “message”.",
  pv2_010:"What stays on your phone",
  pv2_011:"**Your files.** Recordings, screenshots, their text and the messages Sphere writes are saved on your phone, in Download/Sphere. They stay until you delete them.",
  pv2_012:"**Screen recording.** Sphere shows its own explanation, then Android asks for your consent. Sphere records until you stop. A recording can show anything on screen, including other apps.",
  pv2_013:"**Accessibility service.** Sphere uses it to scroll and take screenshots during a capture you started. Reading on-screen text directly is optional and off by default. If you turn it on, Sphere asks first, then reads the text on screen only during a capture.",
  pv2_014:"**What Sphere learns about Framing.** Sphere counts what you do with its messages, and keeps some messages you accepted as style examples. It keeps this separately by project, Framing variant and level.",
  pv2_015:"**Your Framing variant.** Your choice in Settings, the variant each folder remembers, and the list of variants offered to your account.",
  pv2_016:"**Technical notes.** Sphere keeps short logs and usage counts on your phone. It does not send them to us.",
  pv2_017:"You can clear the learning and each folder’s variant in Settings, under Languages, with “Clear what Sphere learned”. This does not change your Framing variant choice.",
  pv2_018:"When you use a Sphere Cloud feature, some of this content is sent for processing. The next section says exactly what.",
  pv2_019:"What Sphere sends for processing",
  pv2_020:"Sphere Cloud is Sphere’s own online service. It runs on Google Cloud.",
  pv2_021:"Framing",
  pv2_022:"Framing writes a prompt for an AI tool from your capture. It asks before it first sends anything, and you can turn it off in Settings. While it is on, Sphere sends each new capture that has text automatically. It can send:",
  pv2_023:"the capture’s text and header facts, such as the source app and the time of the capture;",
  pv2_024:"project details, other project names and titles of recent captures;",
  pv2_025:"your learned Framing hints (style examples and usual level);",
  pv2_026:"your chosen level and language, and how the text was read;",
  pv2_027:"the ID of your Framing variant, when variants are available to you. Standard sends no variant ID.",
  pv2_028:"If a capture does not fit the variant you chose, Sphere Cloud processes the same request a second time to write it as Standard. Nothing more is sent from your phone.",
  pv2_029:"When Framing writes your message, Sphere replaces passwords, keys, tokens and account or card numbers it finds with “[hidden]” before showing the message to you. For keys and numbers, the last four characters can stay visible. This applies to the message Sphere writes, not to the capture text sent for processing. It may miss some, so check a message before you share it.",
  pv2_030:"Sorting",
  pv2_031:"Sorting files your captures into project folders. It sends the text of the captures to sort, your project names, titles of recent captures, and the ID of your Framing variant when variants are available to you. The titles come from the names of your capture files. The text includes the source app and the time of the capture.",
  pv2_032:"Sorting asks before it first sends anything, when you tap Organise. It starts only if you turn it on. From then on, Sphere can also sort new captures in the background, without asking each time and even when Framing is off. Sorting has no switch of its own in Settings. To stop it, sign out of Sphere, or clear Sphere’s app data in Android’s settings. If you only sign out, Sorting continues when you sign in again.",
  pv2_033:"Cloud Reading",
  pv2_034:"Cloud Reading reads handwriting, languages your phone cannot read, and captures you ask Sphere to read again. It is off by default, asks before it first sends anything, and can be turned off in Settings. It sends images of the capture, in slices, and the name of the source app. It does not send the whole recording.",
  pv2_035:"Other people’s information",
  pv2_036:"A capture can show information about other people, such as a chat. If you use a Sphere Cloud feature on it, that information is processed in the same way as yours.",
  pv2_037:"Sphere’s own wording",
  pv2_038:"Sphere Cloud also translates the app’s own wording. This sends no capture, message or account details.",
  pv2_039:"AI providers",
  pv2_040:"Sphere uses AI providers to process captures when you use Framing, Sorting or Cloud Reading. They process this content for us, to provide the feature you asked for. The current providers are listed below, with what each one receives, where it processes the data and how long it keeps it. We will update this list before a new provider receives your captures.",
  pv2_041:"Provider",
  pv2_042:"Used for",
  pv2_043:"Receives",
  pv2_044:"Where",
  pv2_045:"Kept for",
  pv2_046:"Google Cloud",
  pv2_047:"Framing, Sorting, Cloud Reading and project summaries",
  pv2_048:"Capture text, project details, Framing hints, saved messages, and image slices for Cloud Reading",
  pv2_049:"European Union",
  pv2_050:"Up to 24 hours in a temporary cache. If Google’s automated safety checks flag a request, Google may keep it for up to 90 days to investigate misuse",
  pv2_051:"Your Sphere account and what Sphere saves",
  pv2_052:"You need an account to capture. You sign in with an email address and password, or with your Google account. Sign-in runs on Firebase Authentication, a Google service. Passwords are handled by Firebase and are never visible to us. If you sign in with Google, Google shares your basic account details with Sphere.",
  pv2_053:"Sphere Cloud keeps:",
  pv2_054:"**Your sign-in details:** your email address, a unique account ID and the name Sphere calls you.",
  pv2_055:"**Saved messages and project summaries.** If you copy or share a Framing message in a named project, Sphere saves that message with the project name and updates the project summary automatically. The message and the summary can both contain details from the capture. The variant ID is not saved with them.",
  pv2_056:"**Your plan and usage records,** such as how many framings you used this month.",
  pv2_057:"**Wallet and codes:** your gift cards, whether each one was used and when, the gift cards and promo codes you redeem, and the times of recent wrong codes.",
  pv2_058:"**Purchases.** If you buy Plus, you pay through Google Play, and Sphere gives Google Play your Sphere account ID so the purchase can be matched to you. Sphere keeps the Google Play purchase token it uses to check your plan, and a record that links the purchase to your account. Sphere does not receive your payment details.",
  pv2_059:"For Framing, Sorting and Cloud Reading, Sphere does not save raw capture text or images in its cloud database. This does not cover a saved message or project summary.",
  pv2_060:"Wallet gift cards",
  pv2_061:"When a friend redeems one of your gift cards, Sphere shows you only that it was used and when. It never shows you who redeemed it. The name you may add to a card is drawn into the image on your phone only. It is not saved and never sent to Sphere.",
  pv2_062:"Technical logs",
  pv2_063:"**Sign-in.** Firebase processes your IP address and device and app information to keep sign-in secure.",
  pv2_064:"**App check.** Google Play Integrity and Firebase App Check confirm that a request comes from a genuine copy of Sphere.",
  pv2_065:"**Sphere Cloud requests.** Each request leaves a log entry in Google Cloud with your IP address, your device’s user agent, the address called, the time, the result and the size. Sphere adds details such as the level, language, Framing variant, timings and counts. Sphere’s log entries are not designed to hold capture text, but we cannot rule out that an error message quotes part of a request.",
  pv2_066:"**Copies in GitHub.** Each time we update Sphere Cloud, selected log details are copied to our private workspace on GitHub, to check that the service works. These are times, status, timings, counts, level, language and error or system messages. IP addresses, email addresses and account IDs are not among the details we select. We cannot rule out that an error message quotes part of a request.",
  pv2_067:"Who receives your data",
  pv2_068:"**Google** (Google Cloud, Firebase and Play Integrity) runs Sphere Cloud, sign-in, the database, the logs and the AI processing for us.",
  pv2_069:"**Google Play** handles purchases, and passes a gift code to Sphere when you install from a gift link. Google also provides Google sign-in. Google’s own privacy policy covers these services.",
  pv2_070:"**GitHub** holds the log copies described above and hosts this website.",
  pv2_071:"We do not sell your data. We may disclose data if the law requires it.",
  pv2_072:"Where data is processed",
  pv2_073:"Data",
  pv2_074:"Where",
  pv2_075:"Sign-in",
  pv2_076:"United States",
  pv2_077:"Account records: plan, usage, Wallet and purchase records, project names, saved messages and project summaries",
  pv2_078:"United States",
  pv2_079:"Sphere Cloud’s servers",
  pv2_080:"Belgium",
  pv2_081:"AI processing for Framing, Sorting, Cloud Reading and project summaries",
  pv2_082:"European Union",
  pv2_083:"Technical logs in Google Cloud",
  pv2_084:"Google’s global log storage, which can be in any country where Google has data centres",
  pv2_085:"Log copies in GitHub",
  pv2_086:"United States and other places where GitHub operates",
  pv2_087:"Safeguards for data outside the European Union",
  pv2_088:"**Google, United States.** The European Commission has decided that companies certified under the EU-U.S. Data Privacy Framework protect personal data adequately. Google LLC is certified, and Google’s [data processing terms](https://cloud.google.com/terms/data-processing-addendum) rely on this framework for transfers to the United States.",
  pv2_089:"**Google, other countries.** Where a country has no such decision, Google’s terms apply the European Commission’s standard contractual clauses.",
  pv2_090:"**GitHub.** GitHub states in its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) that it is certified under the same framework and also uses the standard contractual clauses.",
  pv2_091:"Write to Yacine@kubeai.info if you want to know more about these safeguards or where to find a copy.",
  pv2_092:"How long Sphere keeps data",
  pv2_093:"Data",
  pv2_094:"Kept for",
  pv2_095:"Captures and other files on your phone",
  pv2_096:"Until you delete them",
  pv2_097:"Framing variant choice, folder variants and learning on your phone",
  pv2_098:"Until you change or clear them, or delete the app’s data",
  pv2_099:"Account records, saved messages and project summaries",
  pv2_100:"Until you delete your account. Google then removes deleted data from its systems within 180 days at most, unless the law requires it to be kept",
  pv2_101:"Sign-in account",
  pv2_102:"Until you delete your account. Firebase then removes it from Google’s live and backup systems within 180 days",
  pv2_103:"Sign-in IP addresses",
  pv2_104:"A few weeks",
  pv2_105:"Content sent for AI processing",
  pv2_106:"See the table under “AI providers”",
  pv2_107:"Sphere Cloud logs, including IP addresses",
  pv2_108:"30 days",
  pv2_109:"Log copies in GitHub",
  pv2_110:"A limited period, which is 90 days by default on GitHub",
  pv2_111:"Emails you send us",
  pv2_112:"As long as we need them to deal with your request",
  pv2_113:"Google Play purchases",
  pv2_114:"Google Play keeps its own records",
  pv2_115:"Sphere does not make its own backups of the cloud database. Google Cloud also keeps a separate record of administrator changes to our systems for 400 days. It is a record of our own actions, not of how you use Sphere.",
  pv2_116:"Why we are allowed to use your data",
  pv2_117:"EU data protection law (GDPR) requires a legal reason, called a lawful basis, for each use of personal data. These are ours.",
  pv2_118:"To provide the service you asked for (contract, Article 6(1)(b))",
  pv2_119:"Creating your account and signing you in.",
  pv2_120:"Keeping your plan and usage records, and checking your Plus purchase with Google Play.",
  pv2_121:"Running Wallet gift cards and promo codes.",
  pv2_122:"Saving the Framing messages you copy or share in a named project, and updating that project’s summary.",
  pv2_123:"With your consent (Article 6(1)(a))",
  pv2_124:"Sending capture content and the related details described above to Sphere Cloud for Framing, Sorting and Cloud Reading.",
  pv2_125:"You can withdraw your consent at any time. For Framing and Cloud Reading, turn the feature off in Settings. For Sorting, follow the steps under “Sorting” above. This does not affect processing that has already taken place.",
  pv2_126:"For our legitimate interests (Article 6(1)(f))",
  pv2_127:"Keeping sign-in, Sphere Cloud and this website secure and working, including through technical logs.",
  pv2_128:"Preventing misuse of accounts, gift cards and promo codes.",
  pv2_129:"Answering you when you write to us.",
  pv2_130:"You can object to these uses by writing to Yacine@kubeai.info.",
  pv2_131:"Without the sign-in details, we cannot give you an account. Everything sent for Framing, Sorting and Cloud Reading is optional. Sphere does not make automated decisions that have legal or similarly significant effects on you.",
  pv2_132:"Deleting your account",
  pv2_133:"Go to Settings, then Account, then Delete account, or follow the steps on the [Delete your account](../deletion/) page. If you have Plus, cancel it in Google Play first. Deleting your account does not cancel a subscription.",
  pv2_134:"Deleting your account removes your sign-in and all records under your account: projects and summaries, saved messages, plan, usage and Wallet records, linked purchase records, and records of codes you redeemed. Your gift cards are deleted too. Cards you already shared stop working, and a friend’s running free Plus period continues. If you redeemed a friend’s card, the link to your account is removed, and your friend still sees that the card was used and when.",
  pv2_135:"Log entries are not deleted with your account. They expire after the periods above.",
  pv2_136:"Your captures, Framing variant choice, folder variants and Framing learning stay on your phone. Deleting your account does not delete them.",
  pv2_137:"Your rights (EU/EEA)",
  pv2_138:"You can ask for a copy of your data, ask us to correct it, or ask us to delete it. Depending on the lawful basis, you can also object, ask us to restrict how we use your data, or ask for a copy in a format you can take to another service. Write to Yacine@kubeai.info. You can also complain to your national data protection authority, such as the CNIL in France.",
  pv2_139:"What Sphere does not collect",
  pv2_140:"No phone numbers, no contacts, no location, no advertising IDs. The app has no ads, no analytics service, no crash reporting service and no tracking. Your captures may still show such details if they were on your screen.",
  pv2_141:"Website privacy",
  pv2_142:"**Language.** This website remembers your language choice in your browser’s local storage. It stays on your device. You can clear it in your browser settings.",
  pv2_143:"**Hosting.** This site is hosted on GitHub Pages. GitHub may log your IP address, your browser, the page you visited and the time, to run and secure the site.",
  pv2_144:"**Fonts.** Pages load their fonts from Google Fonts, and the gift page loads them from jsDelivr. Your browser contacts these services directly, so they receive your IP address and browser details.",
  pv2_145:"**Gift links.** A gift link contains its code in the page address, so GitHub’s log may include it. The gift page shows the code on your device and does not send it to Sphere Cloud. If you tap Google Play, the code is passed on so Sphere can fill it in for you.",
  pv2_146:"**No tracking.** This site has no ads, no analytics and no tracking cookies.",
  pv2_147:"If you joined the waiting list, the [waiting-list privacy notice](../waitlist-notice/) covers that data.",
  pv2_148:"Languages",
  pv2_149:"This policy is written in English. A translation is provided for convenience. If the two differ, the English version applies.",
  pv2_150:"Changes",
  pv2_151:"When this policy changes, the “Last updated” date changes too.",
  dv_title:"Delete your Sphere account",
  dv_h1:"Delete your Sphere account",
  dv_app_h:"In the app",
  dv_app_b:"Open Settings, then tap Delete account. You may need to sign in again to confirm it is you.",
  dv_plus_h:"If you have Sphere Plus",
  dv_plus_b:"Cancel it in Google Play first. Deleting your account does not cancel a subscription.",
  dv_del_h:"What is deleted",
  dv_del_1:"Your plan, your usage counts, your project names, and the messages and project summaries you saved.",
  dv_del_2:"Your sign-in. It is deleted from Firebase Authentication, and Google removes it from its live and backup systems within 180 days.",
  dv_del_3:"Your Wallet gift codes. Cards already shared stop working, and a friend’s running free Plus period continues.",
  dv_del_4:"Google removes deleted account data from its systems within 180 days at most, unless the law requires it to be kept.",
  dv_keep_h:"What is not deleted",
  dv_keep_1:"Your captures. They are files on your phone, in Download/Sphere, and they stay until you delete them.",
  dv_keep_2:"Your purchase record. Google Play keeps its own record of purchases.",
  dv_keep_3:"What Sphere learned about framing on your phone. Clear it in Settings, or uninstall Sphere.",
  dv_keep_4:"Technical log entries. Sphere Cloud logs expire after 30 days. Copies of some log details on GitHub expire after a limited period, which is 90 days by default.",
  dv_some_h:"Delete some of your data and keep your account", dv_some_b:"You can ask us to delete saved messages, project names or project summaries without deleting your account. Write to Yacine@kubeai.info from your account’s email address and say what to delete. We will delete it within one month.", dv_mail_h:"By email",
  dv_mail_b:"If you cannot use the app, write to Yacine@kubeai.info from your account’s email address. We will delete the account for you." },
    fr:{ pv_title:"Politique de confidentialité de Sphere",
  pv2_001:"Politique de confidentialité de Sphere",
  pv2_002:"Dernière mise à jour : 27 décembre 2026",
  pv2_003:"Les fichiers de capture restent sur votre téléphone. Framing et Sorting envoient le texte d’une capture à Sphere Cloud. Cloud Reading envoie son image.",
  pv2_004:"Qui nous sommes",
  pv2_005:"Sphere est publié par Yacine Zairi, qui est responsable de la façon dont vos données personnelles sont utilisées (le « responsable du traitement »). Pour toute question sur cette politique ou vos données, écrivez à Yacine@kubeai.info.",
  pv2_006:"Âge minimum",
  pv2_007:"Sphere s’adresse aux personnes de 16 ans ou plus. Si vous avez moins de 16 ans, veuillez ne pas créer de compte. Si vous pensez qu’une personne de moins de 16 ans en a créé un, écrivez à Yacine@kubeai.info et nous le supprimerons.",
  pv2_008:"Ce que fait Sphere",
  pv2_009:"Sphere est un outil de capture flottant pour Android. Une petite sphère flotte au-dessus de vos autres applications. Vous l'utilisez pour prendre des captures d'écran, de longues captures d'écran à défilement automatique et des enregistrements d'écran. Sphere les transforme en texte avec un titre. Il peut aussi classer les captures dans des projets et rédiger, à partir d'une capture, un prompt pour un outil d'IA. La présente politique appelle ce prompt un « message ».",
  pv2_010:"Ce qui reste sur votre téléphone",
  pv2_011:"**Vos fichiers.** Les enregistrements, les captures d’écran, leur texte et les messages que Sphere écrit sont enregistrés sur votre téléphone, dans Download/Sphere. Ils y restent jusqu’à ce que vous les supprimiez.",
  pv2_012:"**Enregistrement d’écran.** Sphere affiche sa propre explication, puis Android vous demande votre consentement. Sphere enregistre jusqu’à ce que vous arrêtiez. Un enregistrement peut montrer tout ce qui est à l’écran, y compris d’autres applications.",
  pv2_013:"**Service d’accessibilité.** Sphere l’utilise pour faire défiler et prendre des captures d’écran pendant une capture que vous avez lancée. La lecture directe du texte à l’écran est facultative et désactivée par défaut. Si vous l’activez, Sphere vous le demande d’abord, puis lit le texte à l’écran uniquement pendant une capture.",
  pv2_014:"**Ce que Sphere apprend sur Framing.** Sphere compte ce que vous faites de ses messages et conserve certains messages que vous avez acceptés comme exemples de style. Il les conserve séparément par projet, variante Framing et niveau.",
  pv2_015:"**Votre variante Framing.** Votre choix dans Réglages, la variante que chaque dossier retient et la liste des variantes proposées à votre compte.",
  pv2_016:"**Notes techniques.** Sphere conserve de courts journaux et des compteurs d’utilisation sur votre téléphone. Il ne nous les envoie pas.",
  pv2_017:"Vous pouvez effacer l’apprentissage et la variante de chaque dossier dans Réglages, sous Langues, avec « Effacer ce que Sphere a appris ». Cela ne change pas votre choix de variante Framing.",
  pv2_018:"Quand vous utilisez une fonction Sphere Cloud, une partie de ce contenu est envoyée pour traitement. La section suivante dit exactement quoi.",
  pv2_019:"Ce que Sphere envoie pour traitement",
  pv2_020:"Sphere Cloud est le service en ligne propre à Sphere. Il fonctionne sur Google Cloud.",
  pv2_021:"Framing",
  pv2_022:"Framing rédige, à partir de votre capture, un prompt pour un outil d'IA. Il demande avant d'envoyer quoi que ce soit pour la première fois, et vous pouvez le désactiver dans les Réglages. Tant qu'il est activé, Sphere envoie automatiquement chaque nouvelle capture contenant du texte. Il peut envoyer :",
  pv2_023:"le texte de la capture et des informations d’en-tête, comme l’application source et l’heure de la capture ;",
  pv2_024:"les détails du projet, les noms d’autres projets et les titres de captures récentes ;",
  pv2_025:"vos indications Framing apprises (exemples de style et niveau habituel) ;",
  pv2_026:"le niveau et la langue que vous avez choisis, et la façon dont le texte a été lu ;",
  pv2_027:"l’identifiant de votre variante Framing, quand des variantes sont disponibles pour vous. Standard n’envoie aucun identifiant de variante.",
  pv2_028:"Si une capture ne convient pas à la variante que vous avez choisie, Sphere Cloud traite la même demande une deuxième fois pour l’écrire en Standard. Rien de plus n’est envoyé depuis votre téléphone.",
  pv2_029:"Quand Framing écrit votre message, Sphere remplace les mots de passe, clés, jetons et numéros de compte ou de carte qu’il trouve par « [hidden] » avant de vous montrer le message. Pour les clés et les numéros, les quatre derniers caractères peuvent rester visibles. Cela s’applique au message que Sphere écrit, pas au texte de la capture envoyé pour traitement. Il peut en manquer certains, alors vérifiez un message avant de le partager.",
  pv2_030:"Sorting",
  pv2_031:"Sorting classe vos captures dans des dossiers de projet. Il envoie le texte des captures à classer, les noms de vos projets, les titres de captures récentes et l’identifiant de votre variante Framing quand des variantes sont disponibles pour vous. Les titres viennent des noms de vos fichiers de capture. Le texte comprend l’application source et l’heure de la capture.",
  pv2_032:"Sorting vous demande votre accord avant le tout premier envoi, quand vous touchez Organiser. Il ne démarre que si vous l’activez. À partir de là, Sphere peut aussi classer les nouvelles captures en arrière-plan, sans vous le demander à chaque fois et même quand Framing est désactivé. Sorting n’a pas d’interrupteur propre dans Réglages. Pour l’arrêter, déconnectez-vous de Sphere ou effacez les données de l’application Sphere dans les réglages d’Android. Si vous vous déconnectez seulement, Sorting reprend quand vous vous reconnectez.",
  pv2_033:"Cloud Reading",
  pv2_034:"Cloud Reading lit l’écriture manuscrite, les langues que votre téléphone ne peut pas lire et les captures que vous demandez à Sphere de relire. Il est désactivé par défaut, vous le demande avant le premier envoi et peut être désactivé dans Réglages. Il envoie des images de la capture, par tranches, et le nom de l’application source. Il n’envoie pas l’enregistrement entier.",
  pv2_035:"Informations sur d’autres personnes",
  pv2_036:"Une capture peut montrer des informations sur d’autres personnes, comme une discussion. Si vous utilisez une fonction Sphere Cloud dessus, ces informations sont traitées de la même façon que les vôtres.",
  pv2_037:"Les textes propres à Sphere",
  pv2_038:"Sphere Cloud traduit aussi les textes propres à l’application. Cela n’envoie aucune capture, aucun message ni aucun détail de compte.",
  pv2_039:"Fournisseurs d’IA",
  pv2_040:"Sphere utilise des fournisseurs d’IA pour traiter les captures quand vous utilisez Framing, Sorting ou Cloud Reading. Ils traitent ce contenu pour nous, afin de fournir la fonction que vous avez demandée. Les fournisseurs actuels sont listés ci-dessous, avec ce que chacun reçoit, où il traite les données et combien de temps il les conserve. Nous mettrons cette liste à jour avant qu’un nouveau fournisseur reçoive vos captures.",
  pv2_041:"Fournisseur",
  pv2_042:"Utilisé pour",
  pv2_043:"Reçoit",
  pv2_044:"Où",
  pv2_045:"Conservé pendant",
  pv2_046:"Google Cloud",
  pv2_047:"Framing, Sorting, Cloud Reading et résumés de projet",
  pv2_048:"Texte de capture, détails de projet, indications Framing, messages enregistrés et tranches d’image pour Cloud Reading",
  pv2_049:"Union européenne",
  pv2_050:"Jusqu’à 24 heures dans un cache temporaire. Si les contrôles de sécurité automatisés de Google signalent une demande, Google peut la conserver jusqu’à 90 jours pour enquêter sur un usage abusif",
  pv2_051:"Votre compte Sphere et ce que Sphere enregistre",
  pv2_052:"Vous avez besoin d’un compte pour capturer. Vous vous connectez avec une adresse e-mail et un mot de passe, ou avec votre compte Google. La connexion fonctionne sur Firebase Authentication, un service Google. Les mots de passe sont gérés par Firebase et ne nous sont jamais visibles. Si vous vous connectez avec Google, Google partage vos informations de compte de base avec Sphere.",
  pv2_053:"Sphere Cloud conserve :",
  pv2_054:"**Vos informations de connexion :** votre adresse e-mail, un identifiant de compte unique et le nom que Sphere utilise pour vous appeler.",
  pv2_055:"**Messages enregistrés et résumés de projet.** Si vous copiez ou partagez un message Framing dans un projet nommé, Sphere enregistre ce message avec le nom du projet et met à jour le résumé du projet automatiquement. Le message et le résumé peuvent tous deux contenir des détails tirés de la capture. L’identifiant de la variante n’est pas enregistré avec eux.",
  pv2_056:"**Votre offre et vos relevés d’utilisation,** comme le nombre de messages Framing que vous avez utilisés ce mois-ci.",
  pv2_057:"**Wallet et codes :** vos cartes cadeaux, si chacune a été utilisée et quand, les cartes cadeaux et codes promo que vous utilisez, et les heures des codes erronés récents.",
  pv2_058:"**Achats.** Si vous achetez Plus, vous payez via Google Play, et Sphere donne à Google Play l’identifiant de votre compte Sphere pour que l’achat puisse vous être associé. Sphere conserve le jeton d’achat Google Play qu’il utilise pour vérifier votre offre, et un enregistrement qui relie l’achat à votre compte. Sphere ne reçoit pas vos informations de paiement.",
  pv2_059:"Pour Framing, Sorting et Cloud Reading, Sphere n’enregistre pas le texte brut des captures ni les images dans sa base de données cloud. Cela ne couvre pas un message enregistré ou un résumé de projet.",
  pv2_060:"Cartes cadeaux Wallet",
  pv2_061:"Quand un ami utilise l’une de vos cartes cadeaux, Sphere vous montre seulement qu’elle a été utilisée et quand. Il ne vous montre jamais qui l’a utilisée. Le nom que vous pouvez ajouter à une carte est dessiné dans l’image sur votre téléphone uniquement. Il n’est pas enregistré et n’est jamais envoyé à Sphere.",
  pv2_062:"Journaux techniques",
  pv2_063:"**Connexion.** Firebase traite votre adresse IP ainsi que des informations sur l’appareil et l’application pour garder la connexion sécurisée.",
  pv2_064:"**Vérification de l’application.** Google Play Integrity et Firebase App Check confirment qu’une demande provient d’une copie authentique de Sphere.",
  pv2_065:"**Demandes Sphere Cloud.** Chaque demande laisse une entrée de journal dans Google Cloud avec votre adresse IP, l’agent utilisateur de votre appareil, l’adresse appelée, l’heure, le résultat et la taille. Sphere ajoute des détails comme le niveau, la langue, la variante Framing, les durées et les compteurs. Les entrées de journal de Sphere ne sont pas conçues pour contenir du texte de capture, mais nous ne pouvons pas exclure qu’un message d’erreur cite une partie d’une demande.",
  pv2_066:"**Copies dans GitHub.** Chaque fois que nous mettons à jour Sphere Cloud, des détails de journal sélectionnés sont copiés dans notre espace de travail privé sur GitHub, pour vérifier que le service fonctionne. Ce sont les heures, le statut, les durées, les compteurs, le niveau, la langue et les messages d’erreur ou système. Les adresses IP, adresses e-mail et identifiants de compte ne font pas partie des détails que nous sélectionnons. Nous ne pouvons pas exclure qu’un message d’erreur cite une partie d’une demande.",
  pv2_067:"Qui reçoit vos données",
  pv2_068:"**Google** (Google Cloud, Firebase et Play Integrity) fait fonctionner Sphere Cloud, la connexion, la base de données, les journaux et le traitement par IA pour nous.",
  pv2_069:"**Google Play** gère les achats et transmet un code cadeau à Sphere quand vous installez depuis un lien cadeau. Google fournit aussi la connexion Google. La politique de confidentialité propre à Google couvre ces services.",
  pv2_070:"**GitHub** détient les copies de journaux décrites ci-dessus et héberge ce site web.",
  pv2_071:"Nous ne vendons pas vos données. Nous pouvons divulguer des données si la loi l’exige.",
  pv2_072:"Où les données sont traitées",
  pv2_073:"Données",
  pv2_074:"Où",
  pv2_075:"Connexion",
  pv2_076:"États-Unis",
  pv2_077:"Enregistrements de compte : offre, utilisation, Wallet et enregistrements d’achat, noms de projets, messages enregistrés et résumés de projet",
  pv2_078:"États-Unis",
  pv2_079:"Serveurs de Sphere Cloud",
  pv2_080:"Belgique",
  pv2_081:"Traitement par IA pour Framing, Sorting, Cloud Reading et les résumés de projet",
  pv2_082:"Union européenne",
  pv2_083:"Journaux techniques dans Google Cloud",
  pv2_084:"Stockage mondial des journaux de Google, qui peut se trouver dans tout pays où Google a des centres de données",
  pv2_085:"Copies de journaux dans GitHub",
  pv2_086:"États-Unis et autres endroits où GitHub opère",
  pv2_087:"Garanties pour les données hors de l’Union européenne",
  pv2_088:"**Google, États-Unis.** La Commission européenne a décidé que les entreprises certifiées au titre du cadre de protection des données UE–États-Unis (EU-U.S. Data Privacy Framework) protègent les données personnelles de façon adéquate. Google LLC est certifiée, et les [conditions de traitement des données](https://cloud.google.com/terms/data-processing-addendum) de Google s’appuient sur ce cadre pour les transferts vers les États-Unis.",
  pv2_089:"**Google, autres pays.** Quand un pays n’a pas de telle décision, les conditions de Google appliquent les clauses contractuelles types de la Commission européenne.",
  pv2_090:"**GitHub.** GitHub indique dans sa [déclaration de confidentialité](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) qu’il est certifié au titre du même cadre et utilise aussi les clauses contractuelles types.",
  pv2_091:"Écrivez à Yacine@kubeai.info si vous voulez en savoir plus sur ces garanties ou où en trouver une copie.",
  pv2_092:"Combien de temps Sphere conserve les données",
  pv2_093:"Données",
  pv2_094:"Conservé pendant",
  pv2_095:"Captures et autres fichiers sur votre téléphone",
  pv2_096:"Jusqu’à ce que vous les supprimiez",
  pv2_097:"Choix de variante Framing, variantes de dossier et apprentissage sur votre téléphone",
  pv2_098:"Jusqu’à ce que vous les changiez ou les effaciez, ou que vous supprimiez les données de l’application",
  pv2_099:"Enregistrements de compte, messages enregistrés et résumés de projet",
  pv2_100:"Jusqu’à ce que vous supprimiez votre compte. Google retire ensuite les données supprimées de ses systèmes dans un délai de 180 jours au maximum, sauf si la loi exige de les conserver",
  pv2_101:"Compte de connexion",
  pv2_102:"Jusqu’à ce que vous supprimiez votre compte. Firebase le retire ensuite des systèmes actifs et de sauvegarde de Google dans un délai de 180 jours",
  pv2_103:"Adresses IP de connexion",
  pv2_104:"Quelques semaines",
  pv2_105:"Contenu envoyé pour traitement par IA",
  pv2_106:"Voir le tableau sous « Fournisseurs d’IA »",
  pv2_107:"Journaux Sphere Cloud, y compris les adresses IP",
  pv2_108:"30 jours",
  pv2_109:"Copies de journaux dans GitHub",
  pv2_110:"Une période limitée, qui est de 90 jours par défaut sur GitHub",
  pv2_111:"E-mails que vous nous envoyez",
  pv2_112:"Aussi longtemps que nous en avons besoin pour traiter votre demande",
  pv2_113:"Achats Google Play",
  pv2_114:"Google Play conserve ses propres enregistrements",
  pv2_115:"Sphere ne fait pas ses propres sauvegardes de la base de données cloud. Google Cloud conserve aussi un enregistrement distinct des changements d’administrateur sur nos systèmes pendant 400 jours. C’est un enregistrement de nos propres actions, pas de la façon dont vous utilisez Sphere.",
  pv2_116:"Pourquoi nous sommes autorisés à utiliser vos données",
  pv2_117:"Le droit européen de la protection des données (RGPD) exige une raison légale, appelée base légale, pour chaque utilisation de données personnelles. Voici les nôtres.",
  pv2_118:"Pour fournir le service que vous avez demandé (contrat, Article 6(1)(b))",
  pv2_119:"Créer votre compte et vous connecter.",
  pv2_120:"Conserver votre offre et vos relevés d’utilisation, et vérifier votre achat Plus auprès de Google Play.",
  pv2_121:"Faire fonctionner les cartes cadeaux Wallet et les codes promo.",
  pv2_122:"Enregistrer les messages Framing que vous copiez ou partagez dans un projet nommé, et mettre à jour le résumé de ce projet.",
  pv2_123:"Avec votre consentement (Article 6(1)(a))",
  pv2_124:"Envoyer le contenu des captures et les détails liés décrits ci-dessus à Sphere Cloud pour Framing, Sorting et Cloud Reading.",
  pv2_125:"Vous pouvez retirer votre consentement à tout moment. Pour Framing et Cloud Reading, désactivez la fonction dans Réglages. Pour Sorting, suivez les étapes sous « Sorting » ci-dessus. Cela n’affecte pas les traitements déjà effectués.",
  pv2_126:"Pour nos intérêts légitimes (Article 6(1)(f))",
  pv2_127:"Garder la connexion, Sphere Cloud et ce site web sécurisés et fonctionnels, y compris via les journaux techniques.",
  pv2_128:"Empêcher l’usage abusif des comptes, cartes cadeaux et codes promo.",
  pv2_129:"Vous répondre quand vous nous écrivez.",
  pv2_130:"Vous pouvez vous opposer à ces utilisations en écrivant à Yacine@kubeai.info.",
  pv2_131:"Sans les informations de connexion, nous ne pouvons pas vous donner de compte. Tout ce qui est envoyé pour Framing, Sorting et Cloud Reading est facultatif. Sphere ne prend pas de décisions automatisées qui ont des effets juridiques ou d’une importance similaire sur vous.",
  pv2_132:"Supprimer votre compte",
  pv2_133:"Allez dans Réglages, puis Compte, puis Supprimer le compte, ou suivez les étapes de la page [Supprimer votre compte](../deletion/). Si vous avez Plus, annulez-le d’abord dans Google Play. Supprimer votre compte n’annule pas un abonnement.",
  pv2_134:"Supprimer votre compte retire votre connexion et tous les enregistrements sous votre compte : projets et résumés, messages enregistrés, offre, utilisation et enregistrements Wallet, enregistrements d’achat liés et enregistrements des codes que vous avez utilisés. Vos cartes cadeaux sont aussi supprimées. Les cartes que vous avez déjà partagées cessent de fonctionner, et la période Plus gratuite en cours d’un ami continue. Si vous avez utilisé la carte d’un ami, le lien vers votre compte est retiré, et votre ami voit toujours que la carte a été utilisée et quand.",
  pv2_135:"Les entrées de journal ne sont pas supprimées avec votre compte. Elles expirent après les périodes ci-dessus.",
  pv2_136:"Vos captures, votre choix de variante Framing, les variantes de dossier et l’apprentissage Framing restent sur votre téléphone. Supprimer votre compte ne les supprime pas.",
  pv2_137:"Vos droits (UE/EEE)",
  pv2_138:"Vous pouvez demander une copie de vos données, nous demander de les corriger ou nous demander de les supprimer. Selon la base légale, vous pouvez aussi vous opposer, nous demander de limiter la façon dont nous utilisons vos données, ou demander une copie dans un format que vous pouvez emporter vers un autre service. Écrivez à Yacine@kubeai.info. Vous pouvez aussi porter plainte auprès de votre autorité nationale de protection des données, comme la CNIL en France.",
  pv2_139:"Ce que Sphere ne collecte pas",
  pv2_140:"Pas de numéros de téléphone, pas de contacts, pas de localisation, pas d’identifiants publicitaires. L’application n’a ni publicité, ni service d’analyse, ni service de rapport de plantage, ni suivi. Vos captures peuvent toujours montrer de tels détails s’ils étaient sur votre écran.",
  pv2_141:"Confidentialité du site web",
  pv2_142:"**Langue.** Ce site web retient votre choix de langue dans le stockage local de votre navigateur. Il reste sur votre appareil. Vous pouvez l’effacer dans les réglages de votre navigateur.",
  pv2_143:"**Hébergement.** Ce site est hébergé sur GitHub Pages. GitHub peut enregistrer votre adresse IP, votre navigateur, la page que vous avez visitée et l’heure, pour faire fonctionner et sécuriser le site.",
  pv2_144:"**Polices.** Les pages chargent leurs polices depuis Google Fonts, et la page cadeau les charge depuis jsDelivr. Votre navigateur contacte ces services directement, ils reçoivent donc votre adresse IP et les détails de votre navigateur.",
  pv2_145:"**Liens cadeaux.** Un lien cadeau contient son code dans l’adresse de la page, le journal de GitHub peut donc l’inclure. La page cadeau affiche le code sur votre appareil et ne l’envoie pas à Sphere Cloud. Si vous touchez Google Play, le code est transmis pour que Sphere puisse le remplir pour vous.",
  pv2_146:"**Aucun suivi.** Ce site n’a ni publicité, ni analyse, ni cookies de suivi.",
  pv2_147:"Si vous avez rejoint la liste d’attente, l’[avis de confidentialité de la liste d’attente](../waitlist-notice/) couvre ces données.",
  pv2_148:"Langues",
  pv2_149:"Cette politique est rédigée en anglais. Une traduction est fournie pour des raisons de commodité. Si les deux diffèrent, la version anglaise s’applique.",
  pv2_150:"Changements",
  pv2_151:"Quand cette politique change, la date « Dernière mise à jour » change aussi.",
  dv_title:"Supprimer votre compte Sphere",
  dv_h1:"Supprimer votre compte Sphere",
  dv_app_h:"Dans l’application",
  dv_app_b:"Ouvrez les réglages, puis touchez Supprimer le compte. Vous devrez peut-être vous reconnecter pour confirmer que c’est bien vous.",
  dv_plus_h:"Si vous avez Sphere Plus",
  dv_plus_b:"Annulez-le d’abord dans Google Play. Supprimer votre compte n’annule pas un abonnement.",
  dv_del_h:"Ce qui est supprimé",
  dv_del_1:"Votre formule, vos compteurs d’utilisation, vos noms de projets, ainsi que les messages et résumés de projets que vous avez enregistrés.",
  dv_del_2:"Votre connexion. Elle est supprimée de Firebase Authentication, et Google la retire de ses systèmes actifs et de sauvegarde sous 180 jours.",
  dv_del_3:"Vos codes cadeaux du Portefeuille. Les cartes déjà partagées cessent de fonctionner, et la période Plus gratuite en cours d’un ami continue.",
  dv_del_4:"Google supprime les données de compte supprimées de ses systèmes dans un délai maximal de 180 jours, sauf si la loi impose de les conserver.",
  dv_keep_h:"Ce qui n’est pas supprimé",
  dv_keep_1:"Vos captures. Ce sont des fichiers sur votre téléphone, dans Download/Sphere, et ils restent jusqu’à ce que vous les supprimiez.",
  dv_keep_2:"Votre registre d’achats. Google Play conserve son propre registre des achats.",
  dv_keep_3:"Ce que Sphere a appris de Framing sur votre téléphone. Effacez-le dans les réglages, ou désinstallez Sphere.",
  dv_keep_4:"Entrées du journal technique. Les journaux de Sphere Cloud expirent après 30 jours. Les copies de certains détails de journal sur GitHub expirent après une durée limitée, qui est de 90 jours par défaut.",
  dv_some_h:"Supprimer une partie de vos données et garder votre compte", dv_some_b:"Vous pouvez nous demander de supprimer des messages enregistrés, des noms de projet ou des résumés de projet sans supprimer votre compte. Écrivez à Yacine@kubeai.info depuis l’adresse e-mail de votre compte et indiquez ce qu’il faut supprimer. Nous le supprimerons dans un délai d’un mois.", dv_mail_h:"Par e-mail",
  dv_mail_b:"Si vous ne pouvez pas utiliser l’application, écrivez à Yacine@kubeai.info depuis l’adresse e-mail de votre compte. Nous supprimerons le compte pour vous." },
    ar:{ pv_title:"سياسة خصوصية Sphere",
  pv2_001:"سياسة خصوصية Sphere",
  pv2_002:"آخر تحديث: 27 ديسمبر 2026",
  pv2_003:"تبقى ملفات الالتقاط على هاتفك. يرسل Framing وSorting نص الالتقاط إلى Sphere Cloud. ويرسل Cloud Reading صورته.",
  pv2_004:"من نحن",
  pv2_005:"ناشر Sphere هو Yacine Zairi، وهو المسؤول عن كيفية استخدام بياناتك الشخصية («المتحكم في البيانات»). لأي سؤال عن هذه السياسة أو بياناتك، اكتب إلى Yacine@kubeai.info.",
  pv2_006:"الحد الأدنى للعمر",
  pv2_007:"Sphere مخصص للأشخاص الذين تبلغ أعمارهم 16 عامًا أو أكثر. إذا كان عمرك أقل من 16 عامًا، فيرجى عدم إنشاء حساب. وإذا كنت تعتقد أن شخصًا عمره أقل من 16 عامًا أنشأ حسابًا، فاكتب إلى Yacine@kubeai.info وسنحذفه.",
  pv2_008:"ما يفعله Sphere",
  pv2_009:"Sphere أداة التقاط عائمة لنظام Android. تطفو كرة صغيرة فوق تطبيقاتك الأخرى. تستخدمها لالتقاط لقطات الشاشة، ولقطات الشاشة الطويلة ذات التمرير التلقائي، وتسجيلات الشاشة. يحوّلها Sphere إلى نص له عنوان. ويمكنه أيضًا حفظ اللقطات في مشاريع وكتابة موجّه لأداة ذكاء اصطناعي من لقطة. تسمي هذه السياسة ذلك الموجّه «رسالة».",
  pv2_010:"ما يبقى على هاتفك",
  pv2_011:"**ملفاتك.** تُحفظ التسجيلات ولقطات الشاشة ونصها والرسائل التي يكتبها Sphere على هاتفك، في Download/Sphere. وتبقى هناك حتى تحذفها.",
  pv2_012:"**تسجيل الشاشة.** يعرض Sphere شرحه الخاص، ثم يطلب Android موافقتك. ويسجّل Sphere حتى تتوقف. ويمكن أن يُظهر التسجيل أي شيء على الشاشة، بما في ذلك تطبيقات أخرى.",
  pv2_013:"**خدمة إمكانية الوصول.** يستخدمها Sphere للتمرير والتقاط لقطات الشاشة أثناء التقاط بدأته. وقراءة النص على الشاشة مباشرة اختيارية ومتوقفة افتراضيًا. وإذا فعّلتها، يسألك Sphere أولًا، ثم يقرأ النص على الشاشة أثناء الالتقاط فقط.",
  pv2_014:"**ما يتعلّمه Sphere عن Framing.** يعدّ Sphere ما تفعله برسائله، ويحتفظ ببعض الرسائل التي قبلتها كأمثلة على الأسلوب. ويحتفظ بها منفصلة حسب المشروع ومتغير Framing والمستوى.",
  pv2_015:"**متغير Framing الخاص بك.** اختيارك في الإعدادات، والمتغير الذي يتذكره كل مجلد، وقائمة المتغيرات المعروضة لحسابك.",
  pv2_016:"**ملاحظات تقنية.** يحتفظ Sphere بسجلات قصيرة وعدادات استخدام على هاتفك. ولا يرسلها إلينا.",
  pv2_017:"يمكنك مسح التعلّم ومتغير كل مجلد في الإعدادات، ضمن اللغات، باستخدام «مسح ما تعلّمه Sphere». وهذا لا يغيّر اختيارك لمتغير Framing.",
  pv2_018:"عندما تستخدم ميزة من Sphere Cloud، يُرسل بعض هذا المحتوى للمعالجة. ويوضح القسم التالي ما يُرسل بالضبط.",
  pv2_019:"ما يرسله Sphere للمعالجة",
  pv2_020:"Sphere Cloud هو خدمة Sphere الخاصة على الإنترنت. ويعمل على Google Cloud.",
  pv2_021:"Framing",
  pv2_022:"يكتب Framing موجّهًا لأداة ذكاء اصطناعي من لقطتك. يطلب الإذن قبل أن يرسل أي شيء لأول مرة، ويمكنك إيقافه في الإعدادات. وما دام مفعّلًا، يرسل Sphere تلقائيًا كل لقطة جديدة تحتوي على نص. ويمكنه إرسال:",
  pv2_023:"نص الالتقاط وحقائق الترويسة، مثل التطبيق المصدر ووقت الالتقاط؛",
  pv2_024:"تفاصيل المشروع وأسماء مشاريع أخرى وعناوين التقاطات حديثة؛",
  pv2_025:"تلميحات Framing التي تعلّمها (أمثلة على الأسلوب والمستوى المعتاد)؛",
  pv2_026:"المستوى واللغة اللذين اخترتهما، وكيفية قراءة النص؛",
  pv2_027:"معرّف متغير Framing الخاص بك، عندما تكون المتغيرات متاحة لك. ولا يرسل Standard أي معرّف متغير.",
  pv2_028:"إذا لم يناسب الالتقاط المتغير الذي اخترته، يعالج Sphere Cloud الطلب نفسه مرة ثانية لكتابته بصيغة Standard. ولا يُرسل أي شيء إضافي من هاتفك.",
  pv2_029:"عندما يكتب Framing رسالتك، يستبدل Sphere كلمات المرور والمفاتيح والرموز وأرقام الحسابات أو البطاقات التي يجدها بـ«[hidden]» قبل أن يعرض عليك الرسالة. وبالنسبة إلى المفاتيح والأرقام، يمكن أن تبقى الأحرف الأربعة الأخيرة ظاهرة. وينطبق هذا على الرسالة التي يكتبها Sphere، لا على نص الالتقاط المرسل للمعالجة. وقد يفوته بعضها، لذا تحقق من الرسالة قبل مشاركتها.",
  pv2_030:"Sorting",
  pv2_031:"يحفظ Sorting التقاطاتك في مجلدات مشاريع. ويرسل نص الالتقاطات المراد تصنيفها، وأسماء مشاريعك، وعناوين التقاطات حديثة، ومعرّف متغير Framing الخاص بك عندما تكون المتغيرات متاحة لك. وتأتي العناوين من أسماء ملفات التقاطاتك. ويتضمن النص التطبيق المصدر ووقت الالتقاط.",
  pv2_032:"يسألك Sorting قبل أن يرسل أي شيء لأول مرة، عندما تنقر على تنظيم. ولا يبدأ إلا إذا فعّلته. ومنذ ذلك الحين، يمكن لـ Sphere أيضًا تصنيف الالتقاطات الجديدة في الخلفية، دون أن يسألك في كل مرة وحتى عندما يكون Framing متوقفًا. وليس لـ Sorting مفتاح خاص به في الإعدادات. ولإيقافه، سجّل الخروج من Sphere، أو امسح بيانات تطبيق Sphere في إعدادات Android. وإذا سجّلت الخروج فقط، يستمر Sorting عندما تسجّل الدخول مرة أخرى.",
  pv2_033:"Cloud Reading",
  pv2_034:"يقرأ Cloud Reading الكتابة بخط اليد، واللغات التي لا يستطيع هاتفك قراءتها، والالتقاطات التي تطلب من Sphere قراءتها مرة أخرى. وهو متوقف افتراضيًا، ويسألك قبل أن يرسل أي شيء لأول مرة، ويمكن إيقافه في الإعدادات. ويرسل صور الالتقاط، على شكل شرائح، واسم التطبيق المصدر. ولا يرسل التسجيل كاملًا.",
  pv2_035:"معلومات أشخاص آخرين",
  pv2_036:"يمكن أن يُظهر الالتقاط معلومات عن أشخاص آخرين، مثل محادثة. وإذا استخدمت ميزة من Sphere Cloud عليه، تُعالج تلك المعلومات بالطريقة نفسها التي تُعالج بها معلوماتك.",
  pv2_037:"نصوص Sphere الخاصة",
  pv2_038:"يترجم Sphere Cloud أيضًا نصوص التطبيق الخاصة. وهذا لا يرسل أي التقاط أو رسالة أو تفاصيل حساب.",
  pv2_039:"مقدمو الذكاء الاصطناعي",
  pv2_040:"يستخدم Sphere مقدمي ذكاء اصطناعي لمعالجة الالتقاطات عندما تستخدم Framing أو Sorting أو Cloud Reading. ويعالجون هذا المحتوى نيابة عنا، لتقديم الميزة التي طلبتها. والمقدمون الحاليون مدرجون أدناه، مع ما يتلقاه كل منهم، وأين يعالج البيانات ومدة احتفاظه بها. وسنحدّث هذه القائمة قبل أن يتلقى مقدم جديد التقاطاتك.",
  pv2_041:"المقدم",
  pv2_042:"يُستخدم من أجل",
  pv2_043:"يتلقى",
  pv2_044:"أين",
  pv2_045:"يُحتفظ به لمدة",
  pv2_046:"Google Cloud",
  pv2_047:"Framing وSorting وCloud Reading وملخصات المشاريع",
  pv2_048:"نص الالتقاط وتفاصيل المشروع وتلميحات Framing والرسائل المحفوظة وشرائح الصور لـ Cloud Reading",
  pv2_049:"الاتحاد الأوروبي",
  pv2_050:"حتى 24 ساعة في ذاكرة تخزين مؤقتة. وإذا علّمت فحوص السلامة الآلية لدى Google طلبًا، فقد تحتفظ به Google لمدة تصل إلى 90 يومًا للتحقيق في إساءة الاستخدام",
  pv2_051:"حساب Sphere الخاص بك وما يحفظه Sphere",
  pv2_052:"تحتاج إلى حساب للالتقاط. وتسجّل الدخول بعنوان بريد إلكتروني وكلمة مرور، أو بحساب Google الخاص بك. ويعمل تسجيل الدخول على Firebase Authentication، وهي خدمة من Google. وتدير Firebase كلمات المرور ولا تكون مرئية لنا أبدًا. وإذا سجّلت الدخول باستخدام Google، تشارك Google تفاصيل حسابك الأساسية مع Sphere.",
  pv2_053:"يحتفظ Sphere Cloud بما يلي:",
  pv2_054:"**تفاصيل تسجيل دخولك:** عنوان بريدك الإلكتروني ومعرّف حساب فريد والاسم الذي يناديك به Sphere.",
  pv2_055:"**الرسائل المحفوظة وملخصات المشاريع.** إذا نسخت رسالة Framing أو شاركتها في مشروع له اسم، يحفظ Sphere تلك الرسالة مع اسم المشروع ويحدّث ملخص المشروع تلقائيًا. ويمكن أن تحتوي الرسالة والملخص كلاهما على تفاصيل من الالتقاط. ولا يُحفظ معرّف المتغير معهما.",
  pv2_056:"**خطتك وسجلات استخدامك،** مثل عدد مرات Framing التي استخدمتها هذا الشهر.",
  pv2_057:"**Wallet والرموز:** بطاقات الهدايا الخاصة بك، وما إذا كانت كل واحدة قد استُخدمت ومتى، وبطاقات الهدايا والرموز الترويجية التي تستخدمها، وأوقات الرموز الخاطئة الحديثة.",
  pv2_058:"**المشتريات.** إذا اشتريت Plus، تدفع عبر Google Play، ويعطي Sphere خدمة Google Play معرّف حساب Sphere الخاص بك حتى يمكن مطابقة الشراء معك. ويحتفظ Sphere برمز شراء Google Play الذي يستخدمه للتحقق من خطتك، وبسجل يربط الشراء بحسابك. ولا يتلقى Sphere تفاصيل دفعك.",
  pv2_059:"بالنسبة إلى Framing وSorting وCloud Reading، لا يحفظ Sphere نص الالتقاط الخام أو الصور في قاعدة بياناته السحابية. وهذا لا يشمل رسالة محفوظة أو ملخص مشروع.",
  pv2_060:"بطاقات هدايا Wallet",
  pv2_061:"عندما يستخدم صديق إحدى بطاقات الهدايا الخاصة بك، يعرض عليك Sphere فقط أنها استُخدمت ومتى. ولا يعرض عليك أبدًا من استخدمها. والاسم الذي قد تضيفه إلى بطاقة يُرسم داخل الصورة على هاتفك فقط. ولا يُحفظ ولا يُرسل أبدًا إلى Sphere.",
  pv2_062:"السجلات التقنية",
  pv2_063:"**تسجيل الدخول.** تعالج Firebase عنوان IP الخاص بك ومعلومات الجهاز والتطبيق للحفاظ على أمان تسجيل الدخول.",
  pv2_064:"**التحقق من التطبيق.** تؤكد Google Play Integrity وFirebase App Check أن الطلب يأتي من نسخة أصلية من Sphere.",
  pv2_065:"**طلبات Sphere Cloud.** يترك كل طلب إدخال سجل في Google Cloud يحتوي على عنوان IP الخاص بك، ووكيل مستخدم جهازك، والعنوان الذي تم الاتصال به، والوقت، والنتيجة، والحجم. ويضيف Sphere تفاصيل مثل المستوى واللغة ومتغير Framing والأوقات والعدادات. وإدخالات سجل Sphere ليست مصممة لاحتواء نص الالتقاط، لكن لا يمكننا استبعاد أن تقتبس رسالة خطأ جزءًا من طلب.",
  pv2_066:"**النسخ في GitHub.** في كل مرة نحدّث فيها Sphere Cloud، تُنسخ تفاصيل سجل مختارة إلى مساحة عملنا الخاصة على GitHub، للتحقق من أن الخدمة تعمل. وهي الأوقات والحالة والأوقات المستغرقة والعدادات والمستوى واللغة ورسائل الخطأ أو النظام. وعناوين IP وعناوين البريد الإلكتروني ومعرّفات الحسابات ليست من بين التفاصيل التي نختارها. ولا يمكننا استبعاد أن تقتبس رسالة خطأ جزءًا من طلب.",
  pv2_067:"من يتلقى بياناتك",
  pv2_068:"**Google** (Google Cloud وFirebase وPlay Integrity) يدير Sphere Cloud وتسجيل الدخول وقاعدة البيانات والسجلات ومعالجة الذكاء الاصطناعي نيابة عنا.",
  pv2_069:"**Google Play** يدير المشتريات، ويمرر رمز هدية إلى Sphere عندما تثبّت من رابط هدية. وتقدم Google أيضًا تسجيل الدخول باستخدام Google. وتغطي سياسة خصوصية Google الخاصة هذه الخدمات.",
  pv2_070:"**GitHub** يحتفظ بنسخ السجلات الموضحة أعلاه ويستضيف هذا الموقع.",
  pv2_071:"لا نبيع بياناتك. وقد نكشف عن بيانات إذا تطلب القانون ذلك.",
  pv2_072:"أين تُعالج البيانات",
  pv2_073:"البيانات",
  pv2_074:"أين",
  pv2_075:"تسجيل الدخول",
  pv2_076:"الولايات المتحدة",
  pv2_077:"سجلات الحساب: الخطة والاستخدام وWallet وسجلات الشراء وأسماء المشاريع والرسائل المحفوظة وملخصات المشاريع",
  pv2_078:"الولايات المتحدة",
  pv2_079:"خوادم Sphere Cloud",
  pv2_080:"بلجيكا",
  pv2_081:"معالجة الذكاء الاصطناعي لـ Framing وSorting وCloud Reading وملخصات المشاريع",
  pv2_082:"الاتحاد الأوروبي",
  pv2_083:"السجلات التقنية في Google Cloud",
  pv2_084:"تخزين سجلات Google العالمي، الذي يمكن أن يكون في أي بلد توجد فيه مراكز بيانات Google",
  pv2_085:"نسخ السجلات في GitHub",
  pv2_086:"الولايات المتحدة وأماكن أخرى يعمل فيها GitHub",
  pv2_087:"ضمانات البيانات خارج الاتحاد الأوروبي",
  pv2_088:"**Google، الولايات المتحدة.** قررت المفوضية الأوروبية أن الشركات المعتمدة بموجب إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة (EU-U.S. Data Privacy Framework) تحمي البيانات الشخصية بشكل كافٍ. وGoogle LLC معتمدة، وتعتمد [شروط معالجة البيانات](https://cloud.google.com/terms/data-processing-addendum) لدى Google على هذا الإطار لعمليات النقل إلى الولايات المتحدة.",
  pv2_089:"**Google، بلدان أخرى.** عندما لا يكون لدى بلد قرار كهذا، تطبق شروط Google البنود التعاقدية القياسية للمفوضية الأوروبية.",
  pv2_090:"**GitHub.** يذكر GitHub في [بيان الخصوصية](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) الخاص به أنه معتمد بموجب الإطار نفسه ويستخدم أيضًا البنود التعاقدية القياسية.",
  pv2_091:"اكتب إلى Yacine@kubeai.info إذا أردت معرفة المزيد عن هذه الضمانات أو مكان العثور على نسخة.",
  pv2_092:"مدة احتفاظ Sphere بالبيانات",
  pv2_093:"البيانات",
  pv2_094:"يُحتفظ بها لمدة",
  pv2_095:"الالتقاطات والملفات الأخرى على هاتفك",
  pv2_096:"حتى تحذفها",
  pv2_097:"اختيار متغير Framing ومتغيرات المجلدات والتعلّم على هاتفك",
  pv2_098:"حتى تغيّرها أو تمسحها، أو تحذف بيانات التطبيق",
  pv2_099:"سجلات الحساب والرسائل المحفوظة وملخصات المشاريع",
  pv2_100:"حتى تحذف حسابك. ثم تزيل Google البيانات المحذوفة من أنظمتها خلال 180 يومًا كحد أقصى، ما لم يتطلب القانون الاحتفاظ بها",
  pv2_101:"حساب تسجيل الدخول",
  pv2_102:"حتى تحذف حسابك. ثم تزيله Firebase من أنظمة Google الحية وأنظمة النسخ الاحتياطي خلال 180 يومًا",
  pv2_103:"عناوين IP لتسجيل الدخول",
  pv2_104:"بضعة أسابيع",
  pv2_105:"المحتوى المرسل لمعالجة الذكاء الاصطناعي",
  pv2_106:"انظر الجدول تحت «مقدمو الذكاء الاصطناعي»",
  pv2_107:"سجلات Sphere Cloud، بما في ذلك عناوين IP",
  pv2_108:"30 يومًا",
  pv2_109:"نسخ السجلات في GitHub",
  pv2_110:"فترة محدودة، وهي 90 يومًا افتراضيًا على GitHub",
  pv2_111:"رسائل البريد الإلكتروني التي ترسلها إلينا",
  pv2_112:"طالما نحتاج إليها للتعامل مع طلبك",
  pv2_113:"مشتريات Google Play",
  pv2_114:"يحتفظ Google Play بسجلاته الخاصة",
  pv2_115:"لا يصنع Sphere نسخًا احتياطية خاصة به لقاعدة البيانات السحابية. ويحتفظ Google Cloud أيضًا بسجل منفصل لتغييرات المسؤول على أنظمتنا لمدة 400 يوم. وهو سجل لإجراءاتنا الخاصة، لا لكيفية استخدامك Sphere.",
  pv2_116:"لماذا يُسمح لنا باستخدام بياناتك",
  pv2_117:"يتطلب قانون حماية البيانات في الاتحاد الأوروبي (GDPR) سببًا قانونيًا، يسمى الأساس القانوني، لكل استخدام للبيانات الشخصية. وهذه هي أسبابنا.",
  pv2_118:"لتقديم الخدمة التي طلبتها (العقد، Article 6(1)(b))",
  pv2_119:"إنشاء حسابك وتسجيل دخولك.",
  pv2_120:"الاحتفاظ بخطتك وسجلات استخدامك، والتحقق من شراء Plus الخاص بك مع Google Play.",
  pv2_121:"تشغيل بطاقات هدايا Wallet والرموز الترويجية.",
  pv2_122:"حفظ رسائل Framing التي تنسخها أو تشاركها في مشروع له اسم، وتحديث ملخص ذلك المشروع.",
  pv2_123:"بموافقتك (Article 6(1)(a))",
  pv2_124:"إرسال محتوى الالتقاط والتفاصيل المرتبطة الموضحة أعلاه إلى Sphere Cloud من أجل Framing وSorting وCloud Reading.",
  pv2_125:"يمكنك سحب موافقتك في أي وقت. وبالنسبة إلى Framing وCloud Reading، أوقف الميزة في الإعدادات. وبالنسبة إلى Sorting، اتبع الخطوات تحت «Sorting» أعلاه. وهذا لا يؤثر في المعالجة التي تمت بالفعل.",
  pv2_126:"لمصالحنا المشروعة (Article 6(1)(f))",
  pv2_127:"الحفاظ على أمان تسجيل الدخول وSphere Cloud وهذا الموقع وعملها، بما في ذلك من خلال السجلات التقنية.",
  pv2_128:"منع إساءة استخدام الحسابات وبطاقات الهدايا والرموز الترويجية.",
  pv2_129:"الرد عليك عندما تكتب إلينا.",
  pv2_130:"يمكنك الاعتراض على هذه الاستخدامات بالكتابة إلى Yacine@kubeai.info.",
  pv2_131:"بدون تفاصيل تسجيل الدخول، لا يمكننا منحك حسابًا. وكل ما يُرسل من أجل Framing وSorting وCloud Reading اختياري. ولا يتخذ Sphere قرارات آلية لها آثار قانونية أو آثار مهمة مماثلة عليك.",
  pv2_132:"حذف حسابك",
  pv2_133:"اذهب إلى الإعدادات، ثم الحساب، ثم حذف الحساب، أو اتبع الخطوات في صفحة [حذف حسابك](../deletion/). وإذا كان لديك Plus، فألغِه في Google Play أولًا. وحذف حسابك لا يلغي اشتراكًا.",
  pv2_134:"حذف حسابك يزيل تسجيل دخولك وجميع السجلات تحت حسابك: المشاريع والملخصات والرسائل المحفوظة والخطة والاستخدام وسجلات Wallet وسجلات الشراء المرتبطة وسجلات الرموز التي استخدمتها. وتُحذف بطاقات الهدايا الخاصة بك أيضًا. وتتوقف البطاقات التي شاركتها بالفعل عن العمل، وتستمر فترة Plus المجانية الجارية لصديق. وإذا استخدمت بطاقة صديق، يُزال الرابط إلى حسابك، ويظل صديقك يرى أن البطاقة استُخدمت ومتى.",
  pv2_135:"لا تُحذف إدخالات السجل مع حسابك. وتنتهي صلاحيتها بعد الفترات المذكورة أعلاه.",
  pv2_136:"تبقى التقاطاتك واختيارك لمتغير Framing ومتغيرات المجلدات وتعلّم Framing على هاتفك. وحذف حسابك لا يحذفها.",
  pv2_137:"حقوقك (الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية)",
  pv2_138:"يمكنك طلب نسخة من بياناتك، أو أن تطلب منا تصحيحها، أو أن تطلب منا حذفها. وحسب الأساس القانوني، يمكنك أيضًا الاعتراض، أو أن تطلب منا تقييد كيفية استخدامنا بياناتك، أو طلب نسخة بصيغة يمكنك نقلها إلى خدمة أخرى. اكتب إلى Yacine@kubeai.info. ويمكنك أيضًا الشكوى إلى سلطة حماية البيانات الوطنية في بلدك، مثل CNIL في فرنسا.",
  pv2_139:"ما لا يجمعه Sphere",
  pv2_140:"لا أرقام هواتف، ولا جهات اتصال، ولا موقع، ولا معرّفات إعلانية. وليس في التطبيق إعلانات، ولا خدمة تحليلات، ولا خدمة تقارير أعطال، ولا تتبع. وقد تُظهر التقاطاتك مع ذلك تفاصيل كهذه إذا كانت على شاشتك.",
  pv2_141:"خصوصية الموقع",
  pv2_142:"**اللغة.** يتذكر هذا الموقع اختيارك للغة في التخزين المحلي لمتصفحك. ويبقى على جهازك. ويمكنك مسحه في إعدادات متصفحك.",
  pv2_143:"**الاستضافة.** هذا الموقع مستضاف على GitHub Pages. وقد يسجّل GitHub عنوان IP الخاص بك ومتصفحك والصفحة التي زرتها والوقت، لتشغيل الموقع وتأمينه.",
  pv2_144:"**الخطوط.** تحمّل الصفحات خطوطها من Google Fonts، وتحمّلها صفحة الهدية من jsDelivr. ويتصل متصفحك بهذه الخدمات مباشرة، لذا تتلقى عنوان IP الخاص بك وتفاصيل متصفحك.",
  pv2_145:"**روابط الهدايا.** يحتوي رابط الهدية على رمزه في عنوان الصفحة، لذا قد يتضمنه سجل GitHub. وتعرض صفحة الهدية الرمز على جهازك ولا ترسله إلى Sphere Cloud. وإذا نقرت على Google Play، يُمرر الرمز حتى يتمكن Sphere من ملئه نيابة عنك.",
  pv2_146:"**لا تتبع.** ليس في هذا الموقع إعلانات ولا تحليلات ولا ملفات تعريف ارتباط للتتبع.",
  pv2_147:"إذا انضممت إلى قائمة الانتظار، فإن [إشعار خصوصية قائمة الانتظار](../waitlist-notice/) يغطي تلك البيانات.",
  pv2_148:"اللغات",
  pv2_149:"هذه السياسة مكتوبة باللغة الإنجليزية. وتُقدّم ترجمة للراحة. وإذا اختلفت النسختان، تنطبق النسخة الإنجليزية.",
  pv2_150:"التغييرات",
  pv2_151:"عندما تتغير هذه السياسة، يتغير تاريخ «آخر تحديث» أيضًا.",
  dv_title:"حذف حسابك في Sphere",
  dv_h1:"حذف حسابك في Sphere",
  dv_app_h:"في التطبيق",
  dv_app_b:"افتح الإعدادات ثم انقر «حذف الحساب». قد يُطلب منك تسجيل الدخول مجددًا للتأكد من أنك أنت.",
  dv_plus_h:"إذا كان لديك Sphere Plus",
  dv_plus_b:"ألغِ الاشتراك أولًا في Google Play. حذف حسابك لا يلغي الاشتراك.",
  dv_del_h:"ما يُحذف",
  dv_del_1:"خطتك، وعدّادات استخدامك، وأسماء مشاريعك، والرسائل وملخصات المشاريع التي حفظتها.",
  dv_del_2:"تسجيل دخولك. يُحذف من Firebase Authentication، ويزيله Google من أنظمته النشطة والاحتياطية خلال 180 يومًا.",
  dv_del_3:"رموز هدايا محفظتك. تتوقف البطاقات المشاركة سلفًا عن العمل، وتستمر فترة Plus المجانية الجارية لدى صديقك.",
  dv_del_4:"تحذف Google بيانات الحساب المحذوف من أنظمتها خلال 180 يومًا كحد أقصى، ما لم يفرض القانون الاحتفاظ بها.",
  dv_keep_h:"ما لا يُحذف",
  dv_keep_1:"لقطاتك. إنها ملفات على هاتفك، في Download/Sphere، وتبقى حتى تحذفها.",
  dv_keep_2:"سجل مشترياتك. يحتفظ Google Play بسجلّه الخاص للمشتريات.",
  dv_keep_3:"ما تعلّمه Sphere من Framing على هاتفك. امحوه من الإعدادات، أو أزل تثبيت Sphere.",
  dv_keep_4:"إدخالات السجل التقني. تنتهي سجلات Sphere Cloud بعد 30 يومًا. وتنتهي نسخ بعض تفاصيل السجل على GitHub بعد مدة محدودة، وهي 90 يومًا افتراضيًا.",
  dv_some_h:"حذف بعض بياناتك مع الاحتفاظ بحسابك", dv_some_b:"يمكنك أن تطلب منا حذف الرسائل المحفوظة أو أسماء المشاريع أو ملخصات المشاريع دون حذف حسابك. اكتب إلى Yacine@kubeai.info من البريد الإلكتروني لحسابك واذكر ما تريد حذفه. سنحذفه خلال شهر واحد.", dv_mail_h:"بالبريد الإلكتروني",
  dv_mail_b:"إذا لم تستطع استخدام التطبيق، اكتب إلى Yacine@kubeai.info من البريد الإلكتروني لحسابك. سنحذف الحساب نيابةً عنك." }
  };
  /* Keep legal strings separate: pre-creating S.fr/S.ar would make
     SPHERE_LOAD_LANG think fr.js/ar.js are already loaded and skip them,
     and a later lang-file load would replace the object and wipe legal keys.
     t() consults SPHERE_LEGAL; English legal is also merged for fallback. */
  window.SPHERE_LEGAL = L;
  if (!S.en) S.en = {};
  for (var k in L.en) S.en[k] = L.en[k];
})();
var lang = "en";          /* language actually rendered: en | fr | ar */
var chosenLang = "en";    /* language picked in the menu, incl. fallback ones */
var LANG_NAMES = window.SPHERE_LANG_NAMES || {en:"English"};
var LANG_BASE = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^/]+$/, "") : "assets/") + "lang/";
var capMode = "tap";       /* tap | rec */
var capPhase = "done";     /* recording | done */
var capTimer = null;
var frameLen = 1;          /* 0 brief, 1 standard, 2 detailed, 3 comprehensive */
var heroMini = "text";
var heroState = "minis";   /* minis | menu | framing | idle */
var heroTheme = "day";
var menuStatus = null;     /* settings | rec | scroll | close | null */
var sortConfirmed = false;

function t(key){
  var v = STRINGS[lang] ? STRINGS[lang][key] : undefined;
  if ((v === undefined || v === null) && window.SPHERE_LEGAL && window.SPHERE_LEGAL[lang]) v = window.SPHERE_LEGAL[lang][key];
  if (v === undefined || v === null) v = STRINGS.en ? STRINGS.en[key] : undefined;
  if ((v === undefined || v === null) && window.SPHERE_LEGAL) v = window.SPHERE_LEGAL.en[key];
  return v;
}
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

function renderCaptureStatus(){
  var box = $("#capStatus"), txt = $("#capStatusText");
  box.classList.toggle("recording", capMode === "rec" && capPhase === "recording");
  if (capMode === "tap") txt.textContent = t("statusTap");
  else txt.textContent = capPhase === "recording" ? t("statusRec") : t("statusSaved");
}
function setCaptureMode(mode){
  capMode = mode;
  $$(".mode").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"); });
  clearTimeout(capTimer);
  var video = $("#rescueVideo");
  if (mode === "tap"){
    capPhase = "done";
    if (video){ video.dataset.userPaused = "1"; video.pause(); }
  } else {
    capPhase = "recording";
    if (video){ delete video.dataset.userPaused; playClip(video); }
    capTimer = setTimeout(function(){ capPhase = "done"; renderCaptureStatus(); }, 4000);
  }
  renderCaptureStatus();
}

function renderFraming(){
  $$(".framing-card").forEach(function(card){
    var ta = card.querySelector(".frame-text");
    ta.value = t("frameMsgs")[frameLen];
    ta.setAttribute("aria-label", t("msgLabel"));
    card.querySelector(".len-name").textContent = t("lenNames")[frameLen];
    card.querySelector(".pips").setAttribute("aria-label", t("lenNames")[frameLen]);
    card.querySelector(".shorter-btn").disabled = frameLen === 0;
    card.querySelector(".longer-btn").disabled = frameLen === 3;
    card.querySelector(".shorter-btn").setAttribute("aria-label", t("shorter"));
    card.querySelector(".longer-btn").setAttribute("aria-label", t("longer"));
    card.querySelector(".read-btn").setAttribute("aria-label", t("readAgain"));
    Array.prototype.forEach.call(card.querySelectorAll(".pips i"), function(d, i){
      d.className = i === frameLen ? "current" : (i < frameLen ? "done" : "");
    });
  });
}
var MINI_STATUS = {
  image:["statusImageLabel","statusImage"],
  text:["resultLabel","resultText"],
  open:["statusOpenLabel","statusOpen"],
  share:["statusShareLabel","statusShare"]
};
var MENU_STATUS = {
  settings:["menuSettingsLabel","menuSettingsText"],
  rec:["menuRecLabel","menuRecText"],
  scroll:["menuScrollLabel","menuScrollText"],
  close:["menuCloseLabel","menuCloseText"]
};
function renderHeroStatus(){
  var k;
  if (heroState === "menu") k = menuStatus ? MENU_STATUS[menuStatus] : ["menuStatusLabel","menuStatusText"];
  else if (heroState === "rescue") k = ["rescueStatusLabel","rescueStatusText"];
  else if (heroState === "idle" || heroState === "framing") k = ["menuCloseLabel","menuCloseText"];
  else k = MINI_STATUS[heroMini];
  $("#heroStatusLabel").textContent = t(k[0]);
  $("#heroStatusText").textContent = t(k[1]);
  var aria = {settings:"ariaSettings",capture:"ariaCapture",rec:"ariaRec",close:"ariaClose",scroll:"ariaScroll"};
  $$("[data-menu]").forEach(function(b){ b.setAttribute("aria-label", t(aria[b.dataset.menu])); });
  $$("[data-mini]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mini === heroMini ? "true" : "false");
  });
}

function renderSorting(){
  $("#sortStatus").textContent = sortConfirmed ? t("confirmed") : "";
  $("#confirmBtn").disabled = sortConfirmed;
}

function applyLang(next){
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = (window.SPHERE_RTL && window.SPHERE_RTL[next]) ? "rtl" : "ltr";
  var pt = t(/\/deletion\//.test(window.location.pathname) ? "dv_title" : "pv_title"); if (typeof pt === "string") document.title = pt;
  $$("[data-i18n]").forEach(function(el){
    var v = t(el.dataset.i18n);
    if (typeof v !== "string") return;
    if (el.dataset.i18n.indexOf("pv2_") === 0 && (v.indexOf("**") > -1 || v.indexOf("](") > -1)) {
      var esc = v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
      esc = esc.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
      esc = esc.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      el.innerHTML = esc;
    } else el.textContent = v;
  });
  $$(".legal table").forEach(function(tbl){
    var heads = Array.prototype.map.call(tbl.querySelectorAll("tr:first-child th"), function(th){ return th.textContent; });
    tbl.querySelectorAll("tr:not(:first-child)").forEach(function(tr){
      Array.prototype.forEach.call(tr.children, function(td, i){ if (heads[i]) td.setAttribute("data-label", heads[i]); });
    });
  });
  $$("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-menu-lang]").forEach(function(b){
    b.classList.toggle("selected", b.dataset.menuLang === chosenLang);
  });
  var slv = document.getElementById("setLangValue");
  if (slv) slv.textContent = LANG_NAMES[chosenLang] || "English";
  $$(".lang-menu-btn").forEach(function(b){ b.setAttribute("aria-label", t("langMenuLabel")); });
}

function setLangMenu(btn, open){
  var anyOpen = false;
  $$(".lang-menu-wrap").forEach(function(w){
    var b = w.querySelector(".lang-menu-btn"), m = w.querySelector(".lang-menu");
    var on = open && b === btn;
    m.hidden = !on;
    m.classList.remove("flip-up");
    if (on){
      anyOpen = true;
      /* Keep the whole scrollable menu inside the viewport: flip above
         the button when opening downward would run off the bottom. */
      if (m.getBoundingClientRect().bottom > window.innerHeight - 8) m.classList.add("flip-up");
    }
    b.setAttribute("aria-expanded", on ? "true" : "false");
  });
  /* Lock page scroll while the menu is open so touch/wheel scrolling
     moves the language list, not the page behind it. */
  document.documentElement.classList.toggle("lang-menu-open", anyOpen);
}
function selectLanguage(code, name, remember){
  chosenLang = code;
  if (remember !== false){ try { window.localStorage.setItem("sphere-lang", code); } catch (e) {} }
  setLangMenu(null, false);
  window.SPHERE_LOAD_LANG(code, LANG_BASE, function(ok){
    if (chosenLang !== code) return;
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
    applyLang(ok ? code : "en");
    if (!ok) $$("[data-fallback-note]").forEach(function(n){
      n.querySelector("[data-fallback-title]").textContent = t("fallbackTitle").replace("{name}", name || code);
      n.querySelector("[data-fallback-body]").textContent = t("fallbackBody");
      n.classList.add("show");
    });
  });
}
  /* first visit: follow the browser's language (Arabic opens in Arabic,
   right-to-left); a remembered manual choice always wins */
window.SPHERE_BUILD_MENU(selectLanguage);
(function initLanguage(){
  var urlLang = null;
  try { urlLang = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
  if (urlLang && LANG_NAMES[String(urlLang).toLowerCase()]){
    selectLanguage(String(urlLang).toLowerCase(), LANG_NAMES[String(urlLang).toLowerCase()], false);
    return;
  }
  var stored = null;
  try { stored = window.localStorage.getItem("sphere-lang"); } catch (e) {}
  if (stored && LANG_NAMES[stored]){
    selectLanguage(stored, LANG_NAMES[stored], false);
    return;
  }
  var prefs = (navigator.languages && navigator.languages.length)
    ? navigator.languages : [navigator.language || "en"];
  for (var i = 0; i < prefs.length; i++){
    var code = String(prefs[i] || "").toLowerCase().split("-")[0];
    if (LANG_NAMES[code]){
      selectLanguage(code, LANG_NAMES[code], false);
      return;
    }
  }
  applyLang("en");
})();

$$(".lang-menu-btn").forEach(function(b){
  b.addEventListener("click", function(){
    var m = b.parentElement.querySelector(".lang-menu");
    setLangMenu(b, m.hidden);
  });
});
document.addEventListener("click", function(e){
  if (!e.target.closest(".lang-menu-wrap")) setLangMenu(null, false);
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){
    var openBtn = document.querySelector('.lang-menu-btn[aria-expanded="true"]');
    if (openBtn){ setLangMenu(null, false); openBtn.focus(); }
  }
});
$$("[data-fallback-close]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
  });
});
$$(".mode").forEach(function(b){
  b.addEventListener("click", function(){ setCaptureMode(b.dataset.mode); });
});
$$(".shorter-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen > 0){ frameLen--; renderFraming(); } }); });
$$(".longer-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen < 3){ frameLen++; renderFraming(); } }); });
$$(".read-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    btn.disabled = true; btn.classList.add("spin");
    setTimeout(function(){ btn.disabled = false; btn.classList.remove("spin"); renderFraming(); }, 900);
  });
});
