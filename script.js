(() => {
  'use strict';

  const KEYS = {
    players: 'hara_players_v2',
    custom: 'hara_custom_questions_v2',
    sound: 'hara_sound_enabled_v2',
    battle: 'hara_battle_state_v2',
    usedQuestions: 'hara_used_questions_v1'
  };

  const banks = {
    confession: [
      'مين أكثر واحد في الشلة يسوي نفسه بريء؟',
      'إيش أكثر موقف محرج صار لك قدام أصحابك؟',
      'لو تبدّل حياتك مع أحد من الشلة ليوم، مين تختار؟',
      'إيش كذبة بسيطة قلتها وانكشفت بسرعة؟',
      'مين أكثر واحد يتأخر على اللمة ويجيب أعذار جاهزة؟',
      'إيش عادة غريبة عندك وما أحد يعرفها؟',
      'مين أكثر واحد يضحك في الوقت الغلط؟',
      'إيش أغرب رسالة أرسلتها بالغلط ولمين؟',
      'لو انقطعت الكهرباء والإنترنت أسبوع، مين أول واحد في الشلة بتدور عليه؟',
      'إيش أكثر أكلة تسوي نفسك تحبها مجاملةً؟' 
      'إيش أكثر موقف تمنيت الأرض تنشق وتبلعك؟',
      'متى آخر مرة قلت إنك مشغول وأنت بالحقيقة ما كنت تبغى تطلع؟',
      'إيش الشيء اللي تسويه إذا كنت لحالك وما تحب أحد يشوفك؟',
      'هل سبق مثّلت إنك فاهم موضوع وأنت ضايع تماماً؟',
      'إيش أكثر عذر استخدمته عشان تهرب من مشوار؟',
      'مين آخر شخص بحثت عن اسمه في مواقع التواصل بدافع الفضول؟',
      'هل سبق أرسلت رسالة لشخص ثم حذفتها قبل ما يقرأها؟',
      'إيش أكثر شيء طفولي ما زلت تحبه إلى اليوم؟',
      'متى آخر مرة ضحكت في وقت المفروض تكون فيه جاد؟',
      'إيش موقف بسيط ما زلت تتذكره وتستحي منه؟',
      'هل سبق نسبت لنفسك إنجازاً ما كان لك؟',
      'إيش أكثر عادة تحاول تخفيها عن أصحابك؟',
      'لو انعرض سجل بحثك الآن، أي بحث بتتمنى يختفي؟',
      'هل سبق وافقت على رأي المجموعة وأنت مقتنع بالعكس؟',
      'إيش أكثر شيء اشتريته وندمت عليه مباشرة؟',
      'متى آخر مرة غرت من نجاح شخص قريب منك؟',
      'هل سبق تجاهلت اتصال شخص لأنك ما كنت مستعد تكلمه؟',
      'إيش كلمة تقولها كثير وتتمنى تتخلص منها؟',
      'ما أكثر وعد قطعته لنفسك وما التزمت به؟',
      'هل سبق تظاهرت أنك ما شفت شخصاً حتى لا تسلّم عليه؟',
      'إيش أكثر موقف ضحكت فيه على شيء ما كان المفروض تضحك عليه؟',
      'لو تقدر تعتذر لشخص واحد الآن، من هو وعلى إيش؟',
      'ما أكثر سر صغير تخاف أن يكتشفه أصحابك؟',
      'هل سبق حكمت على شخص من أول لقاء ثم اكتشفت أنك غلطان؟',
      'إيش أكثر شيء تتظاهر أنك تحبه مجاملةً للآخرين؟',
      'متى آخر مرة قلت نصف الحقيقة عشان تتجنب مشكلة؟',
      'ما أغرب شيء احتفظت به لسبب ما تعرفه؟',
      'هل سبق فتحت محادثة قديمة فقط لتقرأها من جديد؟',
      'إيش أكثر صفة فيك تتمنى أصحابك ما يلاحظوها؟',
      'لو أصحابك اختاروا لك لقباً بناءً على تصرفاتك، إيش تتوقع يكون؟'
    ],
    challenge: [
      'قلّد واحد من الشلة لمدة 20 ثانية بدون ذكر اسمه.',
      'تكلّم باللغة العربية الفصحى لمدة 45 ثانية كاملة!',
      'خلّ الشلة تختار لك لقبًا مضحكًا لنهاية الجلسة.',
      'احكِ موقفًا مضحكًا صار لك بدون ما تبتسم أو تضحك.',
      'سوّ إعلانًا ارتجاليًا حماسياً لأقرب غرض موجود قدامك.',
      'امدح كل شخص في اللمة بكلمة واحدة مختلفة.',
      'مثّل فيلمًا أو مسلسلًا مشهورًا بدون كلام وخليهم يخمّنوا.',
      'عدّ من 20 إلى 1 بالعكس بأسرع ما عندك بدون غلطة.',
      'ارسل إيموجي عشوائي لأول محادثة عندك واشرح لهم السبب.',
      'غنّ مطلع أغنية معروفة بأسلوب نشرة الأخبار!'
    ],

    roast: [
      'من أكثر واحد يزني في الملعب؟','من أكبر واحد خشمه؟','من أكبر واحد طيزه؟',
      'من أكثر واحد ريحته تفوح من بعيد؟','من أكثر واحد شكله يحتاج تحديث؟','من أكثر واحد وجهه يجيب الهم؟',
      'من أكثر واحد كرشه سابقه؟','من أكثر واحد شعره كأنه عش غراب؟','من أكثر واحد لو شافه الحلاق استقال؟',
      'من أكثر واحد صوته مثل البوري؟','من أكثر واحد يمشي كأنه بطريق؟','من أكثر واحد يحتاج مراية تعتذر له؟',
      'من أكثر واحد ينام ويشخر كأنه مولد؟','من أكثر واحد لو دخل مطعم خافوا منه؟','من أكثر واحد وجهه ما يعرف الابتسامة؟',
      'من أكثر واحد يضحك بدون سبب؟','من أكثر واحد لو ركض يطلب إسعاف؟','من أكثر واحد ملابسه أكبر منه؟',
      'من أكثر واحد لو حلق شعره اختفى؟','من أكثر واحد شكله طالع من كرتون؟',
      'من أكثر واحد ممكن ينطرد من الملعب بسبب شكله؟','من أكثر واحد لو تزوجوا أصحابه ما يعزموه؟',
      'من أكثر واحد لو انقطع النت مات؟','من أكثر واحد يصلح يكون مهرج الشلة؟','من أكثر واحد لو تكلم ندمنا أننا سألناه؟'
    ],
    friendship: [
      'من أكثر شخص هنا ثقيل دم؟','من الموجودين يحتاج يراجع ثقته بنفسه؟','من أكثر شخص يتصنع الشخصية؟',
      'لو اضطررت تطرد لاعباً من الحارة، من تختار؟','من أكثر شخص هنا يحب نفسه بزيادة؟',
      'من الموجودين مستحيل تأتمنه على سر؟','من أكثر شخص يعطي نصائح وهو حياته ملخبطة؟',
      'من الشخص الذي لا تريد أن تكون مكانه أبداً؟','من أكثر شخص موجود لا تستطيع تحمل تصرفاته؟',
      'ما أغبى شيء فعلته لإثارة إعجاب شخص؟','هل سبق وكذبت على صديقك المقرب؟ ولماذا؟',
      'من آخر شخص فتشت حسابه أكثر من مرة؟','ما أكبر سر سخيف تخفيه عن أصحابك؟',
      'من الشخص الذي تتمنى ألا يجلس بجانبك الآن؟','ما أكثر رسالة ندمت أنك أرسلتها؟',
      'ما الاعتراف الذي لو قلته الآن ستتغير نظرة الشلة لك؟','هل سبق وخذلت أعز صاحب لك؟',
      'من الشخص الذي تتمنى يعتذر لك؟','لو رجع بك الزمن، من الشخص الذي لن تدخله حياتك؟',
      'ما الشيء الذي فعلته ولا تستطيع الاعتراف به بسهولة؟','هل سبق وكذبت على الشلة كلها في موضوع واحد؟',
      'من الموجودين تعرف عنه شيئاً لو قلته ستقوم مشكلة؟','ما السؤال الذي تتمنى ألا يسألك أحد إياه الليلة؟',
      'لو أعطوك فرصة تقرأ محادثات شخص واحد هنا، من تختار؟'
    ],
    love: [
      'لو لازم تكشف اسم شخص تحبه سراً، من هو؟','هل سبق وخنت شخصاً كان يثق فيك؟',
      'هل سبق ودخلت علاقة مع شخص وأنت تحب شخصاً آخر؟','ما السر الذي لو عرفه أهلك بتكون مصيبة؟',
      'هل سبق وتمنيت الانفصال بين اثنين تعرفهم؟','هل سبق وأرسلت كلاماً جنسياً لشخص ثم ندمت؟',
      'هل سبق وكذبت بشأن عدد علاقاتك؟','هل عندك حساب سري ما يعرفه أحد؟',
      'هل سبق واستغليت مشاعر شخص لمصلحتك؟','ما أكثر شيء تخاف ينكشف في هاتفك؟',
      'هل سبق حبيت شخصاً وما اعترفت له؟','هل سبق رجعت لشخص بعد ما قلت مستحيل أرجع له؟',
      'هل عندك شخص تتمنى يرسل لك الآن؟','هل سبق غرت من صديقك بسبب شخص؟',
      'هل سبق أعطيت شخصاً أملاً وأنت لا تريده؟','هل ما زلت تفكر في شخص من الماضي؟',
      'هل سبق رفضت شخصاً ثم ندمت؟'
    ]
  };

  const punishmentCategories = {
    funny: { label: 'إحراج وضحك', items: [
      'قلّد صوت دجاجة تحاول إقناع الجميع أنها أسد لمدة 30 ثانية.',
      'اضحك لمدة 30 ثانية دون سبب، وحاول إقناع الآخرين أن ضحكتك طبيعية.',
      'غنِّ أغنية حب لشبشب وكأنه حب حياتك.',
      'تحدث لمدة دقيقتين بصوت طفل عمره 5 سنوات.',
      'مثّل أنك مذيع أخبار وأعلن عن اختفاء آخر حبة بطاطس في الحارة.',
      'قلّد صوت خمس حيوانات وعلى الآخرين تخمينها.',
      'قل لكل لاعب في المجموعة صفة غريبة تميّزه.',
      'اعترف بأكثر موقف محرج حصل لك أمام الآخرين.',
      'امشِ كأنك عارض أزياء في مهرجان عالمي.',
      'قدّم نشرة جوية عن الطقس داخل الغرفة.',
      'قلّد شخصية شرير في فيلم كرتون لمدة دقيقة.',
      'ألقِ خطاب اعتذار رسمي للحارة لأنك خسرت.',
      'اضحك ضحكة شريرة لمدة 20 ثانية دون توقف.',
      'صفّق بحماس وامدح نفسك لمدة 15 ثانية.',
      'قل نكتة وحاول تضحّك ثلاثة من الموجودين خلال 30 ثانية.',
      'يقلّد صوت دجاجة لمدة دقيقة كاملة.','يغني أغنية أطفال وكأنه في حفل زفاف.','يقلّد مشية واحد من الموجودين.','يمثل أنه انطرد من الحارة بسبب غبائه.','يقلّد صوت ديك لمدة 30 ثانية وكأنه يصحّي الحارة.','يغني أغنية حزينة وكأن قلبه مكسور.','اعمل مقابلة صحفية مع نفسك بعد خسارتك.','حاول إقناع الجميع أنك دجاجة وليست إنساناً.','يعمل مؤتمر صحفي ويشرح لماذا هو أفشل لاعب.','يحكي أكثر موقف محرج صار له بدون كذب.','يمثل أنه يبكي ويترجى المجموعة تسامحه.','يسوي مشهد زواج من مخدة ويطلب موافقة الحضور.','يعمل إعلان زواج لنفسه أمام الجميع.','يخترع أغنية عن خسارته ويغنيها.','يعمل محاكمة لنفسه ويكون هو المتهم والمحامي والقاضي.','يعلن اعتزاله اللعبة بخطاب درامي مدته دقيقتان.','يقلّد قرداً لمدة دقيقة كاملة.','يمثل مشهد انهيار عصبي بسبب ضياع حبة بطاطس.','يغني أغنية حزينة وكأنه فقد أعز أصدقائه.'
    ] },
    daring: { label: 'جرأة وتحدي', items: [
      'دع المجموعة تختار لك لقباً والتزم به حتى نهاية اللعبة.',
      'تحدث باللهجة المصرية لمدة 3 جولات.',
      'امدح كل شخص في المجموعة بطريقة مبالغ فيها.',
      'حاول إقناع المجموعة أنك تستطيع قراءة الأفكار.',
      'تحدث بلهجة مختلفة يختارها اللاعبون لمدة جولتين.',
      'امدح الشخص الموجود على يمينك لمدة 30 ثانية دون تكرار أي صفة.',
      'حاول إقناع الجميع أنك أشهر شخص في العالم لمدة دقيقة.',
      'قف على قدم واحدة وألقِ خطاباً سياسياً لمدة 45 ثانية.',
      'ألقِ خطاباً انتخابياً لإقناع الجميع بانتخابك ملكاً للحارة، مع وعود مستحيلة.',
      'ألقِ خطاباً مؤثراً عن سبب استحقاقك للرحمة.',
      'اعترف بأكثر شيء تخاف منه بصراحة.',
      'اجلس بدون ما تلمس جوالك لمدة 10 دقائق كاملة.',
      'خلي الباقين يسمّوه «يا مولاي» لمدة جولتين.','اتصل بصاحبك وقل له: عندي اعتراف خطير... أنا غبي.','خلي المجموعة تختار لك صورة بروفايل مضحكة لمدة يوم.','اعترف بأكثر موقف محرج حصل لك.','ألقِ قصيدة حب لكرسي أو جدار.','قف وألقِ نشيداً وطنياً من تأليفك للحارة.','اعمل اعترافاً رسمياً: أنا أكثر واحد فاشل في الحارة.','خلي المجموعة تختار لك اسم دلع لمدة أسبوع.','غنِّ لشخص تختاره المجموعة وكأنك واقع في حبه.','لمدة 5 دقائق ممنوع تقول اسمك الحقيقي، ورد بلقبك الجديد.','يختار الجمهور شخصية غريبة ويلتزم بتمثيلها 10 دقائق.','يقلّد طريقة كلام كل لاعب ويكشف عيوبه المضحكة.','يختار لاعباً ويقول له 3 أشياء محرجة عنه، بدون تجريح حقيقي.','يتكلم بصوت مذيع أخبار لمدة 3 جولات.','يعمل 20 سكوات مع العد بصوت مغنٍ.'
    ] },
    creative: { label: 'إبداع وغرابة', items: [
      'تحدث لمدة دقيقتين دون استخدام حرف الميم.',
      'مثّل أنك روبوت فقد السيطرة على نفسه.',
      'مثّل مشهد موت درامي بسبب سقوط قطعة خبز.',
      'مثّل أنك فزت بكأس العالم أمام جمهور خيالي.',
      'مثّل مشهد مطاردة وأنت تهرب من بعوضة عملاقة.',
      'اخترع أغنية راب عن الشخص الذي اختار لك العقوبة.',
      'مثّل أنك بائع متجول وحاول بيع قلم للمجموعة بسعر مليون دولار.',
      'قلّد جميع اللاعبين واحداً تلو الآخر، وعلى كل شخص تخمين نفسه.',
      'حاول إقناع المجموعة بتقليد صوت حيوان تختاره، دون أن تخبرهم ما هو.',
      'تحدث لمدة دقيقة وكأنك تقدم محاضرة علمية عن فوائد البطاطس في بناء الحضارة.',
      'اخترع حركة سرية واجعل الجميع يتعلمونها خلال 30 ثانية.',
      'اذكر 10 أسماء حيوانات خلال 15 ثانية، دون تكرار.',
      'مثّل أنك تجري مكالمة هاتفية مع كائن فضائي يطلب منك إنقاذ الأرض.',
      'تحدث لمدة دقيقة وكأنك ملك يصدر قوانين غريبة للحارة.',
      'نفّذ رقصة انتصار بعد خسارتك وكأنك فزت بالبطولة.',
      'ألقِ قصيدة ارتجالية عن خسارتك.',
      'اخترع أغنية عن الشخص الموجود على يمينك.',
      'اشرح طريقة صنع الشاي وكأنك عالم فيزياء.',
      'مثّل أنك محقق عبقري تحاول حل لغز اختفاء فردة شبشب.',
      'اجعل المجموعة تختار لك ثلاث كلمات عشوائية، ثم ألّف قصة مضحكة تتضمن الكلمات الثلاث خلال دقيقة.',
      'حاول إقناع الجميع أن الماء أصبح أغلى من الذهب، مستخدماً حججاً مضحكة.',
      'اخترع رقصة جديدة وأجبر الجميع على تقليدها.',
      'قدّم مسرحية مدتها دقيقة ونصف، تؤدي فيها ثلاثة أدوار مختلفة.',
      'مثّل مشهد بكاء بسبب ضياع حبة بطاطس.','مثّل أنك لاعب كرة سجل هدفاً في نهائي كأس العالم.','بع شبشباً وكأنه أغلى منتج في العالم.','مثّل مشهد موت درامي بسبب عدم وجود إنترنت.','اخترع أغنية راب تسخر فيها من خسارتك.','مثّل أنك تتقدم لخطبة شخص من المجموعة (تمثيل فقط).','مثّل مشهد مطاردة خيالي وأنت تهرب من بعوضة.','يخترع أغنية عن خسارته ويغنيها.'
    ] },
    boss: { label: 'زعماء العقوبات', items: [
      'قدّم عرض مواهب لمدة دقيقة أمام الجميع.',
      'دع المجموعة تختار لك شخصية وعش دورها لمدة 3 جولات.',
      'قلّد ثلاثة لاعبين مشهورين في احتفالاتهم دون ذكر أسمائهم.',
      'حاول جعل الجميع يصفقون لك دون أن تطلب منهم التصفيق.',
      'ألقِ محاضرة تحفيزية عن فوائد الفشل.',
      'مثّل أنك مقدم برنامج مواهب، واختر لاعباً ليكون ضيفك وأجرِ معه مقابلة كوميدية.',
      'غنِّ نشيداً خاصاً بالحارة من تأليفك، مع حركات استعراضية.',
      'نفّذ عرضاً نهائياً يجمع بين الرقص والغناء والتمثيل وتقليد الحيوانات لمدة 90 ثانية.',
      'يعمل إعلان تسويقي لنفسه وكأنه أغلى منتج في العالم.','يقدم عرض مواهب مدته 3 دقائق والجمهور هو لجنة التحكيم.',
      'اخترع رياضة جديدة واشرح قوانينها ثم نفّذ مباراة تجريبية مع أحد اللاعبين.',
      'اشرب كوب ماء كامل دفعة واحدة!',
      'سوي 10 تمارين ضغط أو قفز في مكانك!'
    ] }
  };
  const penalties = Object.entries(punishmentCategories).flatMap(([key, category]) =>
    category.items.map((text) => ({ category: key, text }))
  );

  const $ = (selector) => document.querySelector(selector);
  const read = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  };
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const custom = read(KEYS.custom, { confession: [], challenge: [] });
  const players = read(KEYS.players, [
    { id: 'p1', name: 'حمود', score: 0, penalties: 0, team: 'A' },
    { id: 'p2', name: 'معتز', score: 0, penalties: 0, team: 'A' },
    { id: 'p3', name: 'أسامة', score: 0, penalties: 0, team: 'B' },
    { id: 'p4', name: 'دابي', score: 0, penalties: 0, team: 'B' }
  ]);
  const state = read(KEYS.battle, {
    mode: 'solo', teamAName: 'الحارة الشرقية', teamBName: 'الحارة الغربية',
    teamAScore: 0, teamBScore: 0, completedCount: 0, logs: []
  });

  let soundEnabled = read(KEYS.sound, true);
  let activePlayerId = players[0] ? players[0].id : null;
  let roundNumber = 1;
  let previewType = 'confession';
  let previewIndex = 0;
  let activeGame = 'confession';
  let currentQuestion = '';
  let previousIndex = -1;
  const usedQuestions = read(KEYS.usedQuestions, {});
  let timerDuration = 20;
  let timerRemaining = 20;
  let timerInterval = null;
  const wheelUsed = new Set();
  const usedPenaltyIndexes = new Set();
  let wheelSpinning = false;
  let penaltyShown = false;
  let wheelAngle = 0;

  // Hash-based view routing keeps the app in one document while preserving deep links.
  const aboutSection = document.getElementById('about');
  const howSection = document.getElementById('how');
  if (aboutSection && howSection) howSection.append(aboutSection);
  const routeById = { top: 'home', squad: 'squad', games: 'games', custom: 'custom', how: 'how', about: 'how' };
  const screens = Array.from(document.querySelectorAll('#app-main > section'));
  const heroScreen = screens.find((section) => section.classList.contains('hero'));
  if (heroScreen) heroScreen.dataset.routeScreen = 'home';
  screens.filter((section) => section !== heroScreen).forEach((section) => {
    section.dataset.routeScreen = routeById[section.id] || 'home';
  });
  function navigate(route, push) {
    const view = ['home', 'squad', 'games', 'custom', 'how'].includes(route) ? route : 'home';
    document.body.dataset.view = view;
    screens.forEach((screen) => { screen.hidden = screen.dataset.routeScreen !== view; });
    document.querySelectorAll('.desktop-nav a').forEach((link) => {
      if (routeById[link.hash.slice(1)] === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (push && location.hash !== '#' + view) history.pushState({ view }, '', '#' + view);
    const active = screens.find((screen) => !screen.hidden);
    if (active) active.scrollTop = 0;
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const route = routeById[link.hash.slice(1)];
    if (!route) return;
    event.preventDefault();
    navigate(route, true);
  });
  window.addEventListener('popstate', () => navigate(routeById[location.hash.slice(1)] || location.hash.slice(1), false));
  window.addEventListener('hashchange', () => navigate(routeById[location.hash.slice(1)] || location.hash.slice(1), false));
  navigate(routeById[location.hash.slice(1)] || location.hash.slice(1), false);

  const getPlayer = () => players.find((player) => player.id === activePlayerId) || null;
  const teamName = (team) => team === 'B' ? state.teamBName : state.teamAName;
  const normalizeQuestion = (value) => String(value).trim().replace(/\\s+/g, ' ').toLocaleLowerCase();
  const getPool = (type) => {
    const seen = new Set();
    return (banks[type] || []).concat(custom[type] || []).filter((question) => {
      const key = normalizeQuestion(question);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const savePlayers = () => write(KEYS.players, players);
  const saveState = () => write(KEYS.battle, state);

  function playTone(frequency, duration, type) {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const context = new AudioContextClass();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type || 'sine';
      oscillator.frequency.value = frequency || 520;
      gain.gain.setValueAtTime(0.07, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + (duration || 0.09));
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + (duration || 0.09));
    } catch {}
  }

  function addLog(message) {
    const time = new Date().toLocaleTimeString('ar-YE', { hour: '2-digit', minute: '2-digit' });
    state.logs.unshift({ text: message, time: time });
    state.logs = state.logs.slice(0, 6);
    saveState();
    renderLog();
  }

  function renderLog() {
    const box = $('#activity-feed-box');
    const list = $('#activity-list');
    if (!box || !list) return;
    box.hidden = !state.logs.length;
    list.innerHTML = state.logs.map((entry) =>
      '<li><span>' + escapeHTML(entry.text) + '</span><time>' +
      escapeHTML(entry.time) + '</time></li>'
    ).join('');
  }

  function updateTurn() {
    const player = getPlayer();
    $('#current-turn-name').textContent = player ? player.name : 'لم يتم اختيار لاعب بعد';
    $('#current-turn-team').hidden = state.mode !== 'teams' || !player;
    $('#current-turn-team').textContent = player ? teamName(player.team) : '';
    $('#round-counter').textContent = 'الجولة ' + roundNumber;
    $('#dialog-player-pill').textContent = player
      ? (state.mode === 'teams' ? 'الدور: ' + player.name + ' — ' + teamName(player.team) : 'الدور: ' + player.name)
      : 'الدور: الشلة';
  }

  function renderHero() {
    const pool = getPool(previewType);
    if (!pool.length) return;
    previewIndex = previewIndex % pool.length;
    const challenge = previewType === 'challenge';
    $('#hero-card-badge').textContent = challenge ? 'جاهز للتحدي؟' : 'جاهز تعترف؟';
    $('#hero-card-counter').textContent =
      String(previewIndex + 1).padStart(2, '0') + ' / ' + String(pool.length).padStart(2, '0');
    $('#hero-card-icon').textContent = challenge ? '⚡' : '؟';
    $('#hero-card-question').textContent = pool[previewIndex];
    $('#hero-card-mode').textContent = challenge ? 'تحدي الحارة' : 'كرسي الاعتراف';
    $('#hero-main-card').classList.toggle('is-challenge', challenge);
    $('#hero-mini-icon').textContent = challenge ? '؟' : '⚡';
    $('#hero-mini-title').textContent = challenge ? 'كرسي الاعتراف' : 'تحدي الحارة';
    $('#hero-mini-sub').textContent = 'اضغط للتبديل بين اللعبتين';
  }

  function renderPlayers() {
    const grid = $('#players-grid');
    const maxScore = players.length ? Math.max.apply(null, players.map((player) => Number(player.score) || 0)) : 0;

    if (!players.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#ada3bc">أضف أسماء الشلة لبدء اللعب.</p>';
    } else {
      grid.innerHTML = players.map((player) => {
        const isActive = player.id === activePlayerId;
        const isLeader = maxScore > 0 && player.score === maxScore;
        const team = player.team === 'B' ? 'B' : 'A';
        const teamClass = team === 'B' ? ' is-team-b' : '';
        const teamBadge = state.mode === 'teams'
          ? '<div class="player-team-row"><span>الفريق</span><button class="team-toggle-pill' + teamClass +
            '" type="button" data-action="toggle-team">' + escapeHTML(teamName(team)) + '</button></div>'
          : '';
        return '<article class="player-card' + (isActive ? ' is-active' : '') + '" data-player-id="' + escapeHTML(player.id) + '">' +
          '<div class="player-top"><div class="player-info">' +
          '<span class="player-avatar">' + escapeHTML(player.name.slice(0, 1)) + '</span>' +
          '<span class="player-name" title="' + escapeHTML(player.name) + '">' + escapeHTML(player.name) +
          (isLeader ? ' <span class="leader-crown">👑</span>' : '') + '</span></div>' +
          '<button class="remove-player-btn" type="button" data-action="remove" aria-label="حذف ' + escapeHTML(player.name) + '">×</button></div>' +
          teamBadge +
          '<div class="player-bottom"><span class="score-pill">' + (Number(player.score) || 0) + ' نقطة</span>' +
          '<div class="score-controls"><button class="set-turn-btn" type="button" data-action="turn">' +
          (isActive ? 'الدور الحالي' : 'اختيار الدور') + '</button>' +
          '<button class="score-btn" type="button" data-action="minus" aria-label="إنقاص نقطة">−</button>' +
          '<button class="score-btn" type="button" data-action="plus" aria-label="إضافة نقطة">+</button></div></div></article>';
      }).join('');
    }

    const avatars = $('#hero-avatars');
    avatars.innerHTML = players.slice(0, 4).map((player) => '<i>' + escapeHTML(player.name.slice(0, 1)) + '</i>').join('');
    $('#hero-squad-summary').textContent = players.length
      ? players.length + ' لاعبين جاهزين للّعب'
      : 'اللعبة أحلى لما تكون الشلة كاملة!';
    drawWheel();
    $('#spin-wheel-btn').disabled = wheelSpinning || players.length < 2;
  }

  function drawWheel() {
    const canvas = $('#player-wheel');
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    const size = Math.max(240, Math.floor(box.width || 300));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const radius = size / 2 - 5;
    const slice = players.length ? Math.PI * 2 / players.length : Math.PI * 2;
    ctx.clearRect(0, 0, size, size);
    players.forEach((player, index) => {
      const start = wheelAngle + index * slice - Math.PI / 2;
      const end = start + slice;
      ctx.beginPath(); ctx.moveTo(size / 2, size / 2); ctx.arc(size / 2, size / 2, radius, start, end); ctx.closePath();
      ctx.fillStyle = ['#6f49a2', '#a45e87', '#3e78a0', '#b27736', '#4b907a'][index % 5]; ctx.fill();
      ctx.strokeStyle = '#f8f2ff88'; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.translate(size / 2, size / 2); ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.max(11, Math.min(17, 210 / Math.max(1, players.length)))}px Tahoma, Arial`;
      const maxWidth = Math.max(34, radius * .65);
      let label = player.name;
      while (ctx.measureText(label).width > maxWidth && label.length > 3) label = label.slice(0, -2) + '…';
      ctx.fillText(label, radius - 14, 0, maxWidth); ctx.restore();
    });
    ctx.beginPath(); ctx.arc(size / 2, size / 2, 15, 0, Math.PI * 2); ctx.fillStyle = '#f8f2ff'; ctx.fill();
  }

  function openWheel() {
    drawWheel();
    const dialog = $('#wheel-dialog');
    if (players.length < 2) $('#wheel-status').textContent = 'أضف لاعبين على الأقل عشان تلف العجلة.';
    else $('#wheel-status').textContent = `${players.filter((player) => wheelUsed.has(player.id)).length} من ${players.length} طلع لهم الدور في هذي الدورة.`;
    if (!dialog.open) dialog.showModal();
  }

  function renderBattle() {
    const isTeams = state.mode === 'teams';
    $('#mode-solo-btn').classList.toggle('active', !isTeams);
    $('#mode-teams-btn').classList.toggle('active', isTeams);
    $('#teams-battle-board').hidden = !isTeams;
    $('#player-team-select').hidden = !isTeams;
    $('#team-a-name').value = state.teamAName;
    $('#team-b-name').value = state.teamBName;
    $('#team-a-score').textContent = state.teamAScore;
    $('#team-b-score').textContent = state.teamBScore;
    $('#player-team-select').options[0].textContent = state.teamAName;
    $('#player-team-select').options[1].textContent = state.teamBName;
    updateTurn();
  }

  function renderCounts() {
    $('#confession-count-tag').textContent = getPool('confession').length + ' سؤال واعتراف';
    $('#challenge-count-tag').textContent = getPool('challenge').length + ' تحدي';
    ['roast', 'friendship', 'love'].forEach((type) => {
      const tag = document.getElementById(type + '-count-tag');
      if (tag) tag.textContent = getPool(type).length + ' سؤال';
    });
  }

  function renderCustom() {
    const all = [];
    ['confession', 'challenge'].forEach((type) => {
      (custom[type] || []).forEach((text, index) => all.push({ type, text, index }));
    });
    $('#custom-total-count').textContent = all.length;
    $('#clear-custom-btn').hidden = all.length === 0;
    if (!all.length) {
      $('#custom-items-list').innerHTML =
        '<li class="empty-custom">ما أضفت أسئلة خاصة بعد. اكتب أول سؤال من هنا!</li>';
    } else {
      $('#custom-items-list').innerHTML = all.map((item) =>
        '<li><div class="custom-item-meta"><span class="custom-badge' +
        (item.type === 'challenge' ? ' is-challenge' : '') + '">' +
        (item.type === 'challenge' ? 'تحدي' : 'اعتراف') + '</span><span class="custom-item-text" title="' +
        escapeHTML(item.text) + '">' + escapeHTML(item.text) + '</span></div>' +
        '<button type="button" class="text-danger-btn" data-custom-type="' + item.type +
        '" data-custom-index="' + item.index + '">حذف</button></li>'
      ).join('');
    }
    renderCounts();
    renderHero();
  }

  function setQuestion(forcedQuestion) {
    const pool = getPool(activeGame);
    if (!pool.length) return;
    const used = new Set(usedQuestions[activeGame] || []);
    let available = pool.filter((question) => !used.has(normalizeQuestion(question)));
    if (forcedQuestion) {
      currentQuestion = forcedQuestion;
    } else {
      if (!available.length) {
        used.clear();
        available = pool.slice();
      }
      const choices = available.filter((question) => normalizeQuestion(question) !== normalizeQuestion(currentQuestion));
      const source = choices.length ? choices : available;
      currentQuestion = source[Math.floor(Math.random() * source.length)];
    }
    used.add(normalizeQuestion(currentQuestion));
    usedQuestions[activeGame] = Array.from(used);
    write(KEYS.usedQuestions, usedQuestions);
    previousIndex = pool.findIndex((question) => normalizeQuestion(question) === normalizeQuestion(currentQuestion));
    $('#dialog-title').textContent = currentQuestion;
    $('#copy-status').textContent = '';
    $('#penalty-box').hidden = true;
    penaltyShown = false;
    $('#penalty-turn-btn').disabled = false;
    resetTimer(timerDuration);
  }

  function openGame(type, forcedQuestion) {
    activeGame = type;
    previousIndex = -1;
    const challenge = type === 'challenge';
    const gameLabels = {
      confession: 'كرسي الاعتراف', roast: 'أسئلة الملعب البضان',
      friendship: 'أسئلة الشلة والأصدقاء', love: 'أسئلة الحب والعلاقات',
      challenge: 'تحدي الحارة'
    };
    $('#dialog-eyebrow').textContent = challenge ? '⚡ تحدي الحارة' : '؟ ' + (gameLabels[type] || 'كرسي الاعتراف');
    $('#dialog-icon').textContent = challenge ? '⚡' : '؟';
    $('#dialog-subtitle').textContent = challenge
      ? 'نفّذ التحدي قبل ما يخلص الوقت!'
      : 'جاوب بصراحة… أو اسحب عقوبة!';
    $('#timer-box').hidden = !challenge;
    updateTurn();
    setQuestion(forcedQuestion);
    const dialog = $('#play-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    playTone(560, 0.09);
  }

  function pickNextPlayer(excludeCurrent) {
    if (!players.length) {
      activePlayerId = null;
      renderPlayers();
      updateTurn();
      return;
    }
    let candidates = players;
    const current = getPlayer();
    if (excludeCurrent && current) wheelUsed.add(current.id);
    if (state.mode === 'teams' && current) {
      const opposite = players.filter((player) => player.team !== current.team);
      if (opposite.length) candidates = opposite;
    } else if (excludeCurrent && players.length > 1) {
      candidates = players.filter((player) => player.id !== activePlayerId);
    }
    let unseen = candidates.filter((player) => !wheelUsed.has(player.id));
    if (!unseen.length) {
      unseen = players.filter((player) => !wheelUsed.has(player.id));
      if (!unseen.length) {
        wheelUsed.clear();
        unseen = candidates;
      }
    }
    if (unseen.length) candidates = unseen;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    activePlayerId = chosen.id;
    wheelUsed.add(chosen.id);
    renderPlayers();
    updateTurn();
  }

  function adjustTeamScore(team, delta) {
    const key = team === 'B' ? 'teamBScore' : 'teamAScore';
    state[key] = Math.max(0, (Number(state[key]) || 0) + delta);
    saveState();
    renderBattle();
  }

  function formatTime(seconds) {
    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' +
      String(seconds % 60).padStart(2, '0');
  }

  function updateTimer() {
    $('#timer-display').textContent = timerRemaining <= 0 ? 'انتهى الوقت!' : formatTime(timerRemaining);
    $('#timer-display').classList.toggle('is-urgent', timerRemaining <= 5 && timerRemaining > 0);
    $('#timer-fill').style.width = (timerDuration ? timerRemaining / timerDuration * 100 : 0) + '%';
  }

  function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    $('#timer-toggle-btn').textContent = 'ابدأ المؤقت ▶';
  }

  function resetTimer(duration) {
    stopTimer();
    if (duration) timerDuration = duration;
    timerRemaining = timerDuration;
    updateTimer();
  }

  function resetSession() {
    players.forEach((player) => {
      player.score = 0;
      player.penalties = 0;
    });
    state.teamAScore = 0;
    state.teamBScore = 0;
    state.completedCount = 0;
    state.logs = [];
    usedPenaltyIndexes.clear();
    wheelUsed.clear();
    roundNumber = 1;
    savePlayers();
    saveState();
    renderPlayers();
    renderBattle();
    renderLog();
  }

  function summaryData() {
    const sorted = players.slice().sort((a, b) => (b.score || 0) - (a.score || 0));
    const top = sorted.length && sorted[0].score > 0 ? sorted[0] : null;
    const penaltiesSorted = players.slice().sort((a, b) => (b.penalties || 0) - (a.penalties || 0));
    const penaltyLeader = penaltiesSorted.length && penaltiesSorted[0].penalties > 0 ? penaltiesSorted[0] : null;
    let winnerLabel = 'المتصدر';
    let winnerName = top ? top.name : 'كل الشلة فايزة!';
    let winnerScore = top ? top.score + ' نقطة' : 'جلسة وناسة';
    if (state.mode === 'teams') {
      winnerLabel = 'الفريق الفائز';
      if (state.teamAScore > state.teamBScore) {
        winnerName = state.teamAName;
      } else if (state.teamBScore > state.teamAScore) {
        winnerName = state.teamBName;
      } else {
        winnerName = 'تعادل حماس بين الفريقين!';
      }
      winnerScore = state.teamAScore + ' × ' + state.teamBScore;
    }
    return { sorted, top, penaltyLeader, winnerLabel, winnerName, winnerScore };
  }

  function showSummary() {
    const data = summaryData();
    $('#summary-winner-label').textContent = data.winnerLabel;
    $('#summary-winner-name').textContent = data.winnerName;
    $('#summary-winner-score').textContent = data.winnerScore;
    $('#stat-top-player').textContent = data.top ? data.top.name + ' (' + data.top.score + ')' : 'لا يوجد بعد';
    $('#stat-top-penalties').textContent = data.penaltyLeader
      ? data.penaltyLeader.name + ' (' + data.penaltyLeader.penalties + ')'
      : 'ولا عقوبة!';
    $('#stat-completed-count').textContent = state.completedCount;
    $('#stat-rounds-count').textContent = roundNumber;
    $('#summary-standings').hidden = !data.sorted.length;
    $('#summary-standings').innerHTML = data.sorted.map((player, index) =>
      '<div class="standing-row"><span>' + (index + 1) + '. ' + escapeHTML(player.name) +
      (state.mode === 'teams' ? ' — ' + escapeHTML(teamName(player.team)) : '') +
      '</span><strong>' + player.score + ' نقطة</strong></div>'
    ).join('');
    $('#summary-copy-status').textContent = '';
    const dialog = $('#summary-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  async function shareText(title, text, statusElement) {
    try {
      if (navigator.share) {
        await navigator.share({ title, text });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard unavailable');
      }
      statusElement.textContent = 'تمت المشاركة أو نسخ النص بنجاح.';
    } catch (error) {
      statusElement.textContent = error && error.name === 'AbortError'
        ? 'تم إلغاء المشاركة.'
        : 'تعذر النسخ التلقائي. يمكنك تحديد النص ونسخه يدوياً.';
    }
  }

  // Sound toggle
  $('#sound-toggle').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    write(KEYS.sound, soundEnabled);
    $('#sound-toggle').setAttribute('aria-pressed', String(soundEnabled));
    $('#sound-icon').textContent = soundEnabled ? '🔊' : '🔇';
    playTone(650, 0.08);
  });
  $('#sound-toggle').setAttribute('aria-pressed', String(soundEnabled));
  $('#sound-icon').textContent = soundEnabled ? '🔊' : '🔇';

  // Hero preview interactions
  $('#cycle-hero-card').addEventListener('click', () => {
    const pool = getPool(previewType);
    previewIndex = (previewIndex + 1) % pool.length;
    renderHero();
  });
  $('#hero-mini-card').addEventListener('click', () => {
    previewType = previewType === 'confession' ? 'challenge' : 'confession';
    previewIndex = 0;
    renderHero();
  });
  $('#hero-main-card').addEventListener('click', () => {
    const pool = getPool(previewType);
    openGame(previewType, pool[previewIndex % pool.length]);
  });
  $('#hero-main-card').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const pool = getPool(previewType);
      openGame(previewType, pool[previewIndex % pool.length]);
    }
  });

  // Player and team management
  $('#mode-solo-btn').addEventListener('click', () => {
    state.mode = 'solo';
    saveState();
    renderBattle();
    renderPlayers();
  });
  $('#mode-teams-btn').addEventListener('click', () => {
    state.mode = 'teams';
    players.forEach((player, index) => {
      if (!player.team) player.team = index % 2 ? 'B' : 'A';
    });
    savePlayers();
    saveState();
    renderBattle();
    renderPlayers();
  });
  $('#team-a-name').addEventListener('change', () => {
    state.teamAName = $('#team-a-name').value.trim() || 'الفريق الأول';
    saveState();
    renderBattle();
    renderPlayers();
  });
  $('#team-b-name').addEventListener('change', () => {
    state.teamBName = $('#team-b-name').value.trim() || 'الفريق الثاني';
    saveState();
    renderBattle();
    renderPlayers();
  });
  document.querySelectorAll('[data-team-adjust]').forEach((button) => {
    button.addEventListener('click', () => adjustTeamScore(button.dataset.teamAdjust, Number(button.dataset.delta)));
  });

  $('#add-player-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#player-name-input');
    const name = input.value.trim();
    if (!name) return;
    if (players.some((player) => player.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      input.setCustomValidity('هذا الاسم موجود بالفعل');
      input.reportValidity();
      input.setCustomValidity('');
      return;
    }
    const player = {
      id: 'player-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
      name,
      score: 0,
      penalties: 0,
      team: state.mode === 'teams' ? $('#player-team-select').value : 'A'
    };
    players.push(player);
    if (!activePlayerId) activePlayerId = player.id;
    input.value = '';
    savePlayers();
    renderPlayers();
    updateTurn();
    addLog('انضم ' + name + ' إلى الحارة');
  });

  $('#players-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const card = button.closest('.player-card');
    const player = players.find((item) => item.id === card.dataset.playerId);
    if (!player) return;
    const action = button.dataset.action;
    if (action === 'remove') {
      players.splice(players.indexOf(player), 1);
      if (activePlayerId === player.id) activePlayerId = players[0] ? players[0].id : null;
      savePlayers();
      renderPlayers();
      updateTurn();
      addLog('تم حذف ' + player.name + ' من الشلة');
    } else if (action === 'turn') {
      activePlayerId = player.id;
      wheelUsed.add(player.id);
      renderPlayers();
      updateTurn();
    } else if (action === 'plus' || action === 'minus') {
      const delta = action === 'plus' ? 1 : -1;
      player.score = Math.max(0, (Number(player.score) || 0) + delta);
      if (state.mode === 'teams') adjustTeamScore(player.team, delta);
      savePlayers();
      renderPlayers();
    } else if (action === 'toggle-team' && state.mode === 'teams') {
      player.team = player.team === 'B' ? 'A' : 'B';
      savePlayers();
      renderPlayers();
      updateTurn();
    }
  });

  $('#pick-random-player').addEventListener('click', () => {
    pickNextPlayer(false);
    playTone(620, 0.08);
  });
  $('#open-wheel-btn').addEventListener('click', openWheel);
  $('#close-wheel-btn').addEventListener('click', () => $('#wheel-dialog').close());
  $('#wheel-dialog').addEventListener('click', (event) => { if (event.target === $('#wheel-dialog')) $('#wheel-dialog').close(); });
  $('#spin-wheel-btn').addEventListener('click', () => {
    if (wheelSpinning || players.length < 2) return;
    const eligible = players.filter((player) => !wheelUsed.has(player.id));
    if (!eligible.length) wheelUsed.clear();
    const pool = players.filter((player) => !wheelUsed.has(player.id));
    const winner = pool[Math.floor(Math.random() * pool.length)];
    const winnerIndex = players.findIndex((player) => player.id === winner.id);
    const slice = Math.PI * 2 / players.length;
    const target = -(winnerIndex + .5) * slice;
    const current = ((wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const desired = ((target % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const turns = 5 + Math.random() * 3;
    const delta = turns * Math.PI * 2 + ((desired - current + Math.PI * 2) % (Math.PI * 2));
    wheelSpinning = true; $('#spin-wheel-btn').disabled = true;
    const startAngle = wheelAngle; const startTime = performance.now(); const duration = 3600;
    function animate(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      wheelAngle = startAngle + delta * eased; drawWheel();
      if (progress < 1) { requestAnimationFrame(animate); return; }
      wheelAngle = ((wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      activePlayerId = winner.id; wheelUsed.add(winner.id); wheelSpinning = false;
      renderPlayers(); updateTurn();
      $('#wheel-status').textContent = `طلع الدور على ${winner.name}! (${players.filter((player) => wheelUsed.has(player.id)).length} من ${players.length})`;
      $('#spin-wheel-btn').disabled = false;
      addLog('🎡 اختارت العجلة ' + winner.name);
    }
    requestAnimationFrame(animate);
  });
  window.addEventListener('resize', drawWheel);
  $('#reset-scores-btn').addEventListener('click', () => {
    if (window.confirm('هل تريد تصفير جميع النقاط وبدء جولة جديدة؟')) {
      resetSession();
      playTone(360, 0.1);
    }
  });
  $('#clear-log-btn').addEventListener('click', () => {
    state.logs = [];
    saveState();
    renderLog();
  });

  // Custom questions
  $('#custom-question-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const type = $('#custom-category').value;
    const text = $('#custom-text').value.trim();
    if (!text) return;
    custom[type] = custom[type] || [];
    custom[type].push(text);
    write(KEYS.custom, custom);
    $('#custom-text').value = '';
    renderCustom();
    addLog('تمت إضافة سؤال جديد إلى ' + (type === 'challenge' ? 'التحديات' : 'الاعترافات'));
  });
  $('#custom-items-list').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-custom-type]');
    if (!button) return;
    const type = button.dataset.customType;
    const index = Number(button.dataset.customIndex);
    custom[type].splice(index, 1);
    write(KEYS.custom, custom);
    renderCustom();
  });
  $('#clear-custom-btn').addEventListener('click', () => {
    if (!window.confirm('هل تريد حذف كل الأسئلة التي أضفتها؟')) return;
    custom.confession = [];
    custom.challenge = [];
    write(KEYS.custom, custom);
    renderCustom();
  });

  // Game entry points
  document.querySelectorAll('[data-game]').forEach((button) => {
    button.addEventListener('click', () => openGame(button.dataset.game));
  });
  $('#next-question').addEventListener('click', () => {
    setQuestion();
    playTone(520, 0.07);
  });
  $('#switch-turn-dialog').addEventListener('click', () => {
    if (!players.length) {
      $('#copy-status').textContent = 'أضف أسماء الشلة من قسم شلة الليلة أولاً.';
      return;
    }
    pickNextPlayer(true);
    roundNumber += 1;
    updateTurn();
    setQuestion();
  });

  // Challenge timer
  $('#timer-toggle-btn').addEventListener('click', () => {
    if (timerInterval) {
      stopTimer();
      return;
    }
    if (timerRemaining <= 0) timerRemaining = timerDuration;
    $('#timer-toggle-btn').textContent = 'إيقاف المؤقت ⏸';
    playTone(600, 0.08);
    timerInterval = window.setInterval(() => {
      timerRemaining -= 1;
      updateTimer();
      if (timerRemaining <= 5 && timerRemaining > 0) playTone(500, 0.06);
      if (timerRemaining <= 0) {
        stopTimer();
        $('#timer-display').textContent = 'انتهى الوقت! ⏰';
        playTone(320, 0.35, 'sawtooth');
      }
    }, 1000);
  });
  $('#timer-reset-btn').addEventListener('click', () => resetTimer(timerDuration));
  document.querySelectorAll('.preset-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      resetTimer(Number(button.dataset.seconds));
    });
  });

  // Turn outcomes and dialog controls
  $('#complete-turn-btn').addEventListener('click', () => {
    stopTimer();
    const player = getPlayer();
    state.completedCount += 1;
    if (player) {
      player.score = (Number(player.score) || 0) + 1;
      if (state.mode === 'teams') adjustTeamScore(player.team, 1);
      savePlayers();
      addLog('✔ ' + player.name + ' أنجز ' + (activeGame === 'challenge' ? 'تحدي' : 'اعتراف') + ' (+1 نقطة)');
      pickNextPlayer(true);
      roundNumber += 1;
      $('#copy-status').textContent = 'كفو! '+ player.name + ' حصل على نقطة. الدور انتقل للاعب التالي.';
    } else {
      addLog('✔ الشلة أنجزت الجولة');
      $('#copy-status').textContent = 'كفو! تم إنجاز الجولة بنجاح.';
    }
    saveState();
    renderBattle();
    renderPlayers();
    playTone(820, 0.14);
    window.setTimeout(() => {
      if ($('#play-dialog').open) setQuestion();
    }, 900);
  });

  $('#penalty-turn-btn').addEventListener('click', () => {
    if (penaltyShown) return;
    stopTimer();
    if (usedPenaltyIndexes.size >= penalties.length) usedPenaltyIndexes.clear();
    const available = penalties.map((item, index) => ({ item, index })).filter(({ index }) => !usedPenaltyIndexes.has(index));
    const selection = available[Math.floor(Math.random() * available.length)];
    usedPenaltyIndexes.add(selection.index);
    penaltyShown = true;
    $('#penalty-turn-btn').disabled = true;
    $('#penalty-text').textContent = selection.item.text;
    $('#penalty-category').textContent = '· ' + punishmentCategories[selection.item.category].label;
    $('#penalty-box').hidden = false;
    const player = getPlayer();
    if (player) {
      player.penalties = (Number(player.penalties) || 0) + 1;
      savePlayers();
      addLog('🎲 ' + player.name + ' سحب عقوبة');
    } else {
      addLog('🎲 تم سحب عقوبة للجولة');
    }
    playTone(340, 0.18, 'triangle');
  });

  $('#copy-question').addEventListener('click', () => {
    const player = getPlayer();
    const title = activeGame === 'challenge' ? '⚡ تحدي الحارة' : '؟ كرسي الاعتراف';
    const text = title + (player ? ' — ' + player.name : '') + '\n' + currentQuestion + '\n— من لعبة الحارة';
    shareText('لعبة الحارة', text, $('#copy-status'));
  });

  const playDialog = $('#play-dialog');
  $('.close-dialog').addEventListener('click', () => {
    stopTimer();
    if (typeof playDialog.close === 'function') playDialog.close();
    else playDialog.removeAttribute('open');
  });
  playDialog.addEventListener('click', (event) => {
    if (event.target === playDialog) {
      stopTimer();
      if (typeof playDialog.close === 'function') playDialog.close();
    }
  });
  playDialog.addEventListener('close', stopTimer);

  // Session summary and sharing
  $('#open-summary-btn').addEventListener('click', showSummary);
  $('#close-summary-btn').addEventListener('click', () => $('#summary-dialog').close());
  $('#summary-dialog').addEventListener('click', (event) => {
    if (event.target === $('#summary-dialog')) $('#summary-dialog').close();
  });
  $('#share-summary-btn').addEventListener('click', () => {
    const data = summaryData();
    const text = [
      '🏆 ملخص ليلة الحارة',
      data.winnerLabel + ': ' + data.winnerName + ' (' + data.winnerScore + ')',
      'صائد النقاط: ' + (data.top ? data.top.name + ' (' + data.top.score + ')' : '—'),
      'ملك العقوبات: ' + (data.penaltyLeader ? data.penaltyLeader.name : '—'),
      'الأدوار المنجزة: ' + state.completedCount
    ].join('\n');
    shareText('ملخص لعبة الحارة', text, $('#summary-copy-status'));
  });
  $('#new-session-from-summary').addEventListener('click', () => {
    resetSession();
    $('#summary-dialog').close();
  });

  // Initial UI state
  $('#year').textContent = String(new Date().getFullYear());
  renderBattle();
  renderPlayers();
  renderHero();
  renderCustom();
  renderLog();
  updateTimer();
})();
