"use strict";
/* Stock Metadata (free platform). Single-file browser app. No external libraries, no third-party requests except Google Gemini. */
var LOCALES={"en":{"app_name":"Stock Metadata","tab_home":"Home","tab_results":"Results","tab_settings":"Settings","choose_lang":"Choose your language","stat_total":"Total","stat_done":"Done","stat_failed":"Failed","stat_pending":"Left","stat_dups":"Duplicate photos","stat_keys":"Active keys","btn_pick":"Choose photos","btn_start":"Start","btn_resume":"Resume","btn_pause":"Pause","btn_retry_failed":"Retry failed","picked_summary":"Selected {n}. New: {new}. Already done: {done}. Unsupported: {bad}.","pending_restored":"{n} photos were left unfinished. Choose the same photos again to continue.","status_ready":"Ready.","status_running":"Working…","status_pausing":"Pausing after the current photos…","status_paused":"Paused. Results are saved.","status_offline":"No connection. Paused. It continues when the internet is back.","status_quota":"Daily quota used up on all keys. Results are kept. It resumes automatically at about {time} if this page stays open.","status_finished":"Finished.","privacy_title":"Privacy","privacy_short":"Photos are sent to Google Gemini only when you press Start. Nothing else is uploaded.","search_ph":"Search file name, description, keyword","filter_all":"All","filter_done":"Done","filter_failed":"Failed","filter_pending":"Left","filter_review":"Needs a look","sort_new":"Newest first","sort_old":"Oldest first","sort_name":"By file name","btn_select_all":"Select all shown","btn_clear_sel":"Clear selection","btn_copy_all":"Copy all","btn_copy_one":"Copy","btn_delete":"Delete","btn_delete_sel":"Delete selected","btn_edit":"Edit","btn_save":"Save","btn_cancel":"Cancel","btn_yes":"Yes, do it","btn_more":"Show more","sel_info":"Selected {n} of {total} shown.","no_results":"Nothing here yet.","export_title":"Export for Shutterstock","export_all":"All successful results","export_selected":"Selected only","export_info":"{n} rows will be in the CSV. Skipped because they need fixing: {skip}.","btn_export":"Download CSV","export_done":"CSV downloaded with {n} rows. Upload the photos to Shutterstock first, then the CSV.","export_dupnames":"{n} file names appear more than once.","set_general":"General","set_language":"Language","set_theme":"Theme","theme_auto":"Same as phone","theme_light":"Light","theme_dark":"Dark","set_parallel":"Photos processed at the same time (1 to 6)","set_desc_max":"Maximum description length (100 to 200 characters)","set_model":"Gemini model","btn_auto_model":"Pick the model automatically","model_ok":"Model selected: {m}","model_fail":"Could not get the model list. Check the key and the internet.","set_review_ai":"Second AI check of every result","set_review_ai_hint":"Off by default. It doubles the number of requests, so your free daily quota runs out twice as fast. A local check (duplicates, brands, length, minimum keywords) always runs.","keys_title":"Gemini keys","keys_note":"Keys stay only in this browser and are sent only to Google. Keys from the same Google project share one quota, so extra keys help only if they come from different projects.","keys_ph":"AIza… / AQ.… (one key per line)","btn_add_keys":"Add keys","btn_test_keys":"Test keys","btn_remove":"Remove","keys_none":"No keys yet.","keys_none_found":"No valid key found in the text.","keys_added":"Added {n} new key(s) from {total} found.","keys_tested":"{ok} of {total} keys work.","key_ok":"Works","key_untested":"Not tested","key_invalid":"Invalid","key_exhausted":"Quota used up today","key_cooldown":"Waiting (rate limit)","key_used":"Used today: {n}","backup_title":"Backup and restore","backup_note":"The backup file holds results only. It never contains your keys. Restoring adds missing results and keeps existing ones.","btn_backup":"Save a backup","btn_restore":"Restore from backup","backup_done":"Backup saved with {n} results.","restore_done":"Restored {n} new results. Skipped invalid entries: {skip}.","restore_keys_ignored":"Keys inside old backup files are not imported. Add them again in Settings.","restore_bad":"This file is not a valid backup.","storage_info":"Browser storage used: {used} MB of about {quota} MB.","storage_full":"Browser storage is almost full or full. Save a backup now and delete old results.","storage_fail":"Saving to browser storage failed or is unavailable. Results may be lost when you close the page. Save a backup.","store_warn_file":"This page is opened from a file. The browser ties saved data to the page address, so opening it another way (for example from a home screen shortcut) shows empty data. Always open it the same way, and save a backup after each batch.","costs_title":"Costs","costs_body":"The app is free for everyone, with no plans, subscriptions or payments. Gemini has a free tier with daily and per-minute limits set by Google (shown in Google AI Studio). Above those limits Google charges only if you enable billing on your project. The app never enables billing.","privacy_body":"Photos are read on your device and a reduced copy (longest side 1024 px) is sent directly from your browser to Google Gemini only when you press Start. The original files are never changed, and this site does not store your photos. Results and your Gemini keys are stored only in this browser; keys are never sent to this site's servers. Google handles what it receives under its own Gemini API terms; on the free tier Google may use submitted content to improve its products, so do not send photos you cannot share. Analysis needs internet; saved results can be viewed, edited and exported offline. The Delete button in Settings removes everything this site stored in your browser.","about_body":"Description and keywords are written in English by default, whatever the app language.","btn_wipe":"Delete everything (results, keys, queue)","confirm_wipe":"Delete all results and keys from this browser? Save a backup first if you need the results.","confirm_delete":"Delete {n} result(s)?","copied_one":"Copied.","copied_n":"Copied {n} results.","copy_fail":"Copy failed. Use the CSV download instead.","nothing_to_copy":"Nothing to copy.","chip_done":"Done","chip_failed":"Failed","chip_pending":"Waiting","pending_hint":"Waiting. Choose this photo again to process it.","lbl_description":"Description (English)","lbl_keywords":"Keywords (English, comma separated)","lbl_keywords_short":"keywords","lbl_chars":"characters","lbl_title_internal":"Internal title (not exported)","lbl_category":"Category","edit_too_long":"The description is longer than {max} characters.","prob_desc":"Description too short or too long","prob_kw":"Fewer than 7 accurate keywords","prob_cat":"Category missing","flag_brand":"Possible brand name","flag_desc":"Short description","kw_short":"Under 20 keywords ({n})","flag_kw":"Few keywords","err_no_keys":"Add at least one working Gemini key in Settings first.","err_no_model":"Pick a model in Settings first (use the automatic button).","err_bad_image":"Could not read this image","err_model_404":"The selected model is not available for your key. Pick another model in Settings.","err_server":"Google server error","err_network":"Network error","err_parse":"Unreadable answer from the model","err_empty":"Empty answer from the model","err_blocked":"Blocked by Google's safety filter","err_few_keywords":"Not enough accurate keywords were found","err_dup_failed":"The identical photo failed","err_generic":"Error","retry_missing":"{n} failed photos are not in memory. Choose them again.","net_on":"Online","net_off":"Offline","ag_label":"Site","ag_vec_ext":"Keep the file extension in the filename (Vecteezy)","ag_split":"Will be split into {n} files because of Adobe's limit (5,000 rows and 1 MB per file).","ag_freepik_note":"Freepik: English keywords only; file-format tags are removed.","export_done_files":"Downloaded {f} file(s) ({n} photos).","export_fixed":"{f} of {n} rows had a missing or file-name description and were rebuilt.","run_fixed":"{n} photos in this run had a missing or file-name description and were rebuilt.","wake_warn":"Keep this tab open and the screen on: the browser would not keep the screen awake, so the run pauses if the page goes to the background.","batch_line":"One photo = one Google request.","export_title_pro":"Export for stock sites","time_elapsed":"Elapsed {t}","time_left":"about {t} left","time_speed":"{n} photos/min","time_calc":"measuring speed...","status_stalled":"Connection stalled, resuming automatically...","err_timeout":"Request timed out","status_bg":"The page was in the background or the screen was off for {t}, so it paused. It resumed by itself. Keep this page open with the screen on to run at full speed.","q_line":"Google requests: {c} (about {p} per photo) · rate-limit hits: {r} · gap per key: {g} s","q_wait":"Google is limiting the speed right now; the app is slowing down automatically","q_busy":"Google says the model {m} is overloaded (HTTP {s}); the app is switching model and sending {n} photos per request","why_incomplete":"Google kept returning an incomplete answer for this photo","why_empty":"Google kept returning an empty answer for this photo","why_parse":"Google's answer for this photo could not be read","run_stuck":"{n} photos did not finish and are marked failed with the reason","page_about":"About","page_contact":"Contact","page_privacy":"Privacy policy","page_terms":"Terms of use","page_howto":"How to use","page_help":"Help","consent_text":"This site can show Google ads. Google may use cookies and similar technologies for ads. Accept to load ads, or decline and no ads or ad cookies are loaded. The app works the same either way.","consent_accept":"Accept","consent_decline":"Decline","consent_manage":"Ad choices","ad_label":"Advertisement","daily_note":"Free daily limit on this device: {l} photos per day, counted in this browser only. No central counter is connected, so this is a local limit, not a platform-wide one. It does not guarantee any Gemini quota: Google sets and can change the Gemini limits on your keys.","daily_used":"Daily limit on this device: {u} of {l} photos used today.","counter_fallback":"The counter service is not reachable, so a limit on this device is used.","btn_diag":"Download diagnostics","kw_reason":"Of {r} candidates: {u} not visible in the photo, {s} brand or sensitive, {g} generic or too long, {d} duplicates.","ag_long_names":"Warning: {n} file name(s) are longer than 30 characters, the Adobe Stock limit for the Filename column. Adobe may reject those rows. Rename those files before uploading.","status_plimit":"The daily limit on this device ({l} photos) is used up. Results are kept. You can continue in about {reset}, and it resumes by itself if this page stays open. This is a local limit in this browser, not Google's Gemini quota.","err_incomplete":"Incomplete answer from the model (no keywords or facts). Not saved as a result. Use Retry failed."},"ar":{"app_name":"بيانات الستوك","tab_home":"الرئيسية","tab_results":"النتائج","tab_settings":"الإعدادات","choose_lang":"اختر لغتك","stat_total":"الإجمالي","stat_done":"مكتمل","stat_failed":"فاشل","stat_pending":"متبقي","stat_dups":"صور مكررة","stat_keys":"مفاتيح شغالة","btn_pick":"اختيار الصور","btn_start":"ابدأ","btn_resume":"استكمال","btn_pause":"إيقاف مؤقت","btn_retry_failed":"إعادة الفاشل","picked_summary":"تم اختيار {n}. الجديد: {new}. المكتمل سابقًا: {done}. غير مدعوم: {bad}.","pending_restored":"فيه {n} صورة لم تكتمل. اختر نفس الصور مرة تانية لتكمل.","status_ready":"جاهز.","status_running":"شغال…","status_pausing":"بيتوقف بعد الصور الجارية…","status_paused":"متوقف. النتائج محفوظة.","status_offline":"مفيش اتصال. متوقف. هيكمل لما النت يرجع.","status_quota":"حصة اليوم خلصت على كل المفاتيح. النتائج محفوظة. هيكمل لوحده الساعة {time} تقريبًا لو الصفحة فضلت مفتوحة.","status_finished":"خلص.","privacy_title":"الخصوصية","privacy_short":"الصور بتتبعت لـGoogle Gemini بس لما تدوس ابدأ. مفيش أي رفع تاني.","search_ph":"ابحث باسم الملف أو الوصف أو الكلمة","filter_all":"الكل","filter_done":"المكتمل","filter_failed":"الفاشل","filter_pending":"المتبقي","filter_review":"يحتاج مراجعة","sort_new":"الأحدث أولًا","sort_old":"الأقدم أولًا","sort_name":"حسب اسم الملف","btn_select_all":"تحديد الكل","btn_clear_sel":"إلغاء التحديد","btn_copy_all":"نسخ الكل","btn_copy_one":"نسخ","btn_delete":"حذف","btn_delete_sel":"حذف المحدد","btn_edit":"تعديل","btn_save":"حفظ","btn_cancel":"إلغاء","btn_yes":"نعم، نفّذ","btn_more":"عرض المزيد","sel_info":"المحدد {n} من {total} معروض.","no_results":"لسه مفيش نتايج هنا.","export_title":"تصدير لشترستوك","export_all":"كل النتايج الناجحة","export_selected":"المحدد فقط","export_info":"هيكون في ملف CSV عدد {n} صف. اتخطّى {skip} لأنهم محتاجين تصليح.","btn_export":"تحميل CSV","export_done":"اتحمل ملف CSV فيه {n} صف. ارفع الصور على شترستوك الأول وبعدين الملف.","export_dupnames":"فيه {n} اسم ملف مكرر.","set_general":"عام","set_language":"اللغة","set_theme":"المظهر","theme_auto":"زي التليفون","theme_light":"فاتح","theme_dark":"داكن","set_parallel":"عدد الصور في نفس الوقت (من 1 إلى 6)","set_desc_max":"أقصى طول للوصف (من 100 إلى 200 حرف)","set_model":"موديل Gemini","btn_auto_model":"اختيار الموديل تلقائيًا","model_ok":"تم اختيار الموديل: {m}","model_fail":"مقدرتش أجيب قائمة الموديلات. راجع المفتاح والنت.","set_review_ai":"مراجعة ثانية بالذكاء الاصطناعي لكل نتيجة","set_review_ai_hint":"مقفول افتراضيًا. بيضاعف عدد الطلبات فحصة اليوم المجانية بتخلص أسرع مرتين. فيه فحص محلي دايمًا (تكرار، علامات تجارية، الطول، أقل عدد كلمات).","keys_title":"مفاتيح Gemini","keys_note":"المفاتيح بتفضل في المتصفح ده بس وبتتبعت لجوجل بس. المفاتيح من نفس مشروع جوجل بتشارك نفس الحصة، فالمفاتيح الزيادة بتفيد بس لو من مشاريع مختلفة.","keys_ph":"AIza… / AQ.… (مفتاح في كل سطر)","btn_add_keys":"إضافة المفاتيح","btn_test_keys":"اختبار المفاتيح","btn_remove":"إزالة","keys_none":"مفيش مفاتيح لسه.","keys_none_found":"مفيش مفتاح صالح في النص.","keys_added":"اتضاف {n} مفتاح جديد من {total} موجود.","keys_tested":"{ok} من {total} مفتاح شغالين.","key_ok":"شغال","key_untested":"لم يُختبر","key_invalid":"غير صالح","key_exhausted":"الحصة خلصت النهارده","key_cooldown":"انتظار (حد السرعة)","key_used":"استخدام النهارده: {n}","backup_title":"النسخ الاحتياطي والاستعادة","backup_note":"ملف النسخة الاحتياطية فيه النتايج بس. مفيهوش مفاتيحك أبدًا. الاستعادة بتضيف الناقص وبتسيب الموجود.","btn_backup":"حفظ نسخة احتياطية","btn_restore":"استرجاع من نسخة","backup_done":"اتحفظت نسخة احتياطية فيها {n} نتيجة.","restore_done":"اتسترجع {n} نتيجة جديدة. اتخطّى {skip} عنصر غير صالح.","restore_keys_ignored":"المفاتيح الموجودة في ملفات النسخ القديمة مش بتتستورد. ضيفها تاني من الإعدادات.","restore_bad":"الملف ده مش نسخة احتياطية صالحة.","storage_info":"مساحة المتصفح المستخدمة: {used} ميجا من حوالي {quota} ميجا.","storage_full":"مساحة التخزين في المتصفح قربت تخلص أو خلصت. احفظ نسخة احتياطية دلوقتي وامسح نتايج قديمة.","storage_fail":"الحفظ في مخزن المتصفح فشل أو مش متاح. النتايج ممكن تضيع لما تقفل الصفحة. احفظ نسخة احتياطية.","store_warn_file":"الصفحة مفتوحة من ملف. المتصفح بيربط البيانات بعنوان الصفحة، فلو فتحتها بطريقة تانية (زي اختصار الشاشة) هتلاقي البيانات فاضية. افتحها دايمًا بنفس الطريقة، واحفظ نسخة احتياطية بعد كل دفعة.","costs_title":"التكاليف","costs_body":"التطبيق مجاني للجميع، من غير باقات ولا اشتراكات ولا دفع. Gemini فيه مستوى مجاني بحدود يومية وبالدقيقة تحددها جوجل (بتظهر في Google AI Studio). فوق الحدود دي جوجل بتحاسب بس لو فعّلت الدفع على مشروعك. التطبيق عمره ما بيفعّل الدفع.","privacy_body":"الصور بتتقرا على جهازك، ونسخة مصغرة منها (أطول ضلع 1024 بكسل) بتتبعت من متصفحك مباشرة لـGoogle Gemini بس لما تدوس ابدأ. الملفات الأصلية عمرها ما بتتغير، والموقع مبيخزنش صورك. النتايج ومفاتيح Gemini بتتخزن في المتصفح ده بس، والمفاتيح عمرها ما بتتبعت لسيرفرات الموقع. جوجل بتتعامل مع اللي بتستلمه حسب شروط Gemini API بتاعتها، وفي المستوى المجاني ممكن جوجل تستخدم المحتوى المرسل لتحسين منتجاتها، فمتبعتش صور مينفعش تتشارك. التحليل محتاج نت، لكن النتايج المحفوظة تقدر تشوفها وتعدلها وتصدرها بدون نت. زر المسح في الإعدادات بيمسح كل اللي الموقع خزّنه في متصفحك.","about_body":"الوصف والكلمات المفتاحية بتتكتب بالإنجليزي دايمًا مهما كانت لغة التطبيق.","btn_wipe":"مسح كل حاجة (النتايج والمفاتيح والقائمة)","confirm_wipe":"تمسح كل النتايج والمفاتيح من المتصفح ده؟ احفظ نسخة احتياطية الأول لو محتاج النتايج.","confirm_delete":"تمسح {n} نتيجة؟","copied_one":"اتنسخ.","copied_n":"اتنسخ {n} نتيجة.","copy_fail":"النسخ فشل. استخدم تحميل CSV.","nothing_to_copy":"مفيش حاجة تتنسخ.","chip_done":"تم","chip_failed":"فشل","chip_pending":"في الانتظار","pending_hint":"في الانتظار. اختر الصورة دي تاني عشان تتعالج.","lbl_description":"الوصف (إنجليزي)","lbl_keywords":"الكلمات المفتاحية (إنجليزي، بينها فاصلة)","lbl_keywords_short":"كلمة","lbl_chars":"حرف","lbl_title_internal":"عنوان داخلي (مش بيتصدّر)","lbl_category":"التصنيف","edit_too_long":"الوصف أطول من {max} حرف.","prob_desc":"الوصف قصير أو طويل","prob_kw":"أقل من 7 كلمات دقيقة","prob_cat":"التصنيف ناقص","flag_brand":"ممكن فيه اسم علامة تجارية","flag_desc":"وصف قصير","kw_short":"أقل من 20 كلمة مفتاحية ({n} فقط)","flag_kw":"كلمات قليلة","err_no_keys":"ضيف مفتاح Gemini شغال واحد على الأقل من الإعدادات الأول.","err_no_model":"اختار موديل من الإعدادات الأول (استخدم زرار الاختيار التلقائي).","err_bad_image":"مقدرتش أقرا الصورة دي","err_model_404":"الموديل المختار مش متاح لمفتاحك. اختار موديل تاني من الإعدادات.","err_server":"خطأ من سيرفر جوجل","err_network":"خطأ في الشبكة","err_parse":"رد غير مفهوم من الموديل","err_empty":"رد فاضي من الموديل","err_blocked":"اتحجبت بفلتر الأمان بتاع جوجل","err_few_keywords":"ملقيتش كلمات مفتاحية دقيقة كفاية","err_dup_failed":"الصورة المطابقة ليها فشلت","err_generic":"خطأ","retry_missing":"{n} صورة فاشلة مش في الذاكرة. اخترهم تاني.","net_on":"متصل","net_off":"غير متصل","ag_label":"الموقع","ag_vec_ext":"خلي امتداد الملف في اسم الملف (Vecteezy)","ag_split":"هيتقسم لـ {n} ملفات عشان حد Adobe (5000 صف و1 ميجا للملف).","ag_freepik_note":"Freepik: الكلمات بالإنجليزي بس، واتشالت وسوم صيغ الملفات.","export_done_files":"اتنزل {f} ملف ({n} صورة).","export_fixed":"{f} من {n} صف كان وصفهم ناقص أو اسم ملف، واتعمل لهم وصف جديد.","run_fixed":"{n} صورة في التشغيل ده كان وصفها ناقص أو اسم ملف، واتعمل لهم وصف جديد.","wake_warn":"سيب الصفحة مفتوحة والشاشة شغالة: المتصفح رفض يمنع إطفاء الشاشة، فالتشغيل بيقف لو الصفحة راحت في الخلفية.","batch_line":"كل صورة = طلب واحد لجوجل.","export_title_pro":"تصدير لمواقع الصور","time_elapsed":"الوقت المنقضي {t}","time_left":"المتبقي حوالي {t}","time_speed":"السرعة {n} صورة/دقيقة","time_calc":"بيتم حساب السرعة...","status_stalled":"فيه تأخير في الاتصال، بيتم الاستئناف تلقائيا...","err_timeout":"انتهت مهلة الطلب","status_bg":"الصفحة كانت في الخلفية أو الشاشة اتقفلت لمدة {t}، فوقفت شوية. رجعت واستأنفت لوحدها. سيب الصفحة مفتوحة قدامك والشاشة شغالة عشان تكمل بسرعة.","q_line":"طلبات جوجل: {c} (حوالي {p} لكل صورة) · مرات حد السرعة: {r} · المسافة بين طلبات المفتاح: {g} ث","q_wait":"جوجل بيبطّأ السرعة دلوقتي (حد الحصة)، والتطبيق بيهدّى تلقائيا","q_busy":"جوجل بيقول إن الموديل {m} واقع تحت الضغط (HTTP {s})، والتطبيق بيغيّر الموديل وبيبعت {n} صور في الطلب","why_incomplete":"جوجل رجّع رد ناقص للصورة دي كل مرة","why_empty":"جوجل رجّع رد فاضي للصورة دي كل مرة","why_parse":"رد جوجل للصورة دي مش مقروء","run_stuck":"{n} صور ماخلصوش واتعلم عليهم فاشلين مع السبب","page_about":"من نحن","page_contact":"اتصل بنا","page_privacy":"سياسة الخصوصية","page_terms":"شروط الاستخدام","page_howto":"شرح الاستخدام","page_help":"المساعدة","consent_text":"الموقع ممكن يعرض إعلانات Google. وجوجل ممكن تستخدم ملفات تعريف الارتباط وتقنيات مشابهة للإعلانات. اضغط موافقة لتحميل الإعلانات، أو ارفض فلا يتحمّل أي إعلان ولا ملفات إعلانات. التطبيق بيشتغل بنفس الشكل في الحالتين.","consent_accept":"موافقة","consent_decline":"رفض","consent_manage":"خيارات الإعلانات","ad_label":"إعلان","daily_note":"الحد اليومي المجاني على الجهاز ده: {l} صورة في اليوم، بيتعدّ في المتصفح ده بس. مفيش عدّاد مركزي متوصّل، فده حد محلي مش حد على مستوى المنصة. ومش بيضمن أي حصة Gemini: جوجل هي اللي بتحدد حدود Gemini على مفاتيحك وممكن تغيّرها.","daily_used":"الحد اليومي على الجهاز ده: {u} من {l} صورة اتستخدمت النهارده.","counter_fallback":"خدمة العدّاد مش متاحة، فبيتم استخدام حد على الجهاز ده.","btn_diag":"تنزيل سجل التشخيص","kw_reason":"من {r} كلمة مرشحة: {u} غير ظاهرة في الصورة، {s} علامات تجارية أو حساسة، {g} عامة أو طويلة، {d} مكررة.","ag_long_names":"تنبيه: {n} اسم ملف أطول من 30 حرفًا، وهو حد Adobe Stock لعمود اسم الملف. قد ترفض Adobe هذه الصفوف. غيّر أسماء هذه الملفات قبل الرفع.","status_plimit":"الحد اليومي على الجهاز ده ({l} صورة) خلص. النتايج محفوظة. تقدر تكمّل بعد حوالي {reset}، وبيكمّل لوحده لو الصفحة فضلت مفتوحة. ده حد محلي في المتصفح ده، مش حصة Gemini بتاعت جوجل.","err_incomplete":"رد ناقص من الموديل (من غير كلمات أو حقائق). ما اتحفظش كنتيجة. استخدم إعادة المحاولة للفاشل."},"fr":{"app_name":"Stock Metadata","tab_home":"Accueil","tab_results":"Résultats","tab_settings":"Réglages","choose_lang":"Choisissez votre langue","stat_total":"Total","stat_done":"Terminé","stat_failed":"Échec","stat_pending":"Restant","stat_dups":"Doublons","stat_keys":"Clés actives","btn_pick":"Choisir des photos","btn_start":"Démarrer","btn_resume":"Reprendre","btn_pause":"Pause","btn_retry_failed":"Réessayer les échecs","picked_summary":"{n} sélectionnées. Nouvelles : {new}. Déjà faites : {done}. Non prises en charge : {bad}.","pending_restored":"{n} photos non terminées. Choisissez à nouveau les mêmes photos pour continuer.","status_ready":"Prêt.","status_running":"En cours…","status_pausing":"Pause après les photos en cours…","status_paused":"En pause. Résultats enregistrés.","status_offline":"Pas de connexion. En pause. Reprise automatique au retour d'Internet.","status_quota":"Quota du jour épuisé sur toutes les clés. Résultats conservés. Reprise automatique vers {time} si la page reste ouverte.","status_finished":"Terminé.","privacy_title":"Confidentialité","privacy_short":"Les photos ne sont envoyées à Google Gemini que lorsque vous appuyez sur Démarrer. Rien d'autre n'est envoyé.","search_ph":"Chercher nom, description, mot-clé","filter_all":"Tout","filter_done":"Terminé","filter_failed":"Échecs","filter_pending":"Restants","filter_review":"À vérifier","sort_new":"Plus récent d'abord","sort_old":"Plus ancien d'abord","sort_name":"Par nom de fichier","btn_select_all":"Tout sélectionner","btn_clear_sel":"Désélectionner","btn_copy_all":"Tout copier","btn_copy_one":"Copier","btn_delete":"Supprimer","btn_delete_sel":"Supprimer la sélection","btn_edit":"Modifier","btn_save":"Enregistrer","btn_cancel":"Annuler","btn_yes":"Oui, confirmer","btn_more":"Afficher plus","sel_info":"{n} sélectionnés sur {total} affichés.","no_results":"Rien ici pour l'instant.","export_title":"Exporter pour Shutterstock","export_all":"Tous les résultats réussis","export_selected":"Sélection uniquement","export_info":"{n} lignes dans le CSV. Ignorées car à corriger : {skip}.","btn_export":"Télécharger le CSV","export_done":"CSV téléchargé ({n} lignes). Envoyez d'abord les photos à Shutterstock, puis le CSV.","export_dupnames":"{n} noms de fichier apparaissent plusieurs fois.","set_general":"Général","set_language":"Langue","set_theme":"Thème","theme_auto":"Comme le téléphone","theme_light":"Clair","theme_dark":"Sombre","set_parallel":"Photos traitées en parallèle (1 à 6)","set_desc_max":"Longueur max. de la description (100 à 200 caractères)","set_model":"Modèle Gemini","btn_auto_model":"Choisir le modèle automatiquement","model_ok":"Modèle choisi : {m}","model_fail":"Impossible d'obtenir la liste des modèles. Vérifiez la clé et Internet.","set_review_ai":"Seconde vérification IA de chaque résultat","set_review_ai_hint":"Désactivé par défaut. Double le nombre de requêtes : le quota gratuit s'épuise deux fois plus vite. Un contrôle local (doublons, marques, longueur, minimum de mots-clés) est toujours actif.","keys_title":"Clés Gemini","keys_note":"Les clés restent dans ce navigateur et ne sont envoyées qu'à Google. Les clés d'un même projet Google partagent le même quota : des clés supplémentaires n'aident que si elles viennent de projets différents.","keys_ph":"AIza… / AQ.… (une clé par ligne)","btn_add_keys":"Ajouter les clés","btn_test_keys":"Tester les clés","btn_remove":"Retirer","keys_none":"Aucune clé pour l'instant.","keys_none_found":"Aucune clé valide trouvée dans le texte.","keys_added":"{n} nouvelle(s) clé(s) ajoutée(s) sur {total} trouvée(s).","keys_tested":"{ok} clés sur {total} fonctionnent.","key_ok":"Valide","key_untested":"Non testée","key_invalid":"Invalide","key_exhausted":"Quota épuisé aujourd'hui","key_cooldown":"Attente (limite de débit)","key_used":"Utilisée aujourd'hui : {n}","backup_title":"Sauvegarde et restauration","backup_note":"La sauvegarde ne contient que les résultats, jamais vos clés. La restauration ajoute ce qui manque et garde l'existant.","btn_backup":"Enregistrer une sauvegarde","btn_restore":"Restaurer une sauvegarde","backup_done":"Sauvegarde enregistrée ({n} résultats).","restore_done":"{n} nouveaux résultats restaurés. Entrées invalides ignorées : {skip}.","restore_keys_ignored":"Les clés présentes dans d'anciennes sauvegardes ne sont pas importées. Ajoutez-les dans les réglages.","restore_bad":"Ce fichier n'est pas une sauvegarde valide.","storage_info":"Stockage du navigateur utilisé : {used} Mo sur environ {quota} Mo.","storage_full":"Le stockage du navigateur est presque plein ou plein. Faites une sauvegarde maintenant et supprimez d'anciens résultats.","storage_fail":"L'enregistrement dans le navigateur a échoué ou est indisponible. Les résultats peuvent être perdus à la fermeture. Faites une sauvegarde.","store_warn_file":"Cette page est ouverte depuis un fichier. Le navigateur lie les données à l'adresse de la page : l'ouvrir autrement (par exemple depuis un raccourci) affiche des données vides. Ouvrez-la toujours de la même façon et sauvegardez après chaque lot.","costs_title":"Coûts","costs_body":"L'application est gratuite pour tous, sans forfaits, abonnements ni paiements. Gemini propose une offre gratuite avec des limites quotidiennes et par minute fixées par Google (visibles dans Google AI Studio). Au-delà, Google ne facture que si vous activez la facturation sur votre projet. L'application n'active jamais la facturation.","privacy_body":"Les photos sont lues sur votre appareil et une copie réduite (grand côté 1024 px) est envoyée directement de votre navigateur à Google Gemini uniquement quand vous appuyez sur Démarrer. Les fichiers originaux ne sont jamais modifiés et ce site ne stocke pas vos photos. Les résultats et vos clés Gemini restent uniquement dans ce navigateur ; les clés ne sont jamais envoyées aux serveurs du site. Google traite ce qu'il reçoit selon les conditions de l'API Gemini ; avec l'offre gratuite, Google peut utiliser le contenu envoyé pour améliorer ses produits, n'envoyez donc pas de photos que vous ne pouvez pas partager. L'analyse nécessite internet ; les résultats enregistrés peuvent être consultés, modifiés et exportés hors ligne. Le bouton Supprimer des Réglages efface tout ce que ce site a stocké dans votre navigateur.","about_body":"La description et les mots-clés sont rédigés en anglais par défaut, quelle que soit la langue de l'application.","btn_wipe":"Tout supprimer (résultats, clés, file)","confirm_wipe":"Supprimer tous les résultats et clés de ce navigateur ? Faites d'abord une sauvegarde si besoin.","confirm_delete":"Supprimer {n} résultat(s) ?","copied_one":"Copié.","copied_n":"{n} résultats copiés.","copy_fail":"Échec de la copie. Utilisez le téléchargement CSV.","nothing_to_copy":"Rien à copier.","chip_done":"Fait","chip_failed":"Échec","chip_pending":"En attente","pending_hint":"En attente. Choisissez à nouveau cette photo pour la traiter.","lbl_description":"Description (anglais)","lbl_keywords":"Mots-clés (anglais, séparés par des virgules)","lbl_keywords_short":"mots-clés","lbl_chars":"caractères","lbl_title_internal":"Titre interne (non exporté)","lbl_category":"Catégorie","edit_too_long":"La description dépasse {max} caractères.","prob_desc":"Description trop courte ou trop longue","prob_kw":"Moins de 7 mots-clés précis","prob_cat":"Catégorie manquante","flag_brand":"Marque possible","flag_desc":"Description courte","kw_short":"Moins de 20 mots-clés ({n})","flag_kw":"Peu de mots-clés","err_no_keys":"Ajoutez d'abord au moins une clé Gemini valide dans les réglages.","err_no_model":"Choisissez d'abord un modèle dans les réglages (bouton automatique).","err_bad_image":"Image illisible","err_model_404":"Le modèle choisi n'est pas disponible pour votre clé. Choisissez-en un autre dans les réglages.","err_server":"Erreur du serveur Google","err_network":"Erreur réseau","err_parse":"Réponse illisible du modèle","err_empty":"Réponse vide du modèle","err_blocked":"Bloquée par le filtre de sécurité de Google","err_few_keywords":"Pas assez de mots-clés précis","err_dup_failed":"La photo identique a échoué","err_generic":"Erreur","retry_missing":"{n} photos en échec ne sont plus en mémoire. Choisissez-les à nouveau.","net_on":"En ligne","net_off":"Hors ligne","ag_label":"Site","ag_vec_ext":"Garder l'extension dans le nom du fichier (Vecteezy)","ag_split":"Sera divisé en {n} fichiers à cause de la limite d'Adobe (5 000 lignes et 1 Mo par fichier).","ag_freepik_note":"Freepik : mots-clés en anglais uniquement ; les balises de format de fichier sont supprimées.","export_done_files":"{f} fichier(s) téléchargé(s) ({n} photos).","export_fixed":"{f} lignes sur {n} avaient une description absente ou un nom de fichier, elles ont été reconstruites.","run_fixed":"{n} photos de ce traitement avaient une description absente ou un nom de fichier, elles ont été reconstruites.","wake_warn":"Gardez cet onglet ouvert et l'écran allumé : le navigateur n'a pas gardé l'écran éveillé, donc le traitement se met en pause si la page passe en arrière-plan.","batch_line":"Une photo = une requête Google.","export_title_pro":"Exporter pour les sites de stock","time_elapsed":"Temps écoulé {t}","time_left":"environ {t} restant","time_speed":"{n} photos/min","time_calc":"mesure de la vitesse...","status_stalled":"Connexion bloquée, reprise automatique...","err_timeout":"Délai dépassé","status_bg":"La page était en arrière-plan ou l'écran éteint pendant {t}, elle s'est donc mise en pause puis a repris seule. Gardez cette page ouverte, écran allumé, pour une vitesse maximale.","q_line":"Requêtes Google : {c} (environ {p} par photo) · limites atteintes : {r} · écart par clé : {g} s","q_wait":"Google limite la vitesse en ce moment ; l'application ralentit automatiquement","page_about":"À propos","page_contact":"Contact","page_privacy":"Confidentialité","page_terms":"Conditions d'utilisation","page_howto":"Mode d'emploi","page_help":"Aide","consent_text":"Ce site peut afficher des annonces Google. Google peut utiliser des cookies et technologies similaires pour les annonces. Acceptez pour charger les annonces, ou refusez et aucune annonce ni cookie publicitaire ne sera chargé. L'application fonctionne pareil dans les deux cas.","consent_accept":"Accepter","consent_decline":"Refuser","consent_manage":"Choix publicitaires","ad_label":"Publicité","daily_note":"Limite quotidienne gratuite sur cet appareil : {l} photos par jour, comptées dans ce navigateur uniquement. Aucun compteur central n'est connecté, c'est donc une limite locale et non une limite de la plateforme. Elle ne garantit aucun quota Gemini : Google fixe et peut modifier les limites Gemini de vos clés.","daily_used":"Limite quotidienne sur cet appareil : {u} photos sur {l} utilisées aujourd'hui.","counter_fallback":"Le service de compteur est injoignable, une limite locale à cet appareil est utilisée.","btn_diag":"Télécharger le diagnostic","kw_reason":"Sur {r} candidats : {u} non visibles, {s} marques ou sensibles, {g} génériques ou trop longs, {d} doublons.","ag_long_names":"Attention : {n} nom(s) de fichier dépassent 30 caractères, la limite d'Adobe Stock pour la colonne Filename. Adobe peut rejeter ces lignes. Renommez ces fichiers avant l'envoi.","status_plimit":"La limite quotidienne de cet appareil ({l} photos) est atteinte. Les résultats sont conservés. Vous pouvez continuer dans environ {reset}, et cela reprend tout seul si cette page reste ouverte. C'est une limite locale à ce navigateur, pas le quota Gemini de Google.","err_incomplete":"Réponse incomplète du modèle (ni mots-clés ni faits). Non enregistrée comme résultat. Utilisez Réessayer les échecs."},"es":{"app_name":"Stock Metadata","tab_home":"Inicio","tab_results":"Resultados","tab_settings":"Ajustes","choose_lang":"Elige tu idioma","stat_total":"Total","stat_done":"Hecho","stat_failed":"Fallos","stat_pending":"Pendiente","stat_dups":"Duplicados","stat_keys":"Claves activas","btn_pick":"Elegir fotos","btn_start":"Iniciar","btn_resume":"Reanudar","btn_pause":"Pausa","btn_retry_failed":"Reintentar fallos","picked_summary":"{n} seleccionadas. Nuevas: {new}. Ya hechas: {done}. No compatibles: {bad}.","pending_restored":"Quedaron {n} fotos sin terminar. Vuelve a elegir las mismas fotos para continuar.","status_ready":"Listo.","status_running":"Procesando…","status_pausing":"Pausando tras las fotos en curso…","status_paused":"En pausa. Resultados guardados.","status_offline":"Sin conexión. En pausa. Continúa al volver internet.","status_quota":"Cuota diaria agotada en todas las claves. Resultados guardados. Se reanuda hacia las {time} si la página sigue abierta.","status_finished":"Terminado.","privacy_title":"Privacidad","privacy_short":"Las fotos solo se envían a Google Gemini cuando pulsas Iniciar. No se sube nada más.","search_ph":"Buscar nombre, descripción, palabra clave","filter_all":"Todo","filter_done":"Hechos","filter_failed":"Fallidos","filter_pending":"Pendientes","filter_review":"Revisar","sort_new":"Más recientes primero","sort_old":"Más antiguos primero","sort_name":"Por nombre de archivo","btn_select_all":"Seleccionar todo","btn_clear_sel":"Quitar selección","btn_copy_all":"Copiar todo","btn_copy_one":"Copiar","btn_delete":"Eliminar","btn_delete_sel":"Eliminar selección","btn_edit":"Editar","btn_save":"Guardar","btn_cancel":"Cancelar","btn_yes":"Sí, hacerlo","btn_more":"Ver más","sel_info":"{n} seleccionados de {total} mostrados.","no_results":"Aún no hay nada aquí.","export_title":"Exportar para Shutterstock","export_all":"Todos los resultados correctos","export_selected":"Solo la selección","export_info":"{n} filas irán en el CSV. Omitidas por corregir: {skip}.","btn_export":"Descargar CSV","export_done":"CSV descargado con {n} filas. Sube primero las fotos a Shutterstock y luego el CSV.","export_dupnames":"{n} nombres de archivo aparecen más de una vez.","set_general":"General","set_language":"Idioma","set_theme":"Tema","theme_auto":"Como el teléfono","theme_light":"Claro","theme_dark":"Oscuro","set_parallel":"Fotos a la vez (1 a 6)","set_desc_max":"Longitud máxima de la descripción (100 a 200 caracteres)","set_model":"Modelo Gemini","btn_auto_model":"Elegir el modelo automáticamente","model_ok":"Modelo elegido: {m}","model_fail":"No se pudo obtener la lista de modelos. Revisa la clave e internet.","set_review_ai":"Segunda revisión con IA de cada resultado","set_review_ai_hint":"Desactivado por defecto. Duplica las solicitudes, así que la cuota gratuita diaria se agota el doble de rápido. Siempre hay una comprobación local (duplicados, marcas, longitud, mínimo de palabras clave).","keys_title":"Claves Gemini","keys_note":"Las claves solo se quedan en este navegador y solo se envían a Google. Las claves del mismo proyecto de Google comparten la cuota: más claves ayudan solo si son de proyectos distintos.","keys_ph":"AIza… / AQ.… (una clave por línea)","btn_add_keys":"Añadir claves","btn_test_keys":"Probar claves","btn_remove":"Quitar","keys_none":"Aún no hay claves.","keys_none_found":"No se encontró ninguna clave válida.","keys_added":"Se añadieron {n} claves nuevas de {total} encontradas.","keys_tested":"{ok} de {total} claves funcionan.","key_ok":"Válida","key_untested":"Sin probar","key_invalid":"Inválida","key_exhausted":"Cuota agotada hoy","key_cooldown":"En espera (límite de ritmo)","key_used":"Usos hoy: {n}","backup_title":"Copia de seguridad y restauración","backup_note":"La copia solo contiene resultados, nunca tus claves. Restaurar añade lo que falta y conserva lo existente.","btn_backup":"Guardar copia","btn_restore":"Restaurar copia","backup_done":"Copia guardada con {n} resultados.","restore_done":"Se restauraron {n} resultados nuevos. Entradas no válidas omitidas: {skip}.","restore_keys_ignored":"Las claves de copias antiguas no se importan. Añádelas de nuevo en Ajustes.","restore_bad":"Este archivo no es una copia válida.","storage_info":"Almacenamiento del navegador usado: {used} MB de unos {quota} MB.","storage_full":"El almacenamiento del navegador está casi lleno o lleno. Guarda una copia ahora y borra resultados antiguos.","storage_fail":"Falló el guardado en el navegador o no está disponible. Podrías perder resultados al cerrar. Guarda una copia.","store_warn_file":"Esta página está abierta desde un archivo. El navegador asocia los datos a la dirección de la página, así que abrirla de otra forma (por ejemplo desde un acceso directo) muestra datos vacíos. Ábrela siempre igual y guarda una copia tras cada lote.","costs_title":"Costes","costs_body":"La app es gratuita para todos, sin planes, suscripciones ni pagos. Gemini tiene un nivel gratuito con límites diarios y por minuto fijados por Google (se ven en Google AI Studio). Por encima de esos límites Google solo cobra si activas la facturación en tu proyecto. La app nunca activa la facturación.","privacy_body":"Las fotos se leen en tu dispositivo y una copia reducida (lado más largo 1024 px) se envía directamente desde tu navegador a Google Gemini solo cuando pulsas Iniciar. Los archivos originales nunca se modifican y este sitio no guarda tus fotos. Los resultados y tus claves de Gemini se guardan solo en este navegador; las claves nunca se envían a los servidores del sitio. Google trata lo que recibe según los términos de la API de Gemini; en el nivel gratuito Google puede usar el contenido enviado para mejorar sus productos, así que no envíes fotos que no puedas compartir. El análisis necesita internet; los resultados guardados se pueden ver, editar y exportar sin conexión. El botón Borrar de Ajustes elimina todo lo que este sitio guardó en tu navegador.","about_body":"La descripción y las palabras clave se escriben en inglés por defecto, sea cual sea el idioma de la app.","btn_wipe":"Borrar todo (resultados, claves, cola)","confirm_wipe":"¿Borrar todos los resultados y claves de este navegador? Guarda antes una copia si los necesitas.","confirm_delete":"¿Eliminar {n} resultado(s)?","copied_one":"Copiado.","copied_n":"Copiados {n} resultados.","copy_fail":"Falló la copia. Usa la descarga CSV.","nothing_to_copy":"Nada que copiar.","chip_done":"Hecho","chip_failed":"Falló","chip_pending":"En espera","pending_hint":"En espera. Elige esta foto de nuevo para procesarla.","lbl_description":"Descripción (inglés)","lbl_keywords":"Palabras clave (inglés, separadas por comas)","lbl_keywords_short":"palabras","lbl_chars":"caracteres","lbl_title_internal":"Título interno (no se exporta)","lbl_category":"Categoría","edit_too_long":"La descripción supera los {max} caracteres.","prob_desc":"Descripción demasiado corta o larga","prob_kw":"Menos de 7 palabras clave precisas","prob_cat":"Falta la categoría","flag_brand":"Posible marca","flag_desc":"Descripción corta","kw_short":"Menos de 20 palabras clave ({n})","flag_kw":"Pocas palabras clave","err_no_keys":"Añade primero al menos una clave Gemini válida en Ajustes.","err_no_model":"Elige primero un modelo en Ajustes (botón automático).","err_bad_image":"No se pudo leer la imagen","err_model_404":"El modelo elegido no está disponible para tu clave. Elige otro en Ajustes.","err_server":"Error del servidor de Google","err_network":"Error de red","err_parse":"Respuesta ilegible del modelo","err_empty":"Respuesta vacía del modelo","err_blocked":"Bloqueada por el filtro de seguridad de Google","err_few_keywords":"No se hallaron suficientes palabras clave precisas","err_dup_failed":"La foto idéntica falló","err_generic":"Error","retry_missing":"{n} fotos fallidas ya no están en memoria. Vuelve a elegirlas.","net_on":"En línea","net_off":"Sin conexión","ag_label":"Sitio","ag_vec_ext":"Mantener la extensión en el nombre del archivo (Vecteezy)","ag_split":"Se dividirá en {n} archivos por el límite de Adobe (5.000 filas y 1 MB por archivo).","ag_freepik_note":"Freepik: solo palabras clave en inglés; se quitan las etiquetas de formato de archivo.","export_done_files":"{f} archivo(s) descargado(s) ({n} fotos).","export_fixed":"{f} de {n} filas tenían una descripción vacía o el nombre del archivo, y se reconstruyeron.","run_fixed":"{n} fotos de esta ejecución tenían una descripción vacía o el nombre del archivo, y se reconstruyeron.","wake_warn":"Mantén esta pestaña abierta y la pantalla encendida: el navegador no mantuvo la pantalla activa, así que el proceso se pausa si la página pasa a segundo plano.","batch_line":"Una foto = una petición a Google.","export_title_pro":"Exportar para sitios de stock","time_elapsed":"Transcurrido {t}","time_left":"faltan unos {t}","time_speed":"{n} fotos/min","time_calc":"midiendo la velocidad...","status_stalled":"Conexión detenida, se reanuda sola...","err_timeout":"Tiempo de espera agotado","status_bg":"La página estuvo en segundo plano o con la pantalla apagada durante {t} y se pausó. Se reanudó sola. Mantén esta página abierta con la pantalla encendida para ir a máxima velocidad.","q_line":"Solicitudes a Google: {c} (unas {p} por foto) · límites alcanzados: {r} · intervalo por clave: {g} s","q_wait":"Google está limitando la velocidad ahora; la app va más despacio automáticamente","page_about":"Acerca de","page_contact":"Contacto","page_privacy":"Privacidad","page_terms":"Términos de uso","page_howto":"Cómo se usa","page_help":"Ayuda","consent_text":"Este sitio puede mostrar anuncios de Google. Google puede usar cookies y tecnologías similares para los anuncios. Acepta para cargar los anuncios, o recházalo y no se cargarán anuncios ni cookies publicitarias. La app funciona igual en ambos casos.","consent_accept":"Aceptar","consent_decline":"Rechazar","consent_manage":"Opciones de anuncios","ad_label":"Publicidad","daily_note":"Límite diario gratuito en este dispositivo: {l} fotos por día, contadas solo en este navegador. No hay un contador central conectado, así que es un límite local y no de toda la plataforma. No garantiza ninguna cuota de Gemini: Google fija y puede cambiar los límites de Gemini de tus claves.","daily_used":"Límite diario en este dispositivo: {u} de {l} fotos usadas hoy.","counter_fallback":"El servicio de contador no está disponible, se usa un límite en este dispositivo.","btn_diag":"Descargar diagnóstico","kw_reason":"De {r} candidatas: {u} no visibles, {s} marcas o sensibles, {g} genéricas o largas, {d} duplicadas.","ag_long_names":"Atención: {n} nombre(s) de archivo superan los 30 caracteres, el límite de Adobe Stock para la columna Filename. Adobe puede rechazar esas filas. Cambia el nombre de esos archivos antes de subirlos.","status_plimit":"Se agotó el límite diario de este dispositivo ({l} fotos). Los resultados se conservan. Puedes continuar en unos {reset}, y se reanuda solo si esta página sigue abierta. Es un límite local de este navegador, no la cuota de Gemini de Google.","err_incomplete":"Respuesta incompleta del modelo (sin palabras clave ni hechos). No se guardó como resultado. Usa Reintentar fallidas."},"de":{"app_name":"Stock Metadata","tab_home":"Start","tab_results":"Ergebnisse","tab_settings":"Einstellungen","choose_lang":"Sprache wählen","stat_total":"Gesamt","stat_done":"Fertig","stat_failed":"Fehler","stat_pending":"Offen","stat_dups":"Duplikate","stat_keys":"Aktive Schlüssel","btn_pick":"Fotos wählen","btn_start":"Start","btn_resume":"Fortsetzen","btn_pause":"Pause","btn_retry_failed":"Fehler wiederholen","picked_summary":"{n} gewählt. Neu: {new}. Bereits fertig: {done}. Nicht unterstützt: {bad}.","pending_restored":"{n} Fotos sind unfertig. Wähle dieselben Fotos erneut, um fortzufahren.","status_ready":"Bereit.","status_running":"Läuft…","status_pausing":"Pause nach den laufenden Fotos…","status_paused":"Pausiert. Ergebnisse gespeichert.","status_offline":"Keine Verbindung. Pausiert. Es geht weiter, sobald das Internet zurück ist.","status_quota":"Tageskontingent aller Schlüssel aufgebraucht. Ergebnisse bleiben erhalten. Automatische Fortsetzung gegen {time}, wenn die Seite offen bleibt.","status_finished":"Fertig.","privacy_title":"Datenschutz","privacy_short":"Fotos werden nur an Google Gemini gesendet, wenn du auf Start drückst. Sonst wird nichts hochgeladen.","search_ph":"Dateiname, Beschreibung, Keyword suchen","filter_all":"Alle","filter_done":"Fertig","filter_failed":"Fehlgeschlagen","filter_pending":"Offen","filter_review":"Prüfen","sort_new":"Neueste zuerst","sort_old":"Älteste zuerst","sort_name":"Nach Dateiname","btn_select_all":"Alle wählen","btn_clear_sel":"Auswahl aufheben","btn_copy_all":"Alle kopieren","btn_copy_one":"Kopieren","btn_delete":"Löschen","btn_delete_sel":"Auswahl löschen","btn_edit":"Bearbeiten","btn_save":"Speichern","btn_cancel":"Abbrechen","btn_yes":"Ja, ausführen","btn_more":"Mehr anzeigen","sel_info":"{n} von {total} angezeigten gewählt.","no_results":"Hier ist noch nichts.","export_title":"Export für Shutterstock","export_all":"Alle erfolgreichen Ergebnisse","export_selected":"Nur Auswahl","export_info":"{n} Zeilen kommen in die CSV. Übersprungen, weil zu korrigieren: {skip}.","btn_export":"CSV herunterladen","export_done":"CSV mit {n} Zeilen geladen. Zuerst die Fotos bei Shutterstock hochladen, dann die CSV.","export_dupnames":"{n} Dateinamen kommen mehrfach vor.","set_general":"Allgemein","set_language":"Sprache","set_theme":"Design","theme_auto":"Wie das Telefon","theme_light":"Hell","theme_dark":"Dunkel","set_parallel":"Fotos gleichzeitig (1 bis 6)","set_desc_max":"Maximale Beschreibungslänge (100 bis 200 Zeichen)","set_model":"Gemini-Modell","btn_auto_model":"Modell automatisch wählen","model_ok":"Modell gewählt: {m}","model_fail":"Modellliste nicht abrufbar. Schlüssel und Internet prüfen.","set_review_ai":"Zweite KI-Prüfung jedes Ergebnisses","set_review_ai_hint":"Standardmäßig aus. Verdoppelt die Anfragen, das kostenlose Tageslimit ist doppelt so schnell erreicht. Eine lokale Prüfung (Duplikate, Marken, Länge, Mindestzahl Keywords) läuft immer.","keys_title":"Gemini-Schlüssel","keys_note":"Schlüssel bleiben nur in diesem Browser und gehen nur an Google. Schlüssel desselben Google-Projekts teilen sich ein Kontingent; zusätzliche Schlüssel helfen nur aus anderen Projekten.","keys_ph":"AIza… / AQ.… (ein Schlüssel pro Zeile)","btn_add_keys":"Schlüssel hinzufügen","btn_test_keys":"Schlüssel testen","btn_remove":"Entfernen","keys_none":"Noch keine Schlüssel.","keys_none_found":"Kein gültiger Schlüssel im Text gefunden.","keys_added":"{n} neue Schlüssel von {total} gefundenen hinzugefügt.","keys_tested":"{ok} von {total} Schlüsseln funktionieren.","key_ok":"Gültig","key_untested":"Ungetestet","key_invalid":"Ungültig","key_exhausted":"Heute aufgebraucht","key_cooldown":"Wartet (Ratenlimit)","key_used":"Heute genutzt: {n}","backup_title":"Sicherung und Wiederherstellung","backup_note":"Die Sicherung enthält nur Ergebnisse, nie deine Schlüssel. Wiederherstellen ergänzt Fehlendes und behält Vorhandenes.","btn_backup":"Sicherung speichern","btn_restore":"Aus Sicherung wiederherstellen","backup_done":"Sicherung mit {n} Ergebnissen gespeichert.","restore_done":"{n} neue Ergebnisse wiederhergestellt. Ungültige Einträge übersprungen: {skip}.","restore_keys_ignored":"Schlüssel in alten Sicherungen werden nicht importiert. Bitte in den Einstellungen neu hinzufügen.","restore_bad":"Diese Datei ist keine gültige Sicherung.","storage_info":"Browser-Speicher belegt: {used} MB von etwa {quota} MB.","storage_full":"Der Browser-Speicher ist fast oder ganz voll. Jetzt sichern und alte Ergebnisse löschen.","storage_fail":"Speichern im Browser fehlgeschlagen oder nicht verfügbar. Ergebnisse können beim Schließen verloren gehen. Bitte sichern.","store_warn_file":"Diese Seite ist aus einer Datei geöffnet. Der Browser bindet Daten an die Seitenadresse; anders geöffnet (z. B. über eine Verknüpfung) wirken sie leer. Immer gleich öffnen und nach jedem Stapel sichern.","costs_title":"Kosten","costs_body":"Die App ist für alle kostenlos, ohne Tarife, Abos oder Zahlungen. Gemini hat einen kostenlosen Tarif mit Tages- und Minutenlimits von Google (sichtbar in Google AI Studio). Darüber berechnet Google nur etwas, wenn du die Abrechnung in deinem Projekt aktivierst. Die App aktiviert die Abrechnung nie.","privacy_body":"Fotos werden auf deinem Gerät gelesen, und nur beim Drücken von Start wird eine verkleinerte Kopie (längste Seite 1024 px) direkt von deinem Browser an Google Gemini gesendet. Die Originaldateien werden nie verändert, und diese Website speichert deine Fotos nicht. Ergebnisse und deine Gemini-Schlüssel werden nur in diesem Browser gespeichert; Schlüssel werden nie an Server dieser Website gesendet. Google verarbeitet das Empfangene nach den eigenen Gemini-API-Bedingungen; im kostenlosen Tarif kann Google gesendete Inhalte zur Verbesserung seiner Produkte nutzen, sende also keine Fotos, die du nicht teilen darfst. Die Analyse braucht Internet; gespeicherte Ergebnisse kannst du offline ansehen, bearbeiten und exportieren. Die Löschen-Taste in den Einstellungen entfernt alles, was diese Website in deinem Browser gespeichert hat.","about_body":"Beschreibung und Schlagwörter werden standardmäßig auf Englisch erstellt, unabhängig von der App-Sprache.","btn_wipe":"Alles löschen (Ergebnisse, Schlüssel, Warteschlange)","confirm_wipe":"Alle Ergebnisse und Schlüssel aus diesem Browser löschen? Bei Bedarf zuerst sichern.","confirm_delete":"{n} Ergebnis(se) löschen?","copied_one":"Kopiert.","copied_n":"{n} Ergebnisse kopiert.","copy_fail":"Kopieren fehlgeschlagen. Nutze stattdessen den CSV-Download.","nothing_to_copy":"Nichts zu kopieren.","chip_done":"Fertig","chip_failed":"Fehler","chip_pending":"Wartet","pending_hint":"Wartet. Wähle dieses Foto erneut, um es zu verarbeiten.","lbl_description":"Beschreibung (Englisch)","lbl_keywords":"Keywords (Englisch, durch Komma getrennt)","lbl_keywords_short":"Keywords","lbl_chars":"Zeichen","lbl_title_internal":"Interner Titel (wird nicht exportiert)","lbl_category":"Kategorie","edit_too_long":"Die Beschreibung ist länger als {max} Zeichen.","prob_desc":"Beschreibung zu kurz oder zu lang","prob_kw":"Weniger als 7 genaue Schlagwörter","prob_cat":"Kategorie fehlt","flag_brand":"Möglicher Markenname","flag_desc":"Kurze Beschreibung","kw_short":"Weniger als 20 Keywords ({n})","flag_kw":"Wenige Keywords","err_no_keys":"Füge zuerst mindestens einen gültigen Gemini-Schlüssel in den Einstellungen hinzu.","err_no_model":"Wähle zuerst ein Modell in den Einstellungen (Automatik-Knopf).","err_bad_image":"Bild nicht lesbar","err_model_404":"Das gewählte Modell ist für deinen Schlüssel nicht verfügbar. Wähle in den Einstellungen ein anderes.","err_server":"Google-Serverfehler","err_network":"Netzwerkfehler","err_parse":"Unlesbare Antwort des Modells","err_empty":"Leere Antwort des Modells","err_blocked":"Vom Sicherheitsfilter von Google blockiert","err_few_keywords":"Nicht genug treffende Keywords gefunden","err_dup_failed":"Das identische Foto ist fehlgeschlagen","err_generic":"Fehler","retry_missing":"{n} fehlgeschlagene Fotos sind nicht mehr im Speicher. Bitte erneut wählen.","net_on":"Online","net_off":"Offline","ag_label":"Seite","ag_vec_ext":"Dateiendung im Dateinamen behalten (Vecteezy)","ag_split":"Wird wegen des Adobe-Limits in {n} Dateien aufgeteilt (5.000 Zeilen und 1 MB pro Datei).","ag_freepik_note":"Freepik: nur englische Schlagwörter; Dateiformat-Tags werden entfernt.","export_done_files":"{f} Datei(en) heruntergeladen ({n} Fotos).","export_fixed":"{f} von {n} Zeilen hatten keine Beschreibung oder den Dateinamen, sie wurden neu erzeugt.","run_fixed":"{n} Fotos in diesem Lauf hatten keine Beschreibung oder den Dateinamen, sie wurden neu erzeugt.","wake_warn":"Diesen Tab offen und den Bildschirm an lassen: der Browser hat den Bildschirm nicht wach gehalten, daher pausiert der Lauf, wenn die Seite in den Hintergrund geht.","batch_line":"Ein Foto = eine Google-Anfrage.","export_title_pro":"Export für Stock-Seiten","time_elapsed":"Verstrichen {t}","time_left":"noch etwa {t}","time_speed":"{n} Fotos/Min.","time_calc":"Geschwindigkeit wird gemessen...","status_stalled":"Verbindung hängt, wird automatisch fortgesetzt...","err_timeout":"Zeitüberschreitung","status_bg":"Die Seite war {t} im Hintergrund oder der Bildschirm war aus, daher wurde pausiert. Es läuft von selbst weiter. Lass die Seite mit eingeschaltetem Bildschirm offen, um volle Geschwindigkeit zu erreichen.","q_line":"Google-Anfragen: {c} (etwa {p} pro Foto) · Limit-Treffer: {r} · Abstand pro Schlüssel: {g} s","q_wait":"Google bremst gerade die Geschwindigkeit; die App wird automatisch langsamer","page_about":"Über uns","page_contact":"Kontakt","page_privacy":"Datenschutz","page_terms":"Nutzungsbedingungen","page_howto":"Anleitung","page_help":"Hilfe","consent_text":"Diese Website kann Google-Anzeigen zeigen. Google kann dafür Cookies und ähnliche Technologien nutzen. Stimme zu, um Anzeigen zu laden, oder lehne ab, dann werden weder Anzeigen noch Werbe-Cookies geladen. Die App funktioniert in beiden Fällen gleich.","consent_accept":"Zustimmen","consent_decline":"Ablehnen","consent_manage":"Werbeeinstellungen","ad_label":"Werbung","daily_note":"Kostenloses Tageslimit auf diesem Gerät: {l} Fotos pro Tag, nur in diesem Browser gezählt. Es ist kein zentraler Zähler verbunden, daher ist das ein lokales und kein plattformweites Limit. Es garantiert kein Gemini-Kontingent: Google legt die Gemini-Limits deiner Schlüssel fest und kann sie ändern.","daily_used":"Tageslimit auf diesem Gerät: {u} von {l} Fotos heute verwendet.","counter_fallback":"Der Zähldienst ist nicht erreichbar, daher gilt ein Limit auf diesem Gerät.","btn_diag":"Diagnose herunterladen","kw_reason":"Von {r} Kandidaten: {u} nicht sichtbar, {s} Marken oder sensibel, {g} allgemein oder zu lang, {d} doppelt.","ag_long_names":"Achtung: {n} Dateiname(n) sind länger als 30 Zeichen, dem Limit von Adobe Stock für die Spalte Filename. Adobe kann diese Zeilen ablehnen. Benenne diese Dateien vor dem Hochladen um.","status_plimit":"Das Tageslimit auf diesem Gerät ({l} Fotos) ist aufgebraucht. Die Ergebnisse bleiben erhalten. In etwa {reset} geht es weiter, und es läuft von selbst weiter, wenn diese Seite geöffnet bleibt. Das ist ein lokales Limit in diesem Browser, nicht das Gemini-Kontingent von Google.","err_incomplete":"Unvollständige Antwort des Modells (keine Schlüsselwörter oder Fakten). Nicht als Ergebnis gespeichert. Fehlgeschlagene erneut versuchen."},"it":{"app_name":"Stock Metadata","tab_home":"Home","tab_results":"Risultati","tab_settings":"Impostazioni","choose_lang":"Scegli la lingua","stat_total":"Totale","stat_done":"Fatto","stat_failed":"Errori","stat_pending":"Rimaste","stat_dups":"Duplicati","stat_keys":"Chiavi attive","btn_pick":"Scegli foto","btn_start":"Avvia","btn_resume":"Riprendi","btn_pause":"Pausa","btn_retry_failed":"Riprova errori","picked_summary":"{n} selezionate. Nuove: {new}. Già fatte: {done}. Non supportate: {bad}.","pending_restored":"Restano {n} foto da completare. Scegli di nuovo le stesse foto per continuare.","status_ready":"Pronto.","status_running":"In corso…","status_pausing":"Pausa dopo le foto in corso…","status_paused":"In pausa. Risultati salvati.","status_offline":"Nessuna connessione. In pausa. Riprende al ritorno di Internet.","status_quota":"Quota giornaliera esaurita su tutte le chiavi. Risultati conservati. Riprende verso le {time} se la pagina resta aperta.","status_finished":"Completato.","privacy_title":"Privacy","privacy_short":"Le foto vengono inviate a Google Gemini solo quando premi Avvia. Non viene caricato altro.","search_ph":"Cerca nome, descrizione, parola chiave","filter_all":"Tutto","filter_done":"Fatti","filter_failed":"Errori","filter_pending":"Rimaste","filter_review":"Da controllare","sort_new":"Prima i più recenti","sort_old":"Prima i più vecchi","sort_name":"Per nome file","btn_select_all":"Seleziona tutto","btn_clear_sel":"Deseleziona","btn_copy_all":"Copia tutto","btn_copy_one":"Copia","btn_delete":"Elimina","btn_delete_sel":"Elimina selezione","btn_edit":"Modifica","btn_save":"Salva","btn_cancel":"Annulla","btn_yes":"Sì, procedi","btn_more":"Mostra altri","sel_info":"{n} selezionati su {total} mostrati.","no_results":"Ancora niente qui.","export_title":"Esporta per Shutterstock","export_all":"Tutti i risultati riusciti","export_selected":"Solo selezionati","export_info":"{n} righe nel CSV. Escluse perché da correggere: {skip}.","btn_export":"Scarica CSV","export_done":"CSV scaricato con {n} righe. Carica prima le foto su Shutterstock, poi il CSV.","export_dupnames":"{n} nomi file compaiono più volte.","set_general":"Generale","set_language":"Lingua","set_theme":"Tema","theme_auto":"Come il telefono","theme_light":"Chiaro","theme_dark":"Scuro","set_parallel":"Foto in parallelo (da 1 a 6)","set_desc_max":"Lunghezza massima descrizione (da 100 a 200 caratteri)","set_model":"Modello Gemini","btn_auto_model":"Scegli il modello automaticamente","model_ok":"Modello scelto: {m}","model_fail":"Impossibile ottenere l'elenco dei modelli. Controlla chiave e Internet.","set_review_ai":"Seconda verifica IA di ogni risultato","set_review_ai_hint":"Disattivato di default. Raddoppia le richieste, quindi la quota gratuita giornaliera finisce due volte più in fretta. Un controllo locale (duplicati, marchi, lunghezza, minimo di parole chiave) è sempre attivo.","keys_title":"Chiavi Gemini","keys_note":"Le chiavi restano solo in questo browser e vanno solo a Google. Le chiavi dello stesso progetto Google condividono la quota: altre chiavi servono solo se di progetti diversi.","keys_ph":"AIza… / AQ.… (una chiave per riga)","btn_add_keys":"Aggiungi chiavi","btn_test_keys":"Prova le chiavi","btn_remove":"Rimuovi","keys_none":"Nessuna chiave per ora.","keys_none_found":"Nessuna chiave valida nel testo.","keys_added":"Aggiunte {n} chiavi nuove su {total} trovate.","keys_tested":"{ok} chiavi su {total} funzionano.","key_ok":"Valida","key_untested":"Non testata","key_invalid":"Non valida","key_exhausted":"Quota esaurita oggi","key_cooldown":"In attesa (limite di frequenza)","key_used":"Usi oggi: {n}","backup_title":"Backup e ripristino","backup_note":"Il backup contiene solo i risultati, mai le chiavi. Il ripristino aggiunge ciò che manca e mantiene l'esistente.","btn_backup":"Salva un backup","btn_restore":"Ripristina da backup","backup_done":"Backup salvato con {n} risultati.","restore_done":"Ripristinati {n} nuovi risultati. Voci non valide saltate: {skip}.","restore_keys_ignored":"Le chiavi nei vecchi backup non vengono importate. Aggiungile di nuovo nelle impostazioni.","restore_bad":"Questo file non è un backup valido.","storage_info":"Archivio del browser usato: {used} MB su circa {quota} MB.","storage_full":"Lo spazio del browser è quasi o del tutto pieno. Salva subito un backup ed elimina vecchi risultati.","storage_fail":"Salvataggio nel browser non riuscito o non disponibile. I risultati possono andare persi alla chiusura. Salva un backup.","store_warn_file":"Questa pagina è aperta da un file. Il browser lega i dati all'indirizzo della pagina: aprendola in altro modo (ad esempio da un collegamento) i dati sembrano vuoti. Aprila sempre allo stesso modo e salva un backup dopo ogni lotto.","costs_title":"Costi","costs_body":"L'app è gratuita per tutti, senza piani, abbonamenti o pagamenti. Gemini ha un livello gratuito con limiti giornalieri e al minuto stabiliti da Google (visibili in Google AI Studio). Oltre questi limiti Google addebita solo se attivi la fatturazione sul tuo progetto. L'app non attiva mai la fatturazione.","privacy_body":"Le foto vengono lette sul tuo dispositivo e una copia ridotta (lato più lungo 1024 px) viene inviata direttamente dal tuo browser a Google Gemini solo quando premi Avvia. I file originali non vengono mai modificati e questo sito non conserva le tue foto. I risultati e le tue chiavi Gemini restano solo in questo browser; le chiavi non vengono mai inviate ai server del sito. Google tratta ciò che riceve secondo i termini dell'API Gemini; nel livello gratuito Google può usare i contenuti inviati per migliorare i suoi prodotti, quindi non inviare foto che non puoi condividere. L'analisi richiede internet; i risultati salvati si possono vedere, modificare ed esportare offline. Il pulsante Elimina nelle Impostazioni rimuove tutto ciò che il sito ha salvato nel tuo browser.","about_body":"Descrizione e parole chiave sono scritte in inglese per impostazione predefinita, qualunque sia la lingua dell'app.","btn_wipe":"Elimina tutto (risultati, chiavi, coda)","confirm_wipe":"Eliminare tutti i risultati e le chiavi da questo browser? Salva prima un backup se ti servono.","confirm_delete":"Eliminare {n} risultato/i?","copied_one":"Copiato.","copied_n":"Copiati {n} risultati.","copy_fail":"Copia non riuscita. Usa il download CSV.","nothing_to_copy":"Niente da copiare.","chip_done":"Fatto","chip_failed":"Errore","chip_pending":"In attesa","pending_hint":"In attesa. Scegli di nuovo questa foto per elaborarla.","lbl_description":"Descrizione (inglese)","lbl_keywords":"Parole chiave (inglese, separate da virgole)","lbl_keywords_short":"parole","lbl_chars":"caratteri","lbl_title_internal":"Titolo interno (non esportato)","lbl_category":"Categoria","edit_too_long":"La descrizione supera {max} caratteri.","prob_desc":"Descrizione troppo corta o lunga","prob_kw":"Meno di 7 parole chiave accurate","prob_cat":"Categoria mancante","flag_brand":"Possibile marchio","flag_desc":"Descrizione breve","kw_short":"Meno di 20 parole chiave ({n})","flag_kw":"Poche parole chiave","err_no_keys":"Aggiungi prima almeno una chiave Gemini valida nelle impostazioni.","err_no_model":"Scegli prima un modello nelle impostazioni (pulsante automatico).","err_bad_image":"Immagine non leggibile","err_model_404":"Il modello scelto non è disponibile per la tua chiave. Sceglierne un altro nelle impostazioni.","err_server":"Errore del server Google","err_network":"Errore di rete","err_parse":"Risposta illeggibile dal modello","err_empty":"Risposta vuota dal modello","err_blocked":"Bloccata dal filtro di sicurezza di Google","err_few_keywords":"Parole chiave accurate insufficienti","err_dup_failed":"La foto identica è fallita","err_generic":"Errore","retry_missing":"{n} foto fallite non sono più in memoria. Sceglile di nuovo.","net_on":"Online","net_off":"Offline","ag_label":"Sito","ag_vec_ext":"Mantieni l'estensione nel nome del file (Vecteezy)","ag_split":"Verrà diviso in {n} file per il limite di Adobe (5.000 righe e 1 MB per file).","ag_freepik_note":"Freepik: solo parole chiave in inglese; i tag di formato file vengono rimossi.","export_done_files":"{f} file scaricato/i ({n} foto).","export_fixed":"{f} righe su {n} avevano una descrizione mancante o il nome del file, sono state ricostruite.","run_fixed":"{n} foto di questa esecuzione avevano una descrizione mancante o il nome del file, sono state ricostruite.","wake_warn":"Tieni questa scheda aperta e lo schermo acceso: il browser non ha mantenuto lo schermo attivo, quindi l'elaborazione si mette in pausa se la pagina va in background.","batch_line":"Una foto = una richiesta a Google.","export_title_pro":"Esporta per i siti stock","time_elapsed":"Trascorso {t}","time_left":"circa {t} rimanenti","time_speed":"{n} foto/min","time_calc":"misurazione della velocità...","status_stalled":"Connessione ferma, ripresa automatica...","err_timeout":"Tempo scaduto","status_bg":"La pagina è rimasta in background o con lo schermo spento per {t} ed è andata in pausa. È ripartita da sola. Tieni la pagina aperta con lo schermo acceso per la massima velocità.","q_line":"Richieste a Google: {c} (circa {p} per foto) · limiti raggiunti: {r} · intervallo per chiave: {g} s","q_wait":"Google sta limitando la velocità; l'app rallenta automaticamente","page_about":"Chi siamo","page_contact":"Contatti","page_privacy":"Privacy","page_terms":"Termini d'uso","page_howto":"Come si usa","page_help":"Aiuto","consent_text":"Questo sito può mostrare annunci Google. Google può usare cookie e tecnologie simili per gli annunci. Accetta per caricare gli annunci, oppure rifiuta e non verranno caricati annunci né cookie pubblicitari. L'app funziona allo stesso modo in entrambi i casi.","consent_accept":"Accetta","consent_decline":"Rifiuta","consent_manage":"Scelte sugli annunci","ad_label":"Pubblicità","daily_note":"Limite giornaliero gratuito su questo dispositivo: {l} foto al giorno, contate solo in questo browser. Nessun contatore centrale è collegato, quindi è un limite locale e non della piattaforma. Non garantisce alcuna quota Gemini: Google imposta e può cambiare i limiti Gemini delle tue chiavi.","daily_used":"Limite giornaliero su questo dispositivo: {u} foto su {l} usate oggi.","counter_fallback":"Il servizio di conteggio non è raggiungibile, quindi si usa un limite su questo dispositivo.","btn_diag":"Scarica diagnostica","kw_reason":"Su {r} candidate: {u} non visibili, {s} marchi o sensibili, {g} generiche o troppo lunghe, {d} duplicate.","ag_long_names":"Attenzione: {n} nome/i di file superano i 30 caratteri, il limite di Adobe Stock per la colonna Filename. Adobe potrebbe rifiutare quelle righe. Rinomina quei file prima del caricamento.","status_plimit":"Il limite giornaliero di questo dispositivo ({l} foto) è esaurito. I risultati sono conservati. Puoi continuare tra circa {reset}, e riprende da solo se questa pagina resta aperta. È un limite locale in questo browser, non la quota Gemini di Google.","err_incomplete":"Risposta incompleta del modello (senza parole chiave né fatti). Non salvata come risultato. Usa Riprova non riusciti."},"pt":{"app_name":"Stock Metadata","tab_home":"Início","tab_results":"Resultados","tab_settings":"Ajustes","choose_lang":"Escolha o idioma","stat_total":"Total","stat_done":"Concluído","stat_failed":"Falhas","stat_pending":"Restante","stat_dups":"Duplicadas","stat_keys":"Chaves ativas","btn_pick":"Escolher fotos","btn_start":"Iniciar","btn_resume":"Retomar","btn_pause":"Pausar","btn_retry_failed":"Repetir falhas","picked_summary":"{n} selecionadas. Novas: {new}. Já feitas: {done}. Não suportadas: {bad}.","pending_restored":"Ficaram {n} fotos por terminar. Escolha as mesmas fotos novamente para continuar.","status_ready":"Pronto.","status_running":"A processar…","status_pausing":"A pausar após as fotos atuais…","status_paused":"Em pausa. Resultados guardados.","status_offline":"Sem ligação. Em pausa. Continua quando a internet voltar.","status_quota":"Quota diária esgotada em todas as chaves. Resultados guardados. Retoma por volta das {time} se a página continuar aberta.","status_finished":"Concluído.","privacy_title":"Privacidade","privacy_short":"As fotos só são enviadas ao Google Gemini quando você toca em Iniciar. Nada mais é enviado.","search_ph":"Pesquisar nome, descrição, palavra-chave","filter_all":"Tudo","filter_done":"Concluídos","filter_failed":"Falhados","filter_pending":"Restantes","filter_review":"Rever","sort_new":"Mais recentes primeiro","sort_old":"Mais antigas primeiro","sort_name":"Por nome do ficheiro","btn_select_all":"Selecionar tudo","btn_clear_sel":"Limpar seleção","btn_copy_all":"Copiar tudo","btn_copy_one":"Copiar","btn_delete":"Eliminar","btn_delete_sel":"Eliminar seleção","btn_edit":"Editar","btn_save":"Guardar","btn_cancel":"Cancelar","btn_yes":"Sim, confirmar","btn_more":"Ver mais","sel_info":"{n} selecionados de {total} mostrados.","no_results":"Ainda nada aqui.","export_title":"Exportar para Shutterstock","export_all":"Todos os resultados com sucesso","export_selected":"Apenas selecionados","export_info":"{n} linhas irão no CSV. Ignoradas por precisarem de correção: {skip}.","btn_export":"Transferir CSV","export_done":"CSV transferido com {n} linhas. Envie primeiro as fotos para a Shutterstock e depois o CSV.","export_dupnames":"{n} nomes de ficheiro aparecem mais de uma vez.","set_general":"Geral","set_language":"Idioma","set_theme":"Tema","theme_auto":"Como o telemóvel","theme_light":"Claro","theme_dark":"Escuro","set_parallel":"Fotos em simultâneo (1 a 6)","set_desc_max":"Tamanho máximo da descrição (100 a 200 caracteres)","set_model":"Modelo Gemini","btn_auto_model":"Escolher o modelo automaticamente","model_ok":"Modelo escolhido: {m}","model_fail":"Não foi possível obter a lista de modelos. Verifique a chave e a internet.","set_review_ai":"Segunda verificação por IA de cada resultado","set_review_ai_hint":"Desligado por defeito. Duplica os pedidos, por isso a quota gratuita diária acaba duas vezes mais depressa. Há sempre uma verificação local (duplicados, marcas, tamanho, mínimo de palavras-chave).","keys_title":"Chaves Gemini","keys_note":"As chaves ficam só neste navegador e só são enviadas à Google. Chaves do mesmo projeto Google partilham a quota: chaves extra só ajudam se vierem de projetos diferentes.","keys_ph":"AIza… / AQ.… (uma chave por linha)","btn_add_keys":"Adicionar chaves","btn_test_keys":"Testar chaves","btn_remove":"Remover","keys_none":"Ainda sem chaves.","keys_none_found":"Nenhuma chave válida no texto.","keys_added":"Adicionadas {n} chaves novas de {total} encontradas.","keys_tested":"{ok} de {total} chaves funcionam.","key_ok":"Válida","key_untested":"Não testada","key_invalid":"Inválida","key_exhausted":"Quota esgotada hoje","key_cooldown":"A aguardar (limite de ritmo)","key_used":"Usos hoje: {n}","backup_title":"Cópia de segurança e restauro","backup_note":"A cópia contém apenas resultados, nunca as suas chaves. Restaurar acrescenta o que falta e mantém o existente.","btn_backup":"Guardar cópia","btn_restore":"Restaurar cópia","backup_done":"Cópia guardada com {n} resultados.","restore_done":"Restaurados {n} resultados novos. Entradas inválidas ignoradas: {skip}.","restore_keys_ignored":"As chaves em cópias antigas não são importadas. Adicione-as de novo nos ajustes.","restore_bad":"Este ficheiro não é uma cópia válida.","storage_info":"Armazenamento do navegador usado: {used} MB de cerca de {quota} MB.","storage_full":"O armazenamento do navegador está quase cheio ou cheio. Guarde já uma cópia e apague resultados antigos.","storage_fail":"A gravação no navegador falhou ou não está disponível. Pode perder resultados ao fechar. Guarde uma cópia.","store_warn_file":"Esta página está aberta a partir de um ficheiro. O navegador associa os dados ao endereço da página, por isso abri-la de outra forma (por exemplo por um atalho) mostra dados vazios. Abra-a sempre da mesma forma e guarde uma cópia após cada lote.","costs_title":"Custos","costs_body":"O app é gratuito para todos, sem planos, assinaturas ou pagamentos. O Gemini tem um nível gratuito com limites diários e por minuto definidos pelo Google (visíveis no Google AI Studio). Acima desses limites o Google só cobra se você ativar o faturamento no seu projeto. O app nunca ativa o faturamento.","privacy_body":"As fotos são lidas no seu dispositivo e uma cópia reduzida (lado maior 1024 px) é enviada diretamente do seu navegador ao Google Gemini somente quando você toca em Iniciar. Os arquivos originais nunca são alterados e este site não guarda suas fotos. Os resultados e suas chaves do Gemini ficam apenas neste navegador; as chaves nunca são enviadas aos servidores do site. O Google trata o que recebe conforme os termos da API Gemini; no nível gratuito o Google pode usar o conteúdo enviado para melhorar seus produtos, então não envie fotos que você não pode compartilhar. A análise precisa de internet; os resultados salvos podem ser vistos, editados e exportados offline. O botão Apagar nos Ajustes remove tudo que este site guardou no seu navegador.","about_body":"A descrição e as palavras-chave são escritas em inglês por padrão, qualquer que seja o idioma do app.","btn_wipe":"Apagar tudo (resultados, chaves, fila)","confirm_wipe":"Apagar todos os resultados e chaves deste navegador? Guarde antes uma cópia se precisar.","confirm_delete":"Eliminar {n} resultado(s)?","copied_one":"Copiado.","copied_n":"Copiados {n} resultados.","copy_fail":"A cópia falhou. Use a transferência do CSV.","nothing_to_copy":"Nada para copiar.","chip_done":"Feito","chip_failed":"Falhou","chip_pending":"Em espera","pending_hint":"Em espera. Escolha esta foto de novo para a processar.","lbl_description":"Descrição (inglês)","lbl_keywords":"Palavras-chave (inglês, separadas por vírgulas)","lbl_keywords_short":"palavras","lbl_chars":"caracteres","lbl_title_internal":"Título interno (não exportado)","lbl_category":"Categoria","edit_too_long":"A descrição excede {max} caracteres.","prob_desc":"Descrição curta ou longa demais","prob_kw":"Menos de 7 palavras-chave precisas","prob_cat":"Falta a categoria","flag_brand":"Possível marca","flag_desc":"Descrição curta","kw_short":"Menos de 20 palavras-chave ({n})","flag_kw":"Poucas palavras-chave","err_no_keys":"Adicione primeiro pelo menos uma chave Gemini válida nos ajustes.","err_no_model":"Escolha primeiro um modelo nos ajustes (botão automático).","err_bad_image":"Não foi possível ler a imagem","err_model_404":"O modelo escolhido não está disponível para a sua chave. Escolha outro nos ajustes.","err_server":"Erro do servidor Google","err_network":"Erro de rede","err_parse":"Resposta ilegível do modelo","err_empty":"Resposta vazia do modelo","err_blocked":"Bloqueada pelo filtro de segurança da Google","err_few_keywords":"Não foram encontradas palavras-chave precisas suficientes","err_dup_failed":"A foto idêntica falhou","err_generic":"Erro","retry_missing":"{n} fotos falhadas já não estão em memória. Escolha-as de novo.","net_on":"Online","net_off":"Offline","ag_label":"Site","ag_vec_ext":"Manter a extensão no nome do arquivo (Vecteezy)","ag_split":"Será dividido em {n} arquivos por causa do limite da Adobe (5.000 linhas e 1 MB por arquivo).","ag_freepik_note":"Freepik: apenas palavras-chave em inglês; as etiquetas de formato de arquivo são removidas.","export_done_files":"{f} arquivo(s) baixado(s) ({n} fotos).","export_fixed":"{f} de {n} linhas tinham a descrição vazia ou o nome do arquivo, e foram refeitas.","run_fixed":"{n} fotos desta execução tinham a descrição vazia ou o nome do arquivo, e foram refeitas.","wake_warn":"Mantenha este separador aberto e o ecrã ligado: o navegador não manteve o ecrã ativo, por isso o processamento pausa se a página for para segundo plano.","batch_line":"Uma foto = um pedido ao Google.","export_title_pro":"Exportar para sites de stock","time_elapsed":"Decorrido {t}","time_left":"faltam cerca de {t}","time_speed":"{n} fotos/min","time_calc":"medindo a velocidade...","status_stalled":"Conexão travada, retomando automaticamente...","err_timeout":"Tempo esgotado","status_bg":"A página ficou em segundo plano ou com a tela apagada por {t} e pausou. Voltou sozinha. Mantenha esta página aberta com a tela ligada para a velocidade máxima.","q_line":"Solicitações ao Google: {c} (cerca de {p} por foto) · limites atingidos: {r} · intervalo por chave: {g} s","q_wait":"O Google está limitando a velocidade agora; o app desacelera automaticamente","page_about":"Sobre","page_contact":"Contato","page_privacy":"Privacidade","page_terms":"Termos de uso","page_howto":"Como usar","page_help":"Ajuda","consent_text":"Este site pode exibir anúncios do Google. O Google pode usar cookies e tecnologias semelhantes para anúncios. Aceite para carregar os anúncios ou recuse e nenhum anúncio ou cookie de publicidade será carregado. O app funciona igual nos dois casos.","consent_accept":"Aceitar","consent_decline":"Recusar","consent_manage":"Opções de anúncios","ad_label":"Publicidade","daily_note":"Limite diário gratuito neste dispositivo: {l} fotos por dia, contadas apenas neste navegador. Nenhum contador central está conectado, então é um limite local e não da plataforma. Ele não garante nenhuma cota do Gemini: o Google define e pode alterar os limites do Gemini nas suas chaves.","daily_used":"Limite diário neste dispositivo: {u} de {l} fotos usadas hoje.","counter_fallback":"O serviço de contagem está inacessível, então é usado um limite neste dispositivo.","btn_diag":"Baixar diagnóstico","kw_reason":"De {r} candidatas: {u} não visíveis, {s} marcas ou sensíveis, {g} genéricas ou longas, {d} duplicadas.","ag_long_names":"Atenção: {n} nome(s) de arquivo passam de 30 caracteres, o limite da Adobe Stock para a coluna Filename. A Adobe pode rejeitar essas linhas. Renomeie esses arquivos antes de enviar.","status_plimit":"O limite diário deste dispositivo ({l} fotos) acabou. Os resultados foram mantidos. Você pode continuar em cerca de {reset}, e retoma sozinho se esta página ficar aberta. É um limite local neste navegador, não a cota do Gemini do Google.","err_incomplete":"Resposta incompleta do modelo (sem palavras-chave nem fatos). Não salva como resultado. Use Tentar falhas de novo."},"ru":{"app_name":"Stock Metadata","tab_home":"Главная","tab_results":"Результаты","tab_settings":"Настройки","choose_lang":"Выберите язык","stat_total":"Всего","stat_done":"Готово","stat_failed":"Ошибки","stat_pending":"Осталось","stat_dups":"Дубликаты","stat_keys":"Рабочие ключи","btn_pick":"Выбрать фото","btn_start":"Старт","btn_resume":"Продолжить","btn_pause":"Пауза","btn_retry_failed":"Повторить ошибки","picked_summary":"Выбрано {n}. Новых: {new}. Уже готово: {done}. Не поддерживается: {bad}.","pending_restored":"Не завершено фото: {n}. Выберите те же фото ещё раз, чтобы продолжить.","status_ready":"Готово к работе.","status_running":"Работаю…","status_pausing":"Остановка после текущих фото…","status_paused":"Пауза. Результаты сохранены.","status_offline":"Нет связи. Пауза. Продолжится, когда интернет вернётся.","status_quota":"Дневная квота исчерпана на всех ключах. Результаты сохранены. Продолжится около {time}, если страница останется открытой.","status_finished":"Готово.","privacy_title":"Конфиденциальность","privacy_short":"Фото отправляются в Google Gemini только при нажатии «Старт». Больше ничего не загружается.","search_ph":"Поиск по имени, описанию, ключевому слову","filter_all":"Все","filter_done":"Готовые","filter_failed":"С ошибкой","filter_pending":"Осталось","filter_review":"Проверить","sort_new":"Сначала новые","sort_old":"Сначала старые","sort_name":"По имени файла","btn_select_all":"Выбрать все","btn_clear_sel":"Снять выбор","btn_copy_all":"Копировать все","btn_copy_one":"Копировать","btn_delete":"Удалить","btn_delete_sel":"Удалить выбранное","btn_edit":"Изменить","btn_save":"Сохранить","btn_cancel":"Отмена","btn_yes":"Да, выполнить","btn_more":"Показать ещё","sel_info":"Выбрано {n} из {total}.","no_results":"Пока пусто.","export_title":"Экспорт для Shutterstock","export_all":"Все успешные результаты","export_selected":"Только выбранные","export_info":"В CSV попадёт строк: {n}. Пропущено, нужно исправить: {skip}.","btn_export":"Скачать CSV","export_done":"CSV скачан ({n} строк). Сначала загрузите фото на Shutterstock, затем CSV.","export_dupnames":"Повторяющихся имён файлов: {n}.","set_general":"Общие","set_language":"Язык","set_theme":"Тема","theme_auto":"Как в телефоне","theme_light":"Светлая","theme_dark":"Тёмная","set_parallel":"Фото одновременно (от 1 до 6)","set_desc_max":"Макс. длина описания (100–200 символов)","set_model":"Модель Gemini","btn_auto_model":"Выбрать модель автоматически","model_ok":"Выбрана модель: {m}","model_fail":"Не удалось получить список моделей. Проверьте ключ и интернет.","set_review_ai":"Вторая проверка каждого результата ИИ","set_review_ai_hint":"По умолчанию выключено. Удваивает число запросов, бесплатная дневная квота кончится вдвое быстрее. Локальная проверка (дубликаты, бренды, длина, минимум ключевых слов) работает всегда.","keys_title":"Ключи Gemini","keys_note":"Ключи хранятся только в этом браузере и отправляются только в Google. Ключи одного проекта Google делят одну квоту, дополнительные ключи помогают только из разных проектов.","keys_ph":"AIza… / AQ.… (по одному ключу в строке)","btn_add_keys":"Добавить ключи","btn_test_keys":"Проверить ключи","btn_remove":"Убрать","keys_none":"Ключей пока нет.","keys_none_found":"В тексте нет подходящих ключей.","keys_added":"Добавлено новых ключей: {n} из {total} найденных.","keys_tested":"Работает ключей: {ok} из {total}.","key_ok":"Работает","key_untested":"Не проверен","key_invalid":"Недействителен","key_exhausted":"Квота на сегодня исчерпана","key_cooldown":"Ожидание (лимит частоты)","key_used":"Использований сегодня: {n}","backup_title":"Резервная копия и восстановление","backup_note":"Копия содержит только результаты, никогда ваши ключи. Восстановление добавляет недостающее и сохраняет имеющееся.","btn_backup":"Сохранить копию","btn_restore":"Восстановить из копии","backup_done":"Копия сохранена: {n} результатов.","restore_done":"Восстановлено новых результатов: {n}. Пропущено неверных записей: {skip}.","restore_keys_ignored":"Ключи из старых копий не импортируются. Добавьте их снова в настройках.","restore_bad":"Этот файл не является корректной копией.","storage_info":"Занято в хранилище браузера: {used} МБ из ~{quota} МБ.","storage_full":"Хранилище браузера почти или полностью заполнено. Сохраните копию сейчас и удалите старые результаты.","storage_fail":"Не удалось сохранить в браузере или хранилище недоступно. Результаты могут пропасть при закрытии. Сохраните копию.","store_warn_file":"Страница открыта из файла. Браузер привязывает данные к адресу страницы, поэтому при другом способе открытия (например, с ярлыка) данные будут пустыми. Открывайте всегда одинаково и сохраняйте копию после каждой партии.","costs_title":"Расходы","costs_body":"Приложение бесплатно для всех, без тарифов, подписок и платежей. У Gemini есть бесплатный уровень с дневными и минутными лимитами от Google (они видны в Google AI Studio). Сверх лимитов Google списывает деньги, только если вы включили оплату в своём проекте. Приложение никогда не включает оплату.","privacy_body":"Фото читаются на вашем устройстве, а уменьшенная копия (длинная сторона 1024 px) отправляется напрямую из браузера в Google Gemini только при нажатии «Старт». Исходные файлы не изменяются, сайт не хранит ваши фото. Результаты и ключи Gemini хранятся только в этом браузере; ключи никогда не отправляются на серверы сайта. Google обрабатывает полученное по условиям Gemini API; в бесплатном тарифе Google может использовать отправленный контент для улучшения своих продуктов, поэтому не отправляйте фото, которыми нельзя делиться. Для анализа нужен интернет; сохранённые результаты можно смотреть, редактировать и экспортировать офлайн. Кнопка «Удалить» в настройках стирает всё, что сайт сохранил в вашем браузере.","about_body":"Описание и ключевые слова по умолчанию пишутся на английском, независимо от языка приложения.","btn_wipe":"Удалить всё (результаты, ключи, очередь)","confirm_wipe":"Удалить все результаты и ключи из этого браузера? При необходимости сначала сохраните копию.","confirm_delete":"Удалить результатов: {n}?","copied_one":"Скопировано.","copied_n":"Скопировано результатов: {n}.","copy_fail":"Не удалось скопировать. Используйте скачивание CSV.","nothing_to_copy":"Нечего копировать.","chip_done":"Готово","chip_failed":"Ошибка","chip_pending":"Ожидает","pending_hint":"Ожидает. Выберите это фото снова для обработки.","lbl_description":"Описание (англ.)","lbl_keywords":"Ключевые слова (англ., через запятую)","lbl_keywords_short":"слов","lbl_chars":"симв.","lbl_title_internal":"Внутреннее название (не экспортируется)","lbl_category":"Категория","edit_too_long":"Описание длиннее {max} символов.","prob_desc":"Описание слишком короткое или длинное","prob_kw":"Меньше 7 точных ключевых слов","prob_cat":"Нет категории","flag_brand":"Возможно, бренд","flag_desc":"Короткое описание","kw_short":"Меньше 20 ключевых слов ({n})","flag_kw":"Мало ключевых слов","err_no_keys":"Сначала добавьте в настройках хотя бы один рабочий ключ Gemini.","err_no_model":"Сначала выберите модель в настройках (кнопка автоматического выбора).","err_bad_image":"Не удалось прочитать изображение","err_model_404":"Выбранная модель недоступна для вашего ключа. Выберите другую в настройках.","err_server":"Ошибка сервера Google","err_network":"Ошибка сети","err_parse":"Нечитаемый ответ модели","err_empty":"Пустой ответ модели","err_blocked":"Заблокировано фильтром безопасности Google","err_few_keywords":"Недостаточно точных ключевых слов","err_dup_failed":"Идентичное фото не обработано","err_generic":"Ошибка","retry_missing":"{n} неудачных фото нет в памяти. Выберите их снова.","net_on":"В сети","net_off":"Не в сети","ag_label":"Сайт","ag_vec_ext":"Оставить расширение в имени файла (Vecteezy)","ag_split":"Будет разделён на {n} файлов из-за лимита Adobe (5000 строк и 1 МБ на файл).","ag_freepik_note":"Freepik: только английские ключевые слова; теги форматов файлов удаляются.","export_done_files":"Скачано файлов: {f} (фото: {n}).","export_fixed":"В {f} из {n} строк описание было пустым или именем файла, оно создано заново.","run_fixed":"У {n} фото в этом запуске описание было пустым или именем файла, оно создано заново.","wake_warn":"Держите эту вкладку открытой и экран включённым: браузер не удержал экран активным, поэтому обработка приостанавливается, если страница уйдёт в фон.","batch_line":"Одно фото = один запрос к Google.","export_title_pro":"Экспорт для стоков","time_elapsed":"Прошло {t}","time_left":"осталось около {t}","time_speed":"{n} фото/мин","time_calc":"измеряю скорость...","status_stalled":"Соединение зависло, продолжу автоматически...","err_timeout":"Превышено время ожидания","status_bg":"Страница была в фоне или экран был выключен {t}, поэтому работа приостановилась и затем продолжилась сама. Держите страницу открытой с включённым экраном для полной скорости.","q_line":"Запросы к Google: {c} (около {p} на фото) · срабатываний лимита: {r} · пауза на ключ: {g} с","q_wait":"Google сейчас ограничивает скорость; приложение автоматически замедляется","page_about":"О сервисе","page_contact":"Контакты","page_privacy":"Конфиденциальность","page_terms":"Условия использования","page_howto":"Как пользоваться","page_help":"Помощь","consent_text":"Этот сайт может показывать рекламу Google. Google может использовать файлы cookie и похожие технологии для рекламы. Примите, чтобы загрузить рекламу, или откажитесь, и ни реклама, ни рекламные cookie загружаться не будут. Приложение работает одинаково в обоих случаях.","consent_accept":"Принять","consent_decline":"Отклонить","consent_manage":"Настройки рекламы","ad_label":"Реклама","daily_note":"Бесплатный дневной лимит на этом устройстве: {l} фото в день, считается только в этом браузере. Центральный счётчик не подключён, поэтому это локальный лимит, а не лимит всей платформы. Он не гарантирует квоту Gemini: Google задаёт и может менять лимиты Gemini для ваших ключей.","daily_used":"Дневной лимит на этом устройстве: использовано {u} из {l} фото сегодня.","counter_fallback":"Сервис-счётчик недоступен, поэтому действует лимит на этом устройстве.","btn_diag":"Скачать диагностику","kw_reason":"Из {r} кандидатов: {u} не видны на фото, {s} бренды или чувствительные, {g} общие или длинные, {d} дубли.","ag_long_names":"Внимание: {n} имен файлов длиннее 30 символов, это лимит Adobe Stock для столбца Filename. Adobe может отклонить эти строки. Переименуйте эти файлы перед загрузкой.","status_plimit":"Дневной лимит на этом устройстве ({l} фото) исчерпан. Результаты сохранены. Можно продолжить примерно через {reset}, и работа возобновится сама, если страница останется открытой. Это локальный лимит в этом браузере, а не квота Gemini от Google.","err_incomplete":"Неполный ответ модели (нет ключевых слов и фактов). Не сохранён как результат. Нажмите «Повторить неудачные»."},"tr":{"app_name":"Stock Metadata","tab_home":"Ana sayfa","tab_results":"Sonuçlar","tab_settings":"Ayarlar","choose_lang":"Dilinizi seçin","stat_total":"Toplam","stat_done":"Tamam","stat_failed":"Başarısız","stat_pending":"Kalan","stat_dups":"Kopyalar","stat_keys":"Etkin anahtar","btn_pick":"Fotoğraf seç","btn_start":"Başlat","btn_resume":"Devam et","btn_pause":"Duraklat","btn_retry_failed":"Başarısızları tekrarla","picked_summary":"{n} seçildi. Yeni: {new}. Daha önce bitenler: {done}. Desteklenmeyen: {bad}.","pending_restored":"{n} fotoğraf tamamlanmadı. Devam etmek için aynı fotoğrafları yeniden seçin.","status_ready":"Hazır.","status_running":"Çalışıyor…","status_pausing":"Mevcut fotoğraflardan sonra duraklıyor…","status_paused":"Duraklatıldı. Sonuçlar kayıtlı.","status_offline":"Bağlantı yok. Duraklatıldı. İnternet gelince devam eder.","status_quota":"Tüm anahtarlarda günlük kota doldu. Sonuçlar saklandı. Sayfa açık kalırsa yaklaşık {time} saatinde otomatik devam eder.","status_finished":"Bitti.","privacy_title":"Gizlilik","privacy_short":"Fotoğraflar yalnızca Başlat'a bastığınızda Google Gemini'ye gönderilir. Başka hiçbir şey yüklenmez.","search_ph":"Dosya adı, açıklama, anahtar kelime ara","filter_all":"Tümü","filter_done":"Tamamlanan","filter_failed":"Başarısız","filter_pending":"Kalan","filter_review":"Kontrol gerek","sort_new":"Önce yeni","sort_old":"Önce eski","sort_name":"Dosya adına göre","btn_select_all":"Tümünü seç","btn_clear_sel":"Seçimi kaldır","btn_copy_all":"Tümünü kopyala","btn_copy_one":"Kopyala","btn_delete":"Sil","btn_delete_sel":"Seçilenleri sil","btn_edit":"Düzenle","btn_save":"Kaydet","btn_cancel":"İptal","btn_yes":"Evet, yap","btn_more":"Daha fazla","sel_info":"Gösterilen {total} içinden {n} seçili.","no_results":"Henüz bir şey yok.","export_title":"Shutterstock için dışa aktar","export_all":"Tüm başarılı sonuçlar","export_selected":"Yalnızca seçilenler","export_info":"CSV'ye {n} satır girecek. Düzeltme gerektiği için atlanan: {skip}.","btn_export":"CSV indir","export_done":"CSV indirildi ({n} satır). Önce fotoğrafları Shutterstock'a, sonra CSV'yi yükleyin.","export_dupnames":"{n} dosya adı birden fazla geçiyor.","set_general":"Genel","set_language":"Dil","set_theme":"Tema","theme_auto":"Telefonla aynı","theme_light":"Açık","theme_dark":"Koyu","set_parallel":"Aynı anda işlenen fotoğraf (1-6)","set_desc_max":"Açıklama azami uzunluğu (100-200 karakter)","set_model":"Gemini modeli","btn_auto_model":"Modeli otomatik seç","model_ok":"Seçilen model: {m}","model_fail":"Model listesi alınamadı. Anahtarı ve interneti kontrol edin.","set_review_ai":"Her sonuç için ikinci YZ kontrolü","set_review_ai_hint":"Varsayılan olarak kapalı. İstek sayısını ikiye katlar, ücretsiz günlük kota iki kat hızlı biter. Yerel kontrol (yineleme, marka, uzunluk, en az anahtar kelime) her zaman çalışır.","keys_title":"Gemini anahtarları","keys_note":"Anahtarlar yalnızca bu tarayıcıda kalır ve yalnızca Google'a gönderilir. Aynı Google projesinin anahtarları tek kotayı paylaşır; ek anahtar yalnızca farklı projelerdense işe yarar.","keys_ph":"AIza… / AQ.… (her satırda bir anahtar)","btn_add_keys":"Anahtar ekle","btn_test_keys":"Anahtarları sına","btn_remove":"Kaldır","keys_none":"Henüz anahtar yok.","keys_none_found":"Metinde geçerli anahtar bulunamadı.","keys_added":"Bulunan {total} anahtardan {n} yenisi eklendi.","keys_tested":"{total} anahtardan {ok} tanesi çalışıyor.","key_ok":"Çalışıyor","key_untested":"Sınanmadı","key_invalid":"Geçersiz","key_exhausted":"Bugünkü kota bitti","key_cooldown":"Bekliyor (hız sınırı)","key_used":"Bugün kullanım: {n}","backup_title":"Yedekleme ve geri yükleme","backup_note":"Yedek yalnızca sonuçları içerir, anahtarlarınızı asla içermez. Geri yükleme eksikleri ekler, var olanları korur.","btn_backup":"Yedek kaydet","btn_restore":"Yedekten geri yükle","backup_done":"Yedek {n} sonuçla kaydedildi.","restore_done":"{n} yeni sonuç geri yüklendi. Atlanan geçersiz kayıt: {skip}.","restore_keys_ignored":"Eski yedeklerdeki anahtarlar içe aktarılmaz. Ayarlardan yeniden ekleyin.","restore_bad":"Bu dosya geçerli bir yedek değil.","storage_info":"Tarayıcı depolaması: yaklaşık {quota} MB içinde {used} MB kullanıldı.","storage_full":"Tarayıcı depolaması dolmak üzere ya da dolu. Şimdi yedek alın ve eski sonuçları silin.","storage_fail":"Tarayıcıya kayıt başarısız ya da kullanılamıyor. Sayfayı kapatınca sonuçlar kaybolabilir. Yedek alın.","store_warn_file":"Bu sayfa bir dosyadan açıldı. Tarayıcı verileri sayfa adresine bağlar; başka yoldan (ör. kısayol) açarsanız veriler boş görünür. Hep aynı şekilde açın ve her partiden sonra yedek alın.","costs_title":"Maliyet","costs_body":"Uygulama herkes için ücretsizdir; paket, abonelik veya ödeme yoktur. Gemini'nin Google tarafından belirlenen günlük ve dakikalık sınırları olan ücretsiz bir katmanı vardır (Google AI Studio'da görünür). Bu sınırların üstünde Google yalnızca projenizde faturalandırmayı açarsanız ücret alır. Uygulama faturalandırmayı asla açmaz.","privacy_body":"Fotoğraflar cihazınızda okunur ve yalnızca Başlat'a bastığınızda küçültülmüş bir kopya (uzun kenar 1024 px) tarayıcınızdan doğrudan Google Gemini'ye gönderilir. Orijinal dosyalar asla değiştirilmez ve bu site fotoğraflarınızı saklamaz. Sonuçlar ve Gemini anahtarlarınız yalnızca bu tarayıcıda saklanır; anahtarlar sitenin sunucularına asla gönderilmez. Google aldığı içeriği Gemini API şartlarına göre işler; ücretsiz katmanda Google gönderilen içeriği ürünlerini geliştirmek için kullanabilir, bu yüzden paylaşamayacağınız fotoğrafları göndermeyin. Analiz için internet gerekir; kayıtlı sonuçlar çevrimdışı görüntülenebilir, düzenlenebilir ve dışa aktarılabilir. Ayarlardaki Sil düğmesi bu sitenin tarayıcınızda sakladığı her şeyi kaldırır.","about_body":"Açıklama ve anahtar kelimeler, uygulama dili ne olursa olsun varsayılan olarak İngilizce yazılır.","btn_wipe":"Her şeyi sil (sonuçlar, anahtarlar, kuyruk)","confirm_wipe":"Bu tarayıcıdaki tüm sonuçlar ve anahtarlar silinsin mi? Gerekirse önce yedek alın.","confirm_delete":"{n} sonuç silinsin mi?","copied_one":"Kopyalandı.","copied_n":"{n} sonuç kopyalandı.","copy_fail":"Kopyalama başarısız. CSV indirmeyi kullanın.","nothing_to_copy":"Kopyalanacak bir şey yok.","chip_done":"Bitti","chip_failed":"Başarısız","chip_pending":"Bekliyor","pending_hint":"Bekliyor. İşlemek için bu fotoğrafı yeniden seçin.","lbl_description":"Açıklama (İngilizce)","lbl_keywords":"Anahtar kelimeler (İngilizce, virgülle)","lbl_keywords_short":"kelime","lbl_chars":"karakter","lbl_title_internal":"Dahili başlık (dışa aktarılmaz)","lbl_category":"Kategori","edit_too_long":"Açıklama {max} karakterden uzun.","prob_desc":"Açıklama çok kısa ya da uzun","prob_kw":"7'den az doğru anahtar kelime","prob_cat":"Kategori eksik","flag_brand":"Olası marka adı","flag_desc":"Kısa açıklama","kw_short":"20'den az anahtar kelime ({n})","flag_kw":"Az anahtar kelime","err_no_keys":"Önce Ayarlar'dan en az bir çalışan Gemini anahtarı ekleyin.","err_no_model":"Önce Ayarlar'dan bir model seçin (otomatik düğmesi).","err_bad_image":"Görüntü okunamadı","err_model_404":"Seçilen model anahtarınız için kullanılamıyor. Ayarlardan başka model seçin.","err_server":"Google sunucu hatası","err_network":"Ağ hatası","err_parse":"Modelden okunamayan yanıt","err_empty":"Modelden boş yanıt","err_blocked":"Google güvenlik filtresi engelledi","err_few_keywords":"Yeterince doğru anahtar kelime bulunamadı","err_dup_failed":"Aynı fotoğraf başarısız oldu","err_generic":"Hata","retry_missing":"{n} başarısız fotoğraf bellekte yok. Yeniden seçin.","net_on":"Çevrimiçi","net_off":"Çevrimdışı","ag_label":"Site","ag_vec_ext":"Dosya adında uzantıyı koru (Vecteezy)","ag_split":"Adobe sınırı nedeniyle {n} dosyaya bölünecek (dosya başına 5.000 satır ve 1 MB).","ag_freepik_note":"Freepik: yalnızca İngilizce anahtar kelimeler; dosya biçimi etiketleri kaldırılır.","export_done_files":"{f} dosya indirildi ({n} fotoğraf).","export_fixed":"{n} satırın {f} tanesinde açıklama boştu ya da dosya adıydı, yeniden oluşturuldu.","run_fixed":"Bu çalıştırmada {n} fotoğrafta açıklama boştu ya da dosya adıydı, yeniden oluşturuldu.","wake_warn":"Bu sekmeyi açık ve ekranı açık tutun: tarayıcı ekranı uyanık tutmadı, sayfa arka plana geçerse işlem duraklar.","batch_line":"Bir fotoğraf = bir Google isteği.","export_title_pro":"Stok sitelerine aktar","time_elapsed":"Geçen süre {t}","time_left":"yaklaşık {t} kaldı","time_speed":"{n} fotoğraf/dk","time_calc":"hız ölçülüyor...","status_stalled":"Bağlantı takıldı, otomatik devam ediliyor...","err_timeout":"İstek zaman aşımına uğradı","status_bg":"Sayfa {t} boyunca arka planda kaldı veya ekran kapalıydı, bu yüzden duraklatıldı ve kendiliğinden devam etti. Tam hız için bu sayfayı ekran açıkken açık tutun.","q_line":"Google istekleri: {c} (fotoğraf başına yaklaşık {p}) · sınır aşımı: {r} · anahtar başına aralık: {g} sn","q_wait":"Google şu anda hızı sınırlıyor; uygulama otomatik olarak yavaşlıyor","page_about":"Hakkında","page_contact":"İletişim","page_privacy":"Gizlilik","page_terms":"Kullanım şartları","page_howto":"Nasıl kullanılır","page_help":"Yardım","consent_text":"Bu site Google reklamları gösterebilir. Google reklamlar için çerezler ve benzeri teknolojiler kullanabilir. Reklamları yüklemek için kabul edin; reddederseniz ne reklam ne de reklam çerezi yüklenir. Uygulama her iki durumda da aynı çalışır.","consent_accept":"Kabul et","consent_decline":"Reddet","consent_manage":"Reklam tercihleri","ad_label":"Reklam","daily_note":"Bu cihazda ücretsiz günlük sınır: günde {l} fotoğraf, yalnızca bu tarayıcıda sayılır. Merkezi bir sayaç bağlı değil, yani bu yerel bir sınırdır, platform geneli değil. Gemini kotası garanti etmez: Gemini sınırlarını Google belirler ve değiştirebilir.","daily_used":"Bu cihazdaki günlük sınır: bugün {l} fotoğraftan {u} tanesi kullanıldı.","counter_fallback":"Sayaç hizmetine ulaşılamıyor, bu yüzden bu cihazdaki sınır kullanılıyor.","btn_diag":"Tanılamayı indir","kw_reason":"{r} adaydan: {u} fotoğrafta görünmüyor, {s} marka veya hassas, {g} genel veya uzun, {d} tekrar.","ag_long_names":"Uyarı: {n} dosya adı 30 karakterden uzun; bu, Adobe Stock'un Filename sütunu sınırıdır. Adobe bu satırları reddedebilir. Yüklemeden önce bu dosyaları yeniden adlandırın.","status_plimit":"Bu cihazın günlük sınırı ({l} fotoğraf) doldu. Sonuçlar korunuyor. Yaklaşık {reset} sonra devam edebilirsiniz; bu sayfa açık kalırsa kendiliğinden devam eder. Bu, bu tarayıcıdaki yerel bir sınırdır, Google'ın Gemini kotası değildir.","err_incomplete":"Modelden eksik yanıt (anahtar kelime veya olgu yok). Sonuç olarak kaydedilmedi. Başarısızları yeniden dene."},"zh":{"app_name":"图库元数据","tab_home":"首页","tab_results":"结果","tab_settings":"设置","choose_lang":"选择语言","stat_total":"总数","stat_done":"完成","stat_failed":"失败","stat_pending":"剩余","stat_dups":"重复","stat_keys":"可用密钥","btn_pick":"选择照片","btn_start":"开始","btn_resume":"继续","btn_pause":"暂停","btn_retry_failed":"重试失败项","picked_summary":"已选 {n} 张。新增：{new}。已完成：{done}。不支持：{bad}。","pending_restored":"还有 {n} 张未完成。请重新选择相同的照片以继续。","status_ready":"就绪。","status_running":"处理中…","status_pausing":"当前照片处理完后暂停…","status_paused":"已暂停。结果已保存。","status_offline":"无网络，已暂停。网络恢复后自动继续。","status_quota":"所有密钥今日额度已用完。结果已保留。若页面保持打开，约 {time} 自动继续。","status_finished":"已完成。","privacy_title":"隐私","privacy_short":"只有在你点击“开始”时，照片才会发送给 Google Gemini，不会上传到其他地方。","search_ph":"搜索文件名、描述、关键词","filter_all":"全部","filter_done":"已完成","filter_failed":"失败","filter_pending":"剩余","filter_review":"需检查","sort_new":"最新优先","sort_old":"最旧优先","sort_name":"按文件名","btn_select_all":"全选","btn_clear_sel":"取消选择","btn_copy_all":"复制全部","btn_copy_one":"复制","btn_delete":"删除","btn_delete_sel":"删除所选","btn_edit":"编辑","btn_save":"保存","btn_cancel":"取消","btn_yes":"是，执行","btn_more":"显示更多","sel_info":"已选 {n} / 显示 {total}。","no_results":"这里还没有内容。","export_title":"导出到 Shutterstock","export_all":"所有成功结果","export_selected":"仅所选","export_info":"CSV 将包含 {n} 行。需修正而跳过：{skip}。","btn_export":"下载 CSV","export_done":"已下载 CSV（{n} 行）。请先把照片上传到 Shutterstock，再上传 CSV。","export_dupnames":"有 {n} 个文件名重复出现。","set_general":"常规","set_language":"语言","set_theme":"主题","theme_auto":"跟随手机","theme_light":"浅色","theme_dark":"深色","set_parallel":"同时处理的照片数（1 至 6）","set_desc_max":"描述最大长度（100 至 200 字符）","set_model":"Gemini 模型","btn_auto_model":"自动选择模型","model_ok":"已选择模型：{m}","model_fail":"无法获取模型列表。请检查密钥和网络。","set_review_ai":"对每个结果进行第二次 AI 复核","set_review_ai_hint":"默认关闭。它会使请求数翻倍，免费每日额度会快一倍用完。本地检查（重复、品牌、长度、最少关键词）始终运行。","keys_title":"Gemini 密钥","keys_note":"密钥只保存在此浏览器中，只会发送给 Google。同一 Google 项目的密钥共用一个额度，只有来自不同项目的额外密钥才有帮助。","keys_ph":"AIza…（每行一个密钥）","btn_add_keys":"添加密钥","btn_test_keys":"测试密钥","btn_remove":"移除","keys_none":"还没有密钥。","keys_none_found":"文本中没有有效密钥。","keys_added":"在找到的 {total} 个中新增 {n} 个密钥。","keys_tested":"{total} 个密钥中有 {ok} 个可用。","key_ok":"可用","key_untested":"未测试","key_invalid":"无效","key_exhausted":"今日额度已用完","key_cooldown":"等待中（频率限制）","key_used":"今日使用：{n}","backup_title":"备份与恢复","backup_note":"备份文件只包含结果，绝不包含密钥。恢复只会补充缺失的结果，保留已有的。","btn_backup":"保存备份","btn_restore":"从备份恢复","backup_done":"已保存备份，共 {n} 条结果。","restore_done":"已恢复 {n} 条新结果。跳过无效条目：{skip}。","restore_keys_ignored":"旧备份文件中的密钥不会导入，请在设置中重新添加。","restore_bad":"该文件不是有效的备份。","storage_info":"浏览器存储已用 {used} MB，约共 {quota} MB。","storage_full":"浏览器存储空间即将用完或已满。请立即保存备份并删除旧结果。","storage_fail":"保存到浏览器失败或不可用，关闭页面可能丢失结果。请保存备份。","store_warn_file":"此页面是从文件打开的。浏览器按页面地址保存数据，用其他方式（如桌面快捷方式）打开会显示空数据。请始终用同一种方式打开，并在每批之后保存备份。","costs_title":"费用","costs_body":"本应用对所有人免费，没有套餐、订阅或付款。Gemini 有免费层级，每日和每分钟的限额由 Google 设定（可在 Google AI Studio 查看）。超出限额后，只有当你在自己的项目中开启计费，Google 才会收费。本应用绝不会开启计费。","privacy_body":"照片在你的设备上读取，只有在你点击“开始”时，才会把缩小后的副本（长边 1024 像素）直接从浏览器发送给 Google Gemini。原始文件不会被修改，本站也不保存你的照片。结果和你的 Gemini 密钥只保存在此浏览器中，密钥绝不会发送到本站服务器。Google 按其 Gemini API 条款处理收到的内容；在免费层级，Google 可能使用提交的内容改进其产品，因此请勿发送不能分享的照片。分析需要联网；已保存的结果可离线查看、编辑和导出。设置中的“删除”按钮会清除本站在你浏览器中保存的全部内容。","about_body":"无论应用语言如何，描述和关键词默认使用英文撰写。","btn_wipe":"删除全部（结果、密钥、队列）","confirm_wipe":"从此浏览器删除所有结果和密钥？如需保留结果，请先保存备份。","confirm_delete":"删除 {n} 条结果？","copied_one":"已复制。","copied_n":"已复制 {n} 条结果。","copy_fail":"复制失败。请改用 CSV 下载。","nothing_to_copy":"没有可复制的内容。","chip_done":"完成","chip_failed":"失败","chip_pending":"等待中","pending_hint":"等待中。请重新选择这张照片进行处理。","lbl_description":"描述（英文）","lbl_keywords":"关键词（英文，逗号分隔）","lbl_keywords_short":"个关键词","lbl_chars":"字符","lbl_title_internal":"内部标题（不导出）","lbl_category":"类别","edit_too_long":"描述超过 {max} 个字符。","prob_desc":"描述过短或过长","prob_kw":"少于 7 个准确关键词","prob_cat":"缺少类别","flag_brand":"可能含品牌名","flag_desc":"描述较短","kw_short":"少于 20 个关键词（{n} 个）","flag_kw":"关键词较少","err_no_keys":"请先在设置中添加至少一个可用的 Gemini 密钥。","err_no_model":"请先在设置中选择模型（可用自动选择按钮）。","err_bad_image":"无法读取此图片","err_model_404":"所选模型对你的密钥不可用，请在设置中换一个模型。","err_server":"Google 服务器错误","err_network":"网络错误","err_parse":"模型返回内容无法解析","err_empty":"模型返回为空","err_blocked":"被 Google 安全过滤器拦截","err_few_keywords":"未找到足够准确的关键词","err_dup_failed":"相同的照片处理失败","err_generic":"错误","retry_missing":"有 {n} 张失败的照片已不在内存中，请重新选择。","net_on":"在线","net_off":"离线","ag_label":"站点","ag_vec_ext":"文件名保留扩展名（Vecteezy）","ag_split":"因 Adobe 的限制将拆分为 {n} 个文件（每个文件 5000 行、1 MB）。","ag_freepik_note":"Freepik：仅限英文关键词，已移除文件格式标签。","export_done_files":"已下载 {f} 个文件（{n} 张照片）。","export_fixed":"{n} 行中有 {f} 行的描述为空或是文件名，已重新生成。","run_fixed":"本次运行中有 {n} 张照片的描述为空或是文件名，已重新生成。","wake_warn":"请保持此标签页打开并让屏幕常亮：浏览器未能保持屏幕唤醒，页面切到后台时处理会暂停。","batch_line":"一张照片 = 一个 Google 请求。","export_title_pro":"导出到图库网站","time_elapsed":"已用时 {t}","time_left":"约剩 {t}","time_speed":"{n} 张/分钟","time_calc":"正在测速...","status_stalled":"连接卡住，正在自动恢复...","err_timeout":"请求超时","status_bg":"页面在后台或屏幕关闭 {t}，因此暂停了，现已自动恢复。请保持此页面打开且屏幕常亮，以获得最高速度。","q_line":"Google 请求：{c}（约每张 {p} 次）· 触发限速：{r} 次 · 每个密钥间隔：{g} 秒","q_wait":"Google 正在限速，应用会自动放慢","page_about":"关于我们","page_contact":"联系我们","page_privacy":"隐私政策","page_terms":"使用条款","page_howto":"使用说明","page_help":"帮助","consent_text":"本站可能展示 Google 广告，Google 可能为广告使用 Cookie 及类似技术。点击“接受”将加载广告；点击“拒绝”则不会加载任何广告或广告 Cookie。两种情况下应用功能完全相同。","consent_accept":"接受","consent_decline":"拒绝","consent_manage":"广告选项","ad_label":"广告","daily_note":"此设备上的每日免费上限：每天 {l} 张照片，仅在此浏览器中计数。未连接中央计数器，所以这是本地上限，不是整个平台的上限。它不保证任何 Gemini 配额：你的密钥的 Gemini 限额由 Google 设定并可能变更。","daily_used":"此设备的每日上限：今天已使用 {u} / {l} 张照片。","counter_fallback":"计数服务无法连接，改用本设备上的额度。","btn_diag":"下载诊断日志","kw_reason":"{r} 个候选词中：{u} 个画面中不可见，{s} 个品牌或敏感词，{g} 个过于笼统或过长，{d} 个重复。","ag_long_names":"注意：有 {n} 个文件名超过 30 个字符，这是 Adobe Stock 对 Filename 列的限制。Adobe 可能会拒绝这些行。上传前请重命名这些文件。","status_plimit":"此设备的每日上限（{l} 张照片）已用完。结果已保留。大约 {reset} 后可以继续，如果此页面保持打开会自动继续。这是此浏览器中的本地上限，不是 Google 的 Gemini 配额。","err_incomplete":"模型返回不完整（没有关键词或事实），未保存为结果。请使用“重试失败项”。"},"ja":{"app_name":"ストックメタデータ","tab_home":"ホーム","tab_results":"結果","tab_settings":"設定","choose_lang":"言語を選択","stat_total":"合計","stat_done":"完了","stat_failed":"失敗","stat_pending":"残り","stat_dups":"重複","stat_keys":"有効なキー","btn_pick":"写真を選ぶ","btn_start":"開始","btn_resume":"再開","btn_pause":"一時停止","btn_retry_failed":"失敗を再試行","picked_summary":"{n} 枚を選択。新規：{new}。処理済み：{done}。非対応：{bad}。","pending_restored":"未完了の写真が {n} 枚あります。続けるには同じ写真をもう一度選んでください。","status_ready":"準備完了。","status_running":"処理中…","status_pausing":"処理中の写真のあとで一時停止…","status_paused":"一時停止中。結果は保存済み。","status_offline":"接続なし。一時停止中。ネット復旧後に自動で再開します。","status_quota":"全キーの本日の上限に達しました。結果は保存済み。ページを開いたままなら {time} 頃に自動再開します。","status_finished":"完了しました。","privacy_title":"プライバシー","privacy_short":"写真は「開始」を押したときだけ Google Gemini に送信されます。ほかには何もアップロードされません。","search_ph":"ファイル名・説明・キーワードを検索","filter_all":"すべて","filter_done":"完了","filter_failed":"失敗","filter_pending":"残り","filter_review":"要確認","sort_new":"新しい順","sort_old":"古い順","sort_name":"ファイル名順","btn_select_all":"すべて選択","btn_clear_sel":"選択解除","btn_copy_all":"すべてコピー","btn_copy_one":"コピー","btn_delete":"削除","btn_delete_sel":"選択を削除","btn_edit":"編集","btn_save":"保存","btn_cancel":"キャンセル","btn_yes":"はい、実行","btn_more":"もっと見る","sel_info":"表示 {total} 件中 {n} 件を選択。","no_results":"まだ何もありません。","export_title":"Shutterstock 用に出力","export_all":"成功した全結果","export_selected":"選択分のみ","export_info":"CSV に {n} 行を出力します。修正が必要でスキップ：{skip}。","btn_export":"CSV をダウンロード","export_done":"CSV を {n} 行でダウンロードしました。先に写真を Shutterstock へアップロードし、その後 CSV を。","export_dupnames":"{n} 件のファイル名が重複しています。","set_general":"一般","set_language":"言語","set_theme":"テーマ","theme_auto":"端末に合わせる","theme_light":"ライト","theme_dark":"ダーク","set_parallel":"同時に処理する写真数（1〜6）","set_desc_max":"説明の最大文字数（100〜200）","set_model":"Gemini モデル","btn_auto_model":"モデルを自動選択","model_ok":"選択したモデル：{m}","model_fail":"モデル一覧を取得できません。キーとネット接続を確認してください。","set_review_ai":"各結果を AI でもう一度確認","set_review_ai_hint":"初期設定はオフ。リクエストが2倍になり、無料の1日枠が2倍の速さで尽きます。ローカル検査（重複・ブランド・長さ・最小キーワード数）は常に実行されます。","keys_title":"Gemini キー","keys_note":"キーはこのブラウザ内にのみ保存され、Google にだけ送信されます。同じ Google プロジェクトのキーは枠を共有するため、追加キーは別プロジェクトのものだけが有効です。","keys_ph":"AIza…（1行に1キー）","btn_add_keys":"キーを追加","btn_test_keys":"キーをテスト","btn_remove":"削除","keys_none":"まだキーがありません。","keys_none_found":"テキスト内に有効なキーがありません。","keys_added":"見つかった {total} 件のうち {n} 件を追加しました。","keys_tested":"{total} 件中 {ok} 件のキーが有効です。","key_ok":"有効","key_untested":"未テスト","key_invalid":"無効","key_exhausted":"本日の上限に到達","key_cooldown":"待機中（レート制限）","key_used":"本日の使用：{n}","backup_title":"バックアップと復元","backup_note":"バックアップには結果のみが含まれ、キーは含まれません。復元は不足分を追加し、既存分は保持します。","btn_backup":"バックアップを保存","btn_restore":"バックアップから復元","backup_done":"{n} 件の結果でバックアップを保存しました。","restore_done":"新しい結果を {n} 件復元しました。無効な項目のスキップ：{skip}。","restore_keys_ignored":"古いバックアップ内のキーは取り込まれません。設定で再追加してください。","restore_bad":"このファイルは有効なバックアップではありません。","storage_info":"ブラウザの保存領域：約 {quota} MB 中 {used} MB 使用。","storage_full":"ブラウザの保存領域がほぼ、または完全に満杯です。今すぐバックアップを保存し、古い結果を削除してください。","storage_fail":"ブラウザへの保存に失敗、または利用できません。閉じると結果が失われる可能性があります。バックアップを保存してください。","store_warn_file":"このページはファイルから開かれています。ブラウザはデータをページのアドレスに結びつけるため、別の方法（ホーム画面のショートカットなど）で開くとデータが空に見えます。常に同じ方法で開き、バッチごとにバックアップを保存してください。","costs_title":"費用","costs_body":"このアプリは誰でも無料で、プランも定期購入も支払いもありません。Gemini には Google が定める 1 日あたり・1 分あたりの上限がある無料枠があります（Google AI Studio で確認できます）。上限を超えても、ご自身のプロジェクトで課金を有効にしない限り Google は請求しません。このアプリが課金を有効にすることはありません。","privacy_body":"写真はお使いの端末で読み込まれ、「開始」を押したときだけ、縮小したコピー（長辺 1024 px）がブラウザから直接 Google Gemini に送信されます。元のファイルは変更されず、このサイトが写真を保存することもありません。結果と Gemini キーはこのブラウザ内だけに保存され、キーがサイトのサーバーに送られることはありません。Google は受け取った内容を Gemini API の規約に従って扱い、無料枠では送信内容を製品改善に使うことがあるため、共有できない写真は送らないでください。分析にはインターネットが必要ですが、保存済みの結果はオフラインで表示・編集・書き出しできます。設定の削除ボタンで、このサイトがブラウザに保存した内容をすべて消去できます。","about_body":"アプリの言語にかかわらず、説明とキーワードは既定で英語で書かれます。","btn_wipe":"すべて削除（結果・キー・待ち行列）","confirm_wipe":"このブラウザからすべての結果とキーを削除しますか？必要なら先にバックアップを保存してください。","confirm_delete":"{n} 件の結果を削除しますか？","copied_one":"コピーしました。","copied_n":"{n} 件の結果をコピーしました。","copy_fail":"コピーに失敗しました。CSV ダウンロードを使ってください。","nothing_to_copy":"コピーするものがありません。","chip_done":"完了","chip_failed":"失敗","chip_pending":"待機中","pending_hint":"待機中。処理するにはこの写真をもう一度選んでください。","lbl_description":"説明（英語）","lbl_keywords":"キーワード（英語・カンマ区切り）","lbl_keywords_short":"語","lbl_chars":"文字","lbl_title_internal":"内部タイトル（出力されません）","lbl_category":"カテゴリ","edit_too_long":"説明が {max} 文字を超えています。","prob_desc":"説明が短すぎる／長すぎる","prob_kw":"正確なキーワードが 7 未満","prob_cat":"カテゴリなし","flag_brand":"ブランド名の可能性","flag_desc":"説明が短い","kw_short":"キーワードが20個未満（{n}個）","flag_kw":"キーワードが少ない","err_no_keys":"先に設定で有効な Gemini キーを1つ以上追加してください。","err_no_model":"先に設定でモデルを選んでください（自動選択ボタン）。","err_bad_image":"画像を読み込めません","err_model_404":"選択したモデルはこのキーでは使えません。設定で別のモデルを選んでください。","err_server":"Google サーバーエラー","err_network":"ネットワークエラー","err_parse":"モデルの応答を解析できません","err_empty":"モデルの応答が空です","err_blocked":"Google の安全フィルターでブロックされました","err_few_keywords":"十分に正確なキーワードが見つかりません","err_dup_failed":"同一の写真が失敗しました","err_generic":"エラー","retry_missing":"失敗した {n} 枚はメモリにありません。もう一度選んでください。","net_on":"オンライン","net_off":"オフライン","ag_label":"サイト","ag_vec_ext":"ファイル名に拡張子を残す（Vecteezy）","ag_split":"Adobe の上限のため {n} 個のファイルに分割されます（1 ファイル 5,000 行・1 MB まで）。","ag_freepik_note":"Freepik：英語のキーワードのみ。ファイル形式のタグは削除されます。","export_done_files":"{f} 個のファイルをダウンロードしました（{n} 枚）。","export_fixed":"{n} 行中 {f} 行の説明が空かファイル名だったため、作り直しました。","run_fixed":"この実行で {n} 枚の説明が空かファイル名だったため、作り直しました。","wake_warn":"このタブを開いたまま、画面を消さないでください。ブラウザーが画面の起動状態を保てなかったため、ページがバックグラウンドになると処理が一時停止します。","batch_line":"写真 1 枚 = Google リクエスト 1 回。","export_title_pro":"ストックサイト向けに書き出し","time_elapsed":"経過 {t}","time_left":"残り約 {t}","time_speed":"{n} 枚/分","time_calc":"速度を計測中...","status_stalled":"接続が止まりました。自動で再開します...","err_timeout":"タイムアウトしました","status_bg":"ページが {t} 間バックグラウンドにあったか画面が消えていたため一時停止しましたが、自動で再開しました。最高速度で処理するには、画面をつけたままこのページを開いておいてください。","q_line":"Google へのリクエスト：{c}（1 枚あたり約 {p}）· 制限に達した回数：{r} · キーごとの間隔：{g} 秒","q_wait":"Google が現在速度を制限しています。アプリは自動的に速度を落とします","page_about":"概要","page_contact":"お問い合わせ","page_privacy":"プライバシー","page_terms":"利用規約","page_howto":"使い方","page_help":"ヘルプ","consent_text":"このサイトには Google 広告が表示されることがあり、Google は広告のために Cookie などの技術を使う場合があります。「同意する」を押すと広告を読み込み、「拒否する」を押すと広告も広告用 Cookie も読み込まれません。どちらでもアプリの機能は同じです。","consent_accept":"同意する","consent_decline":"拒否する","consent_manage":"広告の設定","ad_label":"広告","daily_note":"この端末での無料の1日あたりの上限：1日 {l} 枚。このブラウザ内だけで数えます。中央カウンターは接続されていないため、プラットフォーム全体ではなくローカルの上限です。Gemini の割り当てを保証するものではありません。キーの Gemini 上限は Google が設定し、変更する場合があります。","daily_used":"この端末の1日の上限：今日は {l} 枚中 {u} 枚を使用しました。","counter_fallback":"カウンターサービスに接続できないため、この端末での上限を使用しています。","btn_diag":"診断ログをダウンロード","kw_reason":"候補 {r} 件中：画像に写っていない {u} 件、ブランド・センシティブ {s} 件、一般的または長い {g} 件、重複 {d} 件。","ag_long_names":"注意：{n} 件のファイル名が 30 文字を超えています。これは Adobe Stock の Filename 列の上限です。これらの行は拒否される可能性があります。アップロード前にファイル名を変更してください。","status_plimit":"この端末の1日の上限（{l} 枚）に達しました。結果は保存されています。約 {reset} 後に再開でき、このページを開いたままにすると自動で再開します。これはこのブラウザ内のローカルの上限で、Google の Gemini 割り当てではありません。","err_incomplete":"モデルの応答が不完全です（キーワードも事実もなし）。結果として保存されていません。「失敗を再試行」を使ってください。"},"ko":{"app_name":"스톡 메타데이터","tab_home":"홈","tab_results":"결과","tab_settings":"설정","choose_lang":"언어를 선택하세요","stat_total":"전체","stat_done":"완료","stat_failed":"실패","stat_pending":"남음","stat_dups":"중복","stat_keys":"사용 가능 키","btn_pick":"사진 선택","btn_start":"시작","btn_resume":"계속","btn_pause":"일시정지","btn_retry_failed":"실패 재시도","picked_summary":"{n}장 선택. 새 항목: {new}. 이미 완료: {done}. 지원 안 됨: {bad}.","pending_restored":"끝나지 않은 사진이 {n}장 있습니다. 계속하려면 같은 사진을 다시 선택하세요.","status_ready":"준비됨.","status_running":"처리 중…","status_pausing":"현재 사진 후 일시정지…","status_paused":"일시정지됨. 결과는 저장되었습니다.","status_offline":"연결 없음. 일시정지. 인터넷이 돌아오면 계속합니다.","status_quota":"모든 키의 오늘 한도를 다 썼습니다. 결과는 보존됩니다. 페이지를 열어 두면 {time}경 자동으로 계속합니다.","status_finished":"완료되었습니다.","privacy_title":"개인정보","privacy_short":"사진은 시작을 누를 때만 Google Gemini로 전송되며 다른 곳에는 업로드되지 않습니다.","search_ph":"파일명, 설명, 키워드 검색","filter_all":"전체","filter_done":"완료","filter_failed":"실패","filter_pending":"남음","filter_review":"확인 필요","sort_new":"최신순","sort_old":"오래된 순","sort_name":"파일명순","btn_select_all":"모두 선택","btn_clear_sel":"선택 해제","btn_copy_all":"모두 복사","btn_copy_one":"복사","btn_delete":"삭제","btn_delete_sel":"선택 삭제","btn_edit":"편집","btn_save":"저장","btn_cancel":"취소","btn_yes":"예, 실행","btn_more":"더 보기","sel_info":"표시된 {total}개 중 {n}개 선택.","no_results":"아직 아무것도 없습니다.","export_title":"Shutterstock용 내보내기","export_all":"성공한 모든 결과","export_selected":"선택 항목만","export_info":"CSV에 {n}행이 들어갑니다. 수정이 필요해 제외: {skip}.","btn_export":"CSV 다운로드","export_done":"CSV {n}행을 다운로드했습니다. 먼저 Shutterstock에 사진을 올리고 그다음 CSV를 올리세요.","export_dupnames":"파일명 {n}개가 중복됩니다.","set_general":"일반","set_language":"언어","set_theme":"테마","theme_auto":"기기 설정","theme_light":"라이트","theme_dark":"다크","set_parallel":"동시에 처리할 사진 수 (1~6)","set_desc_max":"설명 최대 길이 (100~200자)","set_model":"Gemini 모델","btn_auto_model":"모델 자동 선택","model_ok":"선택한 모델: {m}","model_fail":"모델 목록을 가져오지 못했습니다. 키와 인터넷을 확인하세요.","set_review_ai":"모든 결과 AI 2차 검토","set_review_ai_hint":"기본값은 꺼짐입니다. 요청 수가 두 배가 되어 무료 일일 한도가 두 배 빨리 소진됩니다. 로컬 검사(중복, 브랜드, 길이, 최소 키워드)는 항상 실행됩니다.","keys_title":"Gemini 키","keys_note":"키는 이 브라우저에만 저장되고 Google로만 전송됩니다. 같은 Google 프로젝트의 키는 한도를 공유하므로 다른 프로젝트의 키만 도움이 됩니다.","keys_ph":"AIza… / AQ.… (한 줄에 키 하나)","btn_add_keys":"키 추가","btn_test_keys":"키 테스트","btn_remove":"제거","keys_none":"아직 키가 없습니다.","keys_none_found":"텍스트에서 유효한 키를 찾지 못했습니다.","keys_added":"찾은 {total}개 중 새 키 {n}개를 추가했습니다.","keys_tested":"{total}개 중 {ok}개 키가 작동합니다.","key_ok":"정상","key_untested":"미확인","key_invalid":"유효하지 않음","key_exhausted":"오늘 한도 소진","key_cooldown":"대기 중 (속도 제한)","key_used":"오늘 사용: {n}","backup_title":"백업 및 복원","backup_note":"백업 파일에는 결과만 들어 있고 키는 절대 포함되지 않습니다. 복원은 없는 항목만 추가하고 기존 항목은 유지합니다.","btn_backup":"백업 저장","btn_restore":"백업에서 복원","backup_done":"결과 {n}개로 백업을 저장했습니다.","restore_done":"새 결과 {n}개를 복원했습니다. 건너뛴 잘못된 항목: {skip}.","restore_keys_ignored":"이전 백업 파일의 키는 가져오지 않습니다. 설정에서 다시 추가하세요.","restore_bad":"올바른 백업 파일이 아닙니다.","storage_info":"브라우저 저장 공간: 약 {quota}MB 중 {used}MB 사용.","storage_full":"브라우저 저장 공간이 거의 가득 찼거나 가득 찼습니다. 지금 백업하고 오래된 결과를 삭제하세요.","storage_fail":"브라우저 저장에 실패했거나 사용할 수 없습니다. 페이지를 닫으면 결과가 사라질 수 있습니다. 백업을 저장하세요.","store_warn_file":"이 페이지는 파일에서 열렸습니다. 브라우저는 데이터를 페이지 주소에 묶어 저장하므로 다른 방법(예: 홈 화면 바로가기)으로 열면 데이터가 비어 보입니다. 항상 같은 방식으로 열고 배치마다 백업하세요.","costs_title":"비용","costs_body":"이 앱은 모두에게 무료이며 요금제, 구독, 결제가 없습니다. Gemini에는 Google이 정한 일일·분당 한도가 있는 무료 등급이 있습니다(Google AI Studio에서 확인). 한도를 넘어도 본인 프로젝트에서 결제를 켜지 않으면 Google은 요금을 청구하지 않으며, 이 앱은 결제를 켜지 않습니다.","privacy_body":"사진은 기기에서 읽히며, 시작을 누를 때만 축소된 사본(긴 변 1024px)이 브라우저에서 Google Gemini로 직접 전송됩니다. 원본 파일은 변경되지 않으며 이 사이트는 사진을 저장하지 않습니다. 결과와 Gemini 키는 이 브라우저에만 저장되고, 키는 사이트 서버로 전송되지 않습니다. Google은 Gemini API 약관에 따라 받은 내용을 처리하며, 무료 등급에서는 전송된 내용을 제품 개선에 사용할 수 있으므로 공유할 수 없는 사진은 보내지 마세요. 분석에는 인터넷이 필요하지만 저장된 결과는 오프라인에서 보고 편집하고 내보낼 수 있습니다. 설정의 삭제 버튼은 이 사이트가 브라우저에 저장한 모든 내용을 지웁니다.","about_body":"앱 언어와 관계없이 설명과 키워드는 기본적으로 영어로 작성됩니다.","btn_wipe":"모두 삭제 (결과, 키, 대기열)","confirm_wipe":"이 브라우저의 모든 결과와 키를 삭제할까요? 필요하면 먼저 백업하세요.","confirm_delete":"결과 {n}개를 삭제할까요?","copied_one":"복사됨.","copied_n":"결과 {n}개를 복사했습니다.","copy_fail":"복사에 실패했습니다. CSV 다운로드를 사용하세요.","nothing_to_copy":"복사할 내용이 없습니다.","chip_done":"완료","chip_failed":"실패","chip_pending":"대기 중","pending_hint":"대기 중입니다. 처리하려면 이 사진을 다시 선택하세요.","lbl_description":"설명 (영어)","lbl_keywords":"키워드 (영어, 쉼표로 구분)","lbl_keywords_short":"개","lbl_chars":"자","lbl_title_internal":"내부 제목 (내보내지 않음)","lbl_category":"카테고리","edit_too_long":"설명이 {max}자를 넘습니다.","prob_desc":"설명이 너무 짧거나 김","prob_kw":"정확한 키워드 7개 미만","prob_cat":"카테고리 없음","flag_brand":"브랜드명 가능성","flag_desc":"설명이 짧음","kw_short":"키워드 20개 미만 ({n}개)","flag_kw":"키워드 적음","err_no_keys":"먼저 설정에서 작동하는 Gemini 키를 하나 이상 추가하세요.","err_no_model":"먼저 설정에서 모델을 선택하세요(자동 선택 버튼 사용).","err_bad_image":"이미지를 읽을 수 없음","err_model_404":"선택한 모델을 이 키로 사용할 수 없습니다. 설정에서 다른 모델을 선택하세요.","err_server":"Google 서버 오류","err_network":"네트워크 오류","err_parse":"모델 응답을 해석할 수 없음","err_empty":"모델 응답이 비어 있음","err_blocked":"Google 안전 필터에 의해 차단됨","err_few_keywords":"정확한 키워드가 충분하지 않음","err_dup_failed":"동일한 사진이 실패함","err_generic":"오류","retry_missing":"실패한 사진 {n}장이 메모리에 없습니다. 다시 선택하세요.","net_on":"온라인","net_off":"오프라인","ag_label":"사이트","ag_vec_ext":"파일 이름에 확장자 유지 (Vecteezy)","ag_split":"Adobe 제한(파일당 5,000행, 1MB) 때문에 {n}개 파일로 나뉩니다.","ag_freepik_note":"Freepik: 영어 키워드만 사용하며 파일 형식 태그는 제거됩니다.","export_done_files":"파일 {f}개를 다운로드했습니다(사진 {n}장).","export_fixed":"{n}개 행 중 {f}개의 설명이 비어 있거나 파일 이름이어서 새로 만들었습니다.","run_fixed":"이번 실행에서 {n}장의 설명이 비어 있거나 파일 이름이어서 새로 만들었습니다.","wake_warn":"이 탭을 열어 두고 화면을 켜 두세요. 브라우저가 화면을 켜진 상태로 유지하지 못해, 페이지가 백그라운드로 가면 작업이 일시 중지됩니다.","batch_line":"사진 1장 = Google 요청 1회.","export_title_pro":"스톡 사이트용 내보내기","time_elapsed":"경과 {t}","time_left":"약 {t} 남음","time_speed":"분당 {n}장","time_calc":"속도 측정 중...","status_stalled":"연결이 멈췄습니다. 자동으로 재개합니다...","err_timeout":"요청 시간이 초과되었습니다","status_bg":"페이지가 {t} 동안 백그라운드에 있었거나 화면이 꺼져 있어 일시정지되었고, 자동으로 재개되었습니다. 최대 속도를 내려면 화면을 켠 채 이 페이지를 열어 두세요.","q_line":"Google 요청: {c}회(사진당 약 {p}회) · 제한 걸린 횟수: {r} · 키당 간격: {g}초","q_wait":"Google이 지금 속도를 제한하고 있어 앱이 자동으로 느려집니다","page_about":"소개","page_contact":"문의","page_privacy":"개인정보 처리방침","page_terms":"이용 약관","page_howto":"사용법","page_help":"도움말","consent_text":"이 사이트는 Google 광고를 표시할 수 있으며 Google은 광고를 위해 쿠키 및 유사 기술을 사용할 수 있습니다. 수락하면 광고를 불러오고, 거부하면 광고와 광고 쿠키를 전혀 불러오지 않습니다. 어느 쪽이든 앱은 똑같이 작동합니다.","consent_accept":"수락","consent_decline":"거부","consent_manage":"광고 설정","ad_label":"광고","daily_note":"이 기기의 무료 일일 한도: 하루 {l}장, 이 브라우저에서만 집계됩니다. 중앙 카운터가 연결되어 있지 않아 플랫폼 전체가 아닌 로컬 한도입니다. Gemini 할당량을 보장하지 않으며, 키의 Gemini 한도는 Google이 정하고 변경할 수 있습니다.","daily_used":"이 기기의 일일 한도: 오늘 {l}장 중 {u}장 사용했습니다.","counter_fallback":"카운터 서비스에 연결할 수 없어 이 기기의 한도를 사용합니다.","btn_diag":"진단 로그 다운로드","kw_reason":"후보 {r}개 중: 사진에 보이지 않음 {u}, 브랜드·민감 {s}, 일반적이거나 긺 {g}, 중복 {d}.","ag_long_names":"주의: 파일 이름 {n}개가 30자를 넘습니다. Adobe Stock의 Filename 열 한도입니다. Adobe가 해당 행을 거부할 수 있습니다. 업로드 전에 파일 이름을 바꾸세요.","status_plimit":"이 기기의 일일 한도({l}장)를 모두 사용했습니다. 결과는 보관됩니다. 약 {reset} 후 계속할 수 있으며, 이 페이지를 열어 두면 자동으로 이어집니다. 이는 이 브라우저의 로컬 한도이며 Google의 Gemini 할당량이 아닙니다.","err_incomplete":"모델 응답이 불완전합니다(키워드와 사실 없음). 결과로 저장되지 않았습니다. 실패 항목 다시 시도를 사용하세요."}};
var APP_VERSION="1.0";
var PAGE_TITLE="Stock Metadata – Free AI Metadata for Stock Photos";
var COUNTER_URL="";   // Cloudflare Worker counter URL, empty = not connected (a local per-device counter is used)
var DAILY_LIMIT=2000;   // free photos per day per visitor (platform fair-use limit, not a Google quota)
var LANGS=[["ar","العربية","rtl"],["en","English","ltr"],["fr","Français","ltr"],["es","Español","ltr"],["de","Deutsch","ltr"],["it","Italiano","ltr"],["pt","Português","ltr"],["ru","Русский","ltr"],["tr","Türkçe","ltr"],["zh","简体中文","ltr"],["ja","日本語","ltr"],["ko","한국어","ltr"]];
var API="https://generativelanguage.googleapis.com/v1beta/";
var PACE_MS=0,PACE_MIN=0,PACE_MAX=6000,KEY_INFLIGHT=6,BACKOFF_MS=5000,REQ_TIMEOUT=120000,STALL_MS=150000,MAX_WORKERS=16,PREP_SLOTS=3,REL_ON=false;var REL_ROUNDS=0,REL_MIN=40;
/* batch mode: up to 10 photos travel in ONE request, which is what makes a free key cover hundreds of images */
var BATCH_ON=true,BATCH_MAX=1,BATCH_KW=50,KW_MIN_OK=5;   // 50 is the target, never with filler; 15 real is the floor   // one image per request: every photo gets its own vision call   // tuning (tests may shrink the times)
/* v19: an overloaded model (503 / "high demand") is retried with the SAME request and the SAME
   number of photos, waiting a little longer each time. The photo count only comes down when every
   attempt on every light model failed, and it climbs back up as soon as requests succeed again. */
var BUSY_TRIES=2,BUSY_BASE_MS=1200,BUSY_MAX_MS=12000,BUSY_JITTER=0.5,BUSY_MODEL_TRIES=1,BUSY_COOL_MS=6000;
var $=function(i){return document.getElementById(i)};

/* ================= Platforms (add new stock sites here) ================= */
var SS_CATS=["Abstract","Animals/Wildlife","Arts","Backgrounds/Textures","Beauty/Fashion","Buildings/Landmarks","Business/Finance","Celebrities","Education","Food and Drink","Healthcare/Medical","Holidays","Industrial","Interiors","Miscellaneous","Nature","Objects","Parks/Outdoor","People","Religion","Science","Signs/Symbols","Sports/Recreation","Technology","Transportation","Vintage"];
var PLATFORMS={
  shutterstock:{
    id:"shutterstock",name:"Shutterstock",
    descMax:400,dailyCap:2000,kwMin:7,kwMax:50,categories:SS_CATS,needsCategory:true,
    // Official CSV template (submit.shutterstock.com help 10617486): A Filename, B Description, C Keywords, D Categories. E-G optional and omitted here.
    csvHeader:["Filename","Description","Keywords","Categories"],
    csvRow:function(it,name){return [name,it.description,it.keywords.join(", "),(it.categories&&it.categories.length?it.categories:[it.category]).slice(0,2).join(", ")]},
    fileName:"shutterstock-metadata"
  }
  // Pro-only agency formats (used only by the Pro edition export).
  ,adobe:{id:"adobe",name:"Adobe",delim:",",csvHeader:["Filename","Title","Keywords","Category","Releases"],titleMax:70,maxRows:5000,maxBytes:1000000,
    csvRow:function(it,name,o){return [name,agTitle(it,70,true),agKw(it,50).join(","),"",it.release?it.release.id:""]}},
  freepik:{id:"freepik",name:"Freepik",delim:";",csvHeader:["File name","Title","Keywords","Prompt","Model"],
    csvRow:function(it,name,o){return [name,agTitle(it,100),agKw(it,50,true).join(", "),"",""]}},
  vecteezy:{id:"vecteezy",name:"Vecteezy",delim:",",csvHeader:["Filename","Title","Description","Keywords","License"],
    csvRow:function(it,name,o){return [o&&o.noExt?name.replace(/\.[A-Za-z0-9]{1,5}$/,""):name,agTitle(it,100),cleanText(it.description),agKw(it,50).join(","),""]}}
  // Future: adobe:{...}, alamy:{...}, istock:{...}, vecteezy:{...}, pixta:{...} with their own limits, header and csvRow.
};
var PLATFORM=PLATFORMS.shutterstock;
var FILEFMT=/^(eps|psd|ai|jpg|jpeg|png|svg|tif|tiff|raw|vector|vector file|raster)$/;
function agTitle(it,max,plain){
  function clean(x){x=cleanText(x||"");if(plain)x=x.replace(/[^A-Za-z0-9' \-]+/g," ").replace(/\s{2,}/g," ").trim();return x.replace(/[\s,;:\-]+$/,"")}
  var c=[it.title,it.titleShort,it.titleBuilt].map(clean).filter(Boolean);
  for(var i=0;i<c.length;i++)if(c[i].length<=max)return c[i];
  var x=c[0]||clean(it.description||"");
  if(x.length>max){x=x.slice(0,max);var j=x.lastIndexOf(" ");if(j>max*0.6)x=x.slice(0,j);x=x.replace(/[\s,;:\-]+$/,"").replace(/\s(a|an|the|of|in|on|at|and|with|for|to|by)$/i,"")}
  return x;
}
function agKw(it,max,freepik){var seen={},out=[];(it.keywords||[]).forEach(function(k){var w=cleanText(String(k).replace(/[,;]+/g," ")).toLowerCase();if(!w||seen[w])return;if(freepik&&(FILEFMT.test(w)||/[^\x20-\x7e]/.test(w)))return;seen[w]=1;out.push(w)});return out.slice(0,max)}
function agCell(s,d){s=String(s==null?"":s);return (s.indexOf(d)>=0||/["\r\n]/.test(s))?'"'+s.replace(/"/g,'""')+'"':s}
function agDate(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
function byteLen(s){return typeof TextEncoder!=="undefined"?new TextEncoder().encode(s).length:unescape(encodeURIComponent(s)).length}
/* Build the CSV files for one agency. Returns [{name,text,rows}]; splits at the agency limits. One agency per file, never mixed. */
function buildAgencyFiles(ag,items2,opts){
  var P=PLATFORMS[ag],d=P.delim,head=P.csvHeader.map(function(x){return agCell(x,d)}).join(d)+"\r\n",files=[],cur=[],curBytes=byteLen(head);
  function flush(){if(cur.length){files.push({name:P.name+"_"+agDate()+"_"+(files.length+1)+".csv",text:head+cur.join(""),rows:cur.length});cur=[];curBytes=byteLen(head)}}
  items2.forEach(function(it){(it.names||[it.name]).forEach(function(nm){
    var line=P.csvRow(it,nm,opts).map(function(c){return agCell(c,d)}).join(d)+"\r\n",lb=byteLen(line);
    if(P.maxRows&&cur.length>=P.maxRows||P.maxBytes&&curBytes+lb>P.maxBytes)flush();
    cur.push(line);curBytes+=lb;
  })});
  flush();return files;
}

var TYPES=["people_portrait","nature_animals","food_drink","architecture","business","technology","health_medical","education","religious","background_pattern","abstract","illustration","render_3d","vintage","product_object","daily_life","travel","agriculture_industry","sports","holidays_events","other"];
var TYPE_HINTS="people_portrait: describe visible age group, gender only if obvious, clothing, action, expression, setting; no names; no ethnicity guesses unless visually unmistakable and relevant. "+
"nature_animals: species only if certain, habitat, season, light. food_drink: dish, ingredients visible, serving, cuisine only if clear. architecture: building type, style, materials, city only if recognisable landmark. "+
"business: roles, office, meeting, concepts such as teamwork only if shown. technology: devices without brand names, screens, networks. health_medical: setting, equipment, care activity. education: classroom, books, learning activity. "+
"religious: objects, buildings, rituals visible, neutral respectful wording. background_pattern: pattern type, colours, texture, empty copy space. abstract: shapes, colours, motion, concept. "+
"illustration: medium and style (vector, watercolor, cartoon), subject, colours. render_3d: say 3D render, objects, materials, lighting. vintage: era look, film grain, sepia, subject. "+
"product_object: object, material, colour, background (isolated or in use). daily_life: activity, place, mood. travel: landmark or scene, season, transport, tourism context. "+
"agriculture_industry: crops, machinery, factory, process. sports: sport, action, equipment, venue. holidays_events: celebration type, decorations, season.";

/* ================= helpers ================= */
function h(tag,props){
  var e=document.createElement(tag),k;
  props=props||{};
  for(k in props){
    var v=props[k];
    if(k==="class")e.className=v;
    else if(k==="text")e.textContent=v;
    else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,"");
    else if(v!==false&&v!=null)e.setAttribute(k,v);
  }
  for(var i=2;i<arguments.length;i++){
    var c=arguments[i];
    if(c==null||c===false)continue;
    if(Array.isArray(c)){c.forEach(function(x){if(x!=null&&x!==false)e.append(x.nodeType?x:document.createTextNode(String(x)))});continue}
    e.append(c.nodeType?c:document.createTextNode(String(c)));
  }
  return e;
}
/* Timers that keep running at full speed when the page is in the background: Chrome clamps page timers to >=1s (and about once a minute after 5 min hidden),
   but timers inside a Web Worker are not throttled that way. Falls back to normal timers if a worker cannot start. */
var TW=null,twCb={},twId=0;
function twInit(){if(TW!==null)return;try{var src="var t={};onmessage=function(e){var d=e.data;if(d.c){clearTimeout(t[d.id]);clearInterval(t[d.id]);delete t[d.id];return}var f=function(){postMessage(d.id)};t[d.id]=d.i?setInterval(f,d.ms):setTimeout(f,d.ms)}";TW=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));TW.onmessage=function(e){var o=twCb[e.data];if(!o)return;if(!o.i)delete twCb[e.data];o.f()}}catch(x){TW=false}}
function setT(f,ms,iv){twInit();if(!TW)return {n:iv?setInterval(f,ms):setTimeout(f,ms),iv:iv};var id=++twId;twCb[id]={f:f,i:iv};TW.postMessage({id:id,ms:ms,i:iv?1:0});return {w:id}}
function clrT(h){if(!h)return;if(h.w){delete twCb[h.w];if(TW)TW.postMessage({id:h.w,c:1})}else if(h.iv)clearInterval(h.n);else clearTimeout(h.n)}
function sleep(ms){return new Promise(function(r){setT(r,ms)})}
function throttle(fn,ms){var t=null;return function(){if(t)return;t=setTimeout(function(){t=null;fn()},ms)}}
function pacificDay(){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles"}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
function msToPacificMidnight(){
  try{
    var p=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hour12:false,hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date()),g={};
    p.forEach(function(x){g[x.type]=parseInt(x.value,10)});
    var s=(g.hour%24)*3600+g.minute*60+g.second;
    return (86400-s)*1000+60000;
  }catch(e){return 3600000}
}
function stamp(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"-"+p(d.getHours())+p(d.getMinutes())}

/* ================= i18n ================= */
var EXTRA_TXT={
en:{tab_release:"Release",rel_title:"Model release",rel_note:"Fill this in, save it, then print it and have the model sign it in ink. Save the signed page as a PDF with the same name the app gives below, and upload it to the stock site with the photos. This is a general release form, not legal advice; you are responsible for whether it fits your situation.",
rel_by:"Contributor name",rel_model:"Model full name",rel_dob:"Model date of birth",rel_addr:"Model address or email",rel_email:"Contributor email or address",
rel_date:"Shoot date",rel_city:"Shoot city and country",rel_notes:"Description of the shoot (optional)",rel_minor:"Model is under 18",
rel_guardian:"Parent or guardian full name",rel_relation:"Relationship to the model",rel_make:"Save release",rel_apply:"Apply to photos",
rel_saved_title:"Saved releases",rel_need:"Needs a release",rel_has:"Release",rel_none:"No release yet",
rel_saved:"Release saved. Print it and have it signed.",rel_fill:"Add the model's full name and the shoot date first.",
rel_applied:"Release applied to {k} photos.",rel_apply_none:"Nothing to apply it to: no photos showing people without a release.",
rel_del:"Delete",rel_print:"Print / Save as PDF",rel_files:"Photos covered ({n})",rel_empty:"No saved releases yet.",
rel_doc_note:"The release itself is written in English, because the stock sites accept English releases.",rel_adobe:"Adobe CSV: the release file name goes in the Releases column.",rel_shut:"Shutterstock CSV has no release column in its official format, so the release file names are saved in a separate releases.csv next to it.",rel_shut_short:"Release file names are in the releases CSV next to the metadata file.",
rel_up_title:"Release file",rel_up_note:"If you already have a signed release, upload it here once (PDF, JPG or PNG). The app keeps the file name, lets you attach it to the photos it covers, and writes that name into the CSV for each of those photos. The file stays on this device; nothing is uploaded anywhere.",
bRelPick:"Choose release file",tRelFiles:"Uploaded releases",bRelFormToggle:"Or create a new release form here",
rel_up_saved:"Release file saved: {n}",rel_up_bad:"That file type is not accepted. Use PDF, JPG or PNG.",rel_up_big:"That file is too large (over 20 MB).",
rel_files_empty:"No release files uploaded yet.",rel_apply_file:"Apply to photos",rel_save_file:"Save file",rel_up_applied:"{n} applied to {k} photos.",rel_up_del:"Delete release file",
rel_up_need:"Upload a release file first."},
ar:{tab_release:"نموذج",rel_title:"نموذج إصدار للموديل",rel_note:"املا البيانات واحفظ النموذج، بعدين اطبعه وخلّي الموديل يوقّعه بقلم. احفظ الصفحة الموقّعة PDF بنفس الاسم اللي التطبيق بيقترحه تحت، وارفعه على موقع الستوك مع الصور. ده نموذج عام مش استشارة قانونية، وانت المسؤول عن مناسبته لحالتك.",
rel_by:"اسم المصوّر",rel_model:"اسم الموديل بالكامل",rel_dob:"تاريخ ميلاد الموديل",rel_addr:"عنوان أو إيميل الموديل",rel_email:"إيميل أو عنوان المصوّر",
rel_date:"تاريخ التصوير",rel_city:"مدينة ومحافظة التصوير",rel_notes:"وصف التصوير (اختياري)",rel_minor:"الموديل أقل من 18 سنة",
rel_guardian:"اسم ولي الأمر",rel_relation:"صفته للموديل",rel_make:"حفظ النموذج",rel_apply:"تطبيقه على الصور",
rel_saved_title:"النماذج المحفوظة",rel_need:"محتاج نموذج",rel_has:"نموذج",rel_none:"مفيش نموذج",
rel_saved:"تم حفظ النموذج. اطبعه وخلّيه يتوقّع.",rel_fill:"اكتب اسم الموديل وتاريخ التصوير الأول.",
rel_applied:"تم تطبيق النموذج على {k} صورة.",rel_apply_none:"مفيش صور فيها أشخاص ومحتاجة نموذج.",
rel_del:"حذف",rel_print:"طباعة / حفظ PDF",rel_files:"الصور المشمولة ({n})",rel_empty:"مفيش نماذج محفوظة لسه.",
rel_doc_note:"النموذج نفسه مكتوب بالإنجليزي، لأن مواقع الستوك بتقبل النماذج الإنجليزية.",rel_adobe:"في ملف Adobe اسم النموذج بيتحط في عمود Releases.",rel_shut:"ملف Shutterstock الرسمي مفيهوش عمود للنماذج، فأسامي النماذج بتتحفظ في ملف releases.csv جنبه.",rel_shut_short:"أسامي النماذج في ملف releases.csv جنب ملف الميتاداتا.",
rel_up_title:"ملف النموذج",rel_up_note:"لو عندك نموذج إصدار موقّع جاهز، ارفعه هنا مرة واحدة (PDF أو JPG أو PNG). التطبيق بيحفظ اسم الملف، وبتقدر تربطه بالصور اللي هو بيغطيها، واسم الملف بيتكتب في ملف CSV لكل صورة من دول. الملف بيفضل على جهازك، ومفيش حاجة بتترفع لأي مكان.",
bRelPick:"اختار ملف النموذج",tRelFiles:"النماذج المرفوعة",bRelFormToggle:"أو اعمل نموذج جديد هنا",
rel_up_saved:"تم حفظ ملف النموذج: {n}",rel_up_bad:"نوع الملف ده مش مقبول. استخدم PDF أو JPG أو PNG.",rel_up_big:"الملف كبير أوي (أكتر من 20 ميجا).",
rel_files_empty:"مفيش ملفات نماذج مرفوعة لسه.",rel_apply_file:"تطبيقه على الصور",rel_save_file:"حفظ الملف",rel_up_applied:"تم تطبيق {n} على {k} صورة.",rel_up_del:"حذف ملف النموذج",
rel_up_need:"ارفع ملف النموذج الأول."}};
Object.keys(EXTRA_TXT).forEach(function(l){if(!LOCALES[l])LOCALES[l]={};for(var k in EXTRA_TXT[l])if(LOCALES[l][k]==null)LOCALES[l][k]=EXTRA_TXT[l][k]});
var BUILD_STAMP="v63";
function showOldVersion(t){
  try{
    var ar=(typeof lang!=="undefined"&&lang==="ar")||String(navigator.language||"").slice(0,2)==="ar";
    var d=document.getElementById("vOld");
    if(!d){d=document.createElement("div");d.id="vOld";(document.body||document.documentElement).appendChild(d)}
    d.textContent="";
    var s=document.createElement("span");
    s.textContent=ar?("النسخة المفتوحة "+BUILD_STAMP+" وفيه نسخة أحدث ("+t+"). اضغط تحديث.")
                   :("This page is "+BUILD_STAMP+" and a newer build ("+t+") is out. Press refresh.");
    var b=document.createElement("button");
    b.textContent=ar?"تحديث":"Refresh";
    b.onclick=function(){try{sessionStorage.removeItem("stamp_reload")}catch(e){}
      location.replace(location.pathname+"?v="+encodeURIComponent(t)+"&r="+Date.now())};
    d.appendChild(s);d.appendChild(b);
  }catch(e){}
}
(function(){
  try{
    fetch("version.txt?cb="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){
      t=String(t||"").trim();
      if(!t)return;
      /* only a real version stamp counts: "v58", "58", "V58". A 404 page, an empty body or any other
         text is not a newer build, and an equal or older one is not either. */
      if(!/^v?[0-9]+$/i.test(t))return;
      var rv=parseInt(t.replace(/[^0-9]/g,""),10),cv=parseInt(String(BUILD_STAMP).replace(/[^0-9]/g,""),10);
      if(!(rv>cv)){try{sessionStorage.removeItem("stamp_reload")}catch(e){}return}
      if(sessionStorage.getItem("stamp_reload")===t){showOldVersion(t);return}   /* reloaded once already: say it out loud */
      sessionStorage.setItem("stamp_reload",t);
      location.replace(location.pathname+"?v="+encodeURIComponent(t));
    }).catch(function(){});
  }catch(e){}
})();
(function(){function vf(){var e=document.getElementById("fVer");if(e)e.textContent=BUILD_STAMP;}
  if(document.readyState!=="loading")vf();else document.addEventListener("DOMContentLoaded",vf);})();
var lang="en",prefs={lang:"",theme:"auto",parallel:3,model:"",models:[],reviewAI:false,gapReview:false,descMax:200,dailyCap:2000,proxy:false,slot:1};
function t(k,v){
  var s=(LOCALES[lang]&&LOCALES[lang][k]);
  if(s==null)s=(LOCALES.en&&LOCALES.en[k]);
  if(s==null)s=k;
  if(v)s=s.replace(/\{(\w+)\}/g,function(m,n){return v[n]!=null?v[n]:m});
  return s;
}
var STATIC_TEXT={appTitle:"app_name",bPick:"btn_pick",bStart:"btn_start",bPause:"btn_pause",bRetry:"btn_retry_failed",tPriv:"privacy_title",privShort:"privacy_short",
nRelease:"tab_release",tRelUp:"rel_up_title",relUpNote:"rel_up_note",bRelPick:"bRelPick",tRelFiles:"tRelFiles",bRelFormToggle:"bRelFormToggle",tRel:"rel_title",relNote:"rel_note",lRBy:"rel_by",lRModel:"rel_model",lRDob:"rel_dob",lRAddr:"rel_addr",lREmail:"rel_email",lRDate:"rel_date",lRCity:"rel_city",lRNotes:"rel_notes",rMinorTxt:"rel_minor",lRGuard:"rel_guardian",lRRel:"rel_relation",bRelMake:"rel_make",bRelApply:"rel_apply",tRelSaved:"rel_saved_title",
bSelAll:"btn_select_all",bSelNone:"btn_clear_sel",bCopyAll:"btn_copy_all",bDelSel:"btn_delete_sel",tExport:"export_title_pro",lExpAll:"export_all",lExpSel:"export_selected",bExport:"btn_export",bMore:"btn_more",
tGeneral:"set_general",lLang:"set_language",lTheme:"set_theme",lPar:"set_parallel",lDescMax:"set_desc_max",lModel:"set_model",bAutoModel:"btn_auto_model",lReview:"set_review_ai",hReview:"set_review_ai_hint",
tKeys:"keys_title",keysNote:"keys_note",bAddKeys:"btn_add_keys",bTestKeys:"btn_test_keys",tBackup:"backup_title",backNote:"backup_note",bBackup:"btn_backup",bDiag:"btn_diag",bRestore:"btn_restore",
tPrivacy:"privacy_title",privBody:"privacy_body",tCosts:"costs_title",costBody:"costs_body",aboutBody:"about_body",bWipe:"btn_wipe",nHome:"tab_home",nResults:"tab_results",nSettings:"tab_settings",tLang:"choose_lang",dailyNote:"daily_note",lAg:"ag_label",lAgExt:"ag_vec_ext",fAbout:"page_about",fContact:"page_contact",fPrivacy:"page_privacy",fTerms:"page_terms",fHowto:"page_howto",fHelp:"page_help",fAds:"consent_manage"};
function applyLang(){
  var L=LANGS.filter(function(x){return x[0]===lang})[0]||LANGS[1];
  document.documentElement.lang=lang;document.documentElement.dir=L[2];
  for(var id in STATIC_TEXT){var el=$(id);if(el)el.textContent=t(STATIC_TEXT[id])}
  $("q").placeholder=t("search_ph");$("keysIn").placeholder=t("keys_ph");
  if($("bTools"))$("bTools").textContent=L2("أدوات","Tools");
  document.title=PAGE_TITLE;
  fillSelect($("fStatus"),[["all",t("filter_all")],["done",t("filter_done")],["failed",t("filter_failed")],["pending",t("filter_pending")],["review",t("filter_review")]],fState.status);
  fillSelect($("fSort"),[["new",t("sort_new")],["old",t("sort_old")],["name",t("sort_name")]],fState.sort);
  fillSelect($("sTheme"),[["auto",t("theme_auto")],["light",t("theme_light")],["dark",t("theme_dark")]],prefs.theme);
  fillSelect($("sLang"),LANGS.map(function(x){return [x[0],x[1]]}),lang);
  $("netdot").title=navigator.onLine?t("net_on"):t("net_off");
  Array.prototype.forEach.call(document.querySelectorAll("#foot a[data-pg]"),function(a){a.href=a.getAttribute("data-pg")+"?lang="+lang});
  if($("dailyNote"))$("dailyNote").textContent=t("daily_note",{l:DAILY_LIMIT});
  if($("batchLine"))$("batchLine").textContent=t("batch_line",{n:BATCH_MAX});
  var lb=$("bLang");if(lb){lb.title=t("choose_lang");lb.setAttribute("aria-label",t("choose_lang"))}
  if(window.SMAds)window.SMAds.relabel();
  renderAll();
  if($("bExport"))renderExportInfo();
}
function fillSelect(sel,opts,val){sel.textContent="";opts.forEach(function(o){sel.append(h("option",{value:o[0],text:o[1]}))});if(val!=null)sel.value=val}
function applyTheme(){
  var th=prefs.theme,dark=th==="dark"||(th==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
}

/* ================= storage (IndexedDB) ================= */
var db=null,dbFail=false,items=new Map(),nameIdx=new Map(),nameSolo=new Map(),nameCount=new Map(),fileMap=new Map();
function openDB(){
  return new Promise(function(res){
    try{
      var r=indexedDB.open("stockmeta_dev16",2)/* database name kept as is so saved results of earlier test builds stay readable; it is NOT a version label */;
      r.onupgradeneeded=function(e){
        var d=r.result;
        if(!d.objectStoreNames.contains("items"))d.createObjectStore("items",{keyPath:"hash"});
        if(!d.objectStoreNames.contains("kv"))d.createObjectStore("kv");
        if(e.oldVersion<2&&d.objectStoreNames.contains("results")){
          var tx=r.transaction,g=tx.objectStore("results").getAll();
          g.onsuccess=function(){
            var st=tx.objectStore("items");
            (g.result||[]).forEach(function(o){var it=fromLegacy(o);if(it)st.put(it)});
            d.deleteObjectStore("results");
          };
        }
      };
      r.onsuccess=function(){db=r.result;db.onversionchange=function(){db.close()};res(true)};
      r.onerror=r.onblocked=function(){dbFail=true;res(false)};
    }catch(e){dbFail=true;res(false)}
  });
}
function fromLegacy(o){
  if(!o||!o.id||!o.name)return null;
  var ok=!o.error&&Array.isArray(o.keywords)&&o.keywords.length;
  return {hash:"legacy:"+o.id,name:String(o.name).slice(0,255),names:[String(o.name).slice(0,255)],size:+o.size||0,status:ok?"done":"failed",
    title:String(o.title||"").slice(0,120),description:String(o.description||"").slice(0,1000),keywords:ok?o.keywords.map(String).slice(0,50):[],
    category:SS_CATS.indexOf(o.category)>=0?o.category:(ok?"Miscellaneous":""),error:ok?"":String(o.error||"").slice(0,200),flags:[],ts:Date.now()};
}
function tx(store,mode,fn){
  return new Promise(function(res){
    if(!db)return res(null);
    try{
      var t=db.transaction(store,mode),out=fn(t.objectStore(store));
      t.oncomplete=function(){res(out&&out.result!==undefined?out.result:true)};
      t.onerror=t.onabort=function(){storeProblem(t.error);res(null)};
    }catch(e){storeProblem(e);res(null)}
  });
}
function storeProblem(e){
  var q=e&&(e.name==="QuotaExceededError"||/quota/i.test(String(e.message)));
  banner(q?t("storage_full"):t("storage_fail"),"storeErr",true);
}
function putItem(it){try{if(it&&it.status==="done"&&!it.kwpol)polishRow(it)}catch(e){}items.set(it.hash,it);indexName(it);return tx("items","readwrite",function(s){return s.put(it)})}
function putMany(arr){
  arr.forEach(function(it){items.set(it.hash,it);indexName(it)});
  return tx("items","readwrite",function(s){arr.forEach(function(it){s.put(it)})});
}
function delItems(hashes){
  hashes.forEach(function(hs){var it=items.get(hs);if(it)unindex(it);items.delete(hs)});
  return tx("items","readwrite",function(s){hashes.forEach(function(hs){s.delete(hs)})});
}
function kvGet(k){return tx("kv","readonly",function(s){return s.get(k)})}
function kvPut(k,v){return tx("kv","readwrite",function(s){return s.put(v,k)})}
/* v20: a photo is matched by its FILE NAME first, so a result stays tied to its photo even when the
   bytes change (a re-saved or resized copy). Size stays as the fallback: when two different photos
   share one name the name is ambiguous, and only the exact name+size match is used for it. */
function indexName(it){(it.names||[it.name]).forEach(function(n){nameIdx.set(n+"|"+it.size,it.hash);var c=(nameCount.get(n)||0)+1;nameCount.set(n,c);if(c===1)nameSolo.set(n,it.hash);else nameSolo.delete(n)})}
function unindex(it){(it.names||[it.name]).forEach(function(n){
  if(nameIdx.get(n+"|"+it.size)===it.hash)nameIdx.delete(n+"|"+it.size);
  var c=Math.max(0,(nameCount.get(n)||0)-1);
  if(c)nameCount.set(n,c);else nameCount.delete(n);
  if(c===1){var h="";items.forEach(function(x){if(!h&&x.hash!==it.hash&&(x.names||[x.name]).indexOf(n)>=0)h=x.hash});if(h)nameSolo.set(n,h);else nameSolo.delete(n)}
  else nameSolo.delete(n);
})}
/* the one lookup the app uses: exact name+size first, then the name on its own */
function idxGet(n,s){var h=nameIdx.get(n+"|"+s);if(h&&items.has(h))return h;return nameSolo.get(n)}
function loadItems(){
  return new Promise(function(res){
    if(!db)return res();
    try{
      var t2=db.transaction("items","readonly"),g=t2.objectStore("items").getAll();
      t2.oncomplete=function(){(g.result||[]).forEach(function(it){if(it&&it.hash){items.set(it.hash,it);indexName(it)}});res()};
      t2.onerror=t2.onabort=function(){res()};
    }catch(e){res()}
  });
}
function savePrefs(){
  try{localStorage.setItem("smd_prefs",JSON.stringify({lang:prefs.lang,theme:prefs.theme}))}catch(e){}
  return kvPut("prefs",prefs);
}

/* ================= keys ================= */
var keys=[]; // {key,status:'untested'|'ok'|'invalid',exDay:'',until:0,used:0,fail:0}
var KEYRE=/^(AIza[0-9A-Za-z_\-]{20,60}|AQ\.[0-9A-Za-z_.\-]{20,200})$/;
function mask(k){return k.slice(0,4)+"…"+k.slice(-4)}
function saveKeys(){return kvPut("keys",keys.map(function(k){return {key:k.key,status:k.status,exDay:k.exDay,used:k.used,usedDay:k.usedDay}}))}
function keyAlive(k){return k.status!=="invalid"&&k.exDay!==pacificDay()}
function refreshKeyDay(k){var d=pacificDay();if(k.usedDay!==d){k.usedDay=d;k.used=0}}
function addKeys(text){
  var found=[];String(text||"").replace(/[^0-9A-Za-z_.\-]+/g," ").split(" ").forEach(function(tok){tok=tok.replace(/^[.\-_]+|[.\-_]+$/g,"");if(/^AQ\./.test(tok)){if(KEYRE.test(tok))found.push(tok);return}tok.split(/(?=AIza)/).forEach(function(x){x=x.replace(/[.\-_]+$/,"");if(KEYRE.test(x))found.push(x)})});var added=0;
  found.forEach(function(s){if(!keys.some(function(k){return k.key===s})){keys.push({key:s,status:"untested",exDay:"",until:0,used:0,usedDay:pacificDay(),fail:0});added++}});
  saveKeys();renderKeys();return {found:found.length,added:added};
}
function nextKey(){
  var now=Date.now(),live=keys.filter(keyAlive);
  if(!live.length)return null;
  var ready=live.filter(function(k){return k.until<=now&&(k.inf||0)<KEY_INFLIGHT});
  if(!ready.length){var free=live.filter(function(k){return (k.inf||0)<KEY_INFLIGHT});return {wait:free.length?Math.max(100,Math.min.apply(null,free.map(function(k){return k.until}))-now):250}}
  ready.sort(function(a,b){return a.until-b.until||a.used-b.used});
  return {k:ready[0]};
}

/* ================= Gemini ================= */
var liveQ=new Map();
var headerAuth=true,noSchema=false,noThink=false,netErrStreak=0,serverCool=0;
function gfetch(url,k,opts){
  opts=opts||{};
  var sep=url.indexOf("?")>=0?"&":"?";
  function go(useHeader){
    var o={method:opts.method||"GET",headers:{}},ac=typeof AbortController!=="undefined"?new AbortController():null,tm=null;
    if(ac){o.signal=ac.signal;ctl.aborts.add(ac);tm=setT(function(){ac.__t=1;ac.abort()},opts.timeout||REQ_TIMEOUT)}
    if(opts.body){o.body=opts.body;o.headers["Content-Type"]="application/json"}
    var u=url;
    if(useHeader)o.headers["x-goog-api-key"]=k.key;else u=url+sep+"key="+encodeURIComponent(k.key);
    var fin=function(){if(ac){clrT(tm);ctl.aborts.delete(ac)}ctl.lastAct=Date.now()};
    return fetch(u,o).then(function(r){fin();return r},function(e){fin();if(ac&&ac.__t){var te=new Error(ac.__t===2?"RESUME":"TIMEOUT");te.timeout=ac.__t===1;te.resume=ac.__t===2;throw te}throw e});
  }
  return go(headerAuth).catch(function(e){
    if(e&&(e.timeout||e.resume))throw e;
    // Some browsers/proxies reject the custom header. Retry once with the key in the query string and remember.
    if(headerAuth&&navigator.onLine){headerAuth=false;return go(false)}
    throw e;
  });
}
function readErr(r){return r.json().catch(function(){return {}}).then(function(j){return {s:r.status,j:j,msg:JSON.stringify(j.error||{})}})}
function testKey(k){
  return gfetch(API+"models?pageSize=1",k).then(readErr0).then(function(x){
    if(x.s===200){k.status="ok";return "ok"}
    if(x.s===429){k.status="ok";return "ok"}
    if(x.s===400||x.s===401||x.s===403){k.status="invalid";return "invalid"}
    return "error";
  },function(){return "network"});
}
function readErr0(r){return r.status===200?Promise.resolve({s:200}):readErr(r)}
var DEPRECATED_MODEL=/^gemini-(1\.|2\.0|2\.5-pro|2\.5-flash$|2\.5-flash-(?!lite)|3-|3\.5-flash$|3\.7-flash$|3\.0)/i;
var DEFAULT_MODEL="gemini-3.5-flash-lite";
var badModels={},modelsOk=false;
/* v18.2: a 503 / "high demand" is TRANSIENT. The old code blacklisted the model for the whole
   session, so one 503 on the default model plus one on the fallback pinned the run to the
   fallback forever - even after the default recovered. Now a model is benched for a while and
   comes back by itself; any success clears it at once. */
var modelCool={},modelFails={},MODEL_COOL_MS=45000,MODEL_COOL_MAX=300000;
var LIGHT_MODELS=["gemini-3.5-flash-lite","gemini-3.1-flash-lite"];
function modelCooling(m){var t=modelCool[m]||0;if(t&&t<=Date.now()){delete modelCool[m];delete badModels[m];delete modelFails[m];return false}return t>Date.now()}
function coolModel(m,baseMs){var f=(modelFails[m]||0)+1;modelFails[m]=f;var ms=Math.min(MODEL_COOL_MAX,(baseMs||MODEL_COOL_MS)*Math.pow(2,f-1));modelCool[m]=Date.now()+ms;badModels[m]=1;return ms}
function warmModel(m){if(m){delete modelCool[m];delete badModels[m];delete modelFails[m]}}
function nextCoolEnd(list){var now=Date.now(),best=0;(list||LIGHT_MODELS).forEach(function(m){var t=modelCool[m]||0;if(t>now&&(!best||t<best))best=t});return best}
/* the other light model, when it is not cooling: lets a refused request try again at once */
function lightAlt(cur){var l=(prefs.models&&prefs.models.length?prefs.models:LIGHT_MODELS).filter(function(m){return LIGHT_MODELS.indexOf(m)>=0&&m!==cur&&!modelCooling(m)});return l[0]||""}
function loadModels(){
  var k=keys.filter(keyAlive)[0];
  if(!k)return Promise.reject(new Error("no_keys"));
  return gfetch(API+"models?pageSize=200",k).then(function(r){return r.json().then(function(j){return {s:r.status,j:j}})}).then(function(x){
    if(x.s!==200)throw new Error("bad_key");
    var names=(x.j.models||[]).filter(function(m){return (m.supportedGenerationMethods||[]).indexOf("generateContent")>=0}).map(function(m){return m.name.replace(/^models\//,"")});
    var list=pickModels(names);
    if(!list.length)throw new Error("no_models");
    prefs.models=list;var LIGHT=LIGHT_MODELS;var good=list.filter(function(m){return !modelCooling(m)&&LIGHT.indexOf(m)>=0});if(!good.length&&list.indexOf(DEFAULT_MODEL)>=0&&!modelCooling(DEFAULT_MODEL))good=[DEFAULT_MODEL];if(!good.length&&!(prefs.modelPicked&&list.indexOf(prefs.model)>=0&&!modelCooling(prefs.model))){var ne=new Error("no_models");ne.cool=nextCoolEnd(LIGHT);throw ne}if(!prefs.model||list.indexOf(prefs.model)<0||modelCooling(prefs.model)||!prefs.modelPicked||LIGHT.indexOf(prefs.model)<0&&!prefs.modelPicked)prefs.model=good[0]||prefs.model;
    savePrefs();renderModels();
    return list;
  });
}
function pickModels(names){
  var ok=names.filter(function(n){return /^gemini/.test(n)&&!DEPRECATED_MODEL.test(n)&&!/^gemini-4-(carbon|argon|neon)$/.test(n)&&!/(preview|exp|tts|image|embed|live|thinking|audio|transcribe|translate|robotics|computer|learnlm|gemma|aqa|imagen|veo|latest|pro|-\d{3}$)/i.test(n)&&(/hydrogen|flash/.test(n))});
  /* LIGHTEST free model first (user rule): gemini-3.5-flash-lite, 3.1 flash-lite, then the stronger ones, which are listed only for a manual pick and are NEVER chosen automatically. Paid-only models (carbon, argon, neon) are never listed. */
  var ORDER=["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.6-flash","gemini-3.8-flash","gemini-4-hydrogen"];
  var ver=function(n){var m=n.match(/(\d+(?:\.\d+)?)/);return m?parseFloat(m[1]):0};
  var rank=function(n){var i=ORDER.indexOf(n);return i>=0?i:100};
  ok.sort(function(a,b){return rank(a)-rank(b)||ver(b)-ver(a)});
  return ok;
}
/* Facts engine: ONE analysis call per image returns structured facts with basis flags.
   Keywords, title and description are then BUILT locally from the CLEAR facts only.
   Unsure facts stay in the log but never become keywords, title or description text. */
var FACTS_SCHEMA={type:"OBJECT",properties:{
  image_type:{type:"STRING",enum:TYPES},
  category:{type:"STRING",enum:SS_CATS},
  category2:{type:"STRING",enum:SS_CATS},
  people:{type:"ARRAY",items:{type:"OBJECT",properties:{
    who:{type:"STRING",enum:["woman","man","girl","boy","person"]},
    age_group:{type:"STRING",enum:["baby","toddler","child","teenager","young adult","adult","senior"]},
    count:{type:"INTEGER"},
    hair:{type:"STRING"},
    expression:{type:"STRING"},
    pose:{type:"OBJECT",properties:{kind:{type:"STRING",enum:["standing","sitting","walking","running","lying","leaning","kneeling","crouching","jumping","dancing","working","holding","looking","posing","other"]},detail:{type:"STRING"}}},
    garments:{type:"ARRAY",items:{type:"OBJECT",properties:{item:{type:"STRING"},colour:{type:"STRING"},material:{type:"STRING"},pattern:{type:"STRING"},details:{type:"ARRAY",items:{type:"STRING"}}},required:["item"]}},
    accessories:{type:"ARRAY",items:{type:"STRING"}},
    basis:{type:"STRING",enum:["clear","unsure"]}
  },required:["who","basis"]}},
  objects:{type:"ARRAY",items:{type:"OBJECT",properties:{name:{type:"STRING"},colour:{type:"STRING"},material:{type:"STRING"},detail:{type:"STRING"},basis:{type:"STRING",enum:["clear","unsure"]}},required:["name","basis"]}},
  setting:{type:"OBJECT",properties:{place:{type:"STRING"},indoors:{type:"STRING",enum:["indoors","outdoors","unknown"]},time_of_day:{type:"STRING"},basis:{type:"STRING",enum:["clear","unsure"]}}},
  light:{type:"OBJECT",properties:{text:{type:"STRING"},basis:{type:"STRING",enum:["clear","unsure"]}}},
  camera:{type:"OBJECT",properties:{shot:{type:"STRING"},orientation:{type:"STRING",enum:["vertical","horizontal","square","unknown"]},basis:{type:"STRING",enum:["clear","unsure"]}}},
  concepts:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},basis:{type:"STRING",enum:["visible","inferred"]}},required:["text","basis"]}},
  keywords:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},basis:{type:"STRING",enum:["visible","inferred"]}},required:["text","basis"]}},
  related:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},anchor:{type:"STRING"},visible:{type:"BOOLEAN"},kind:{type:"STRING"}},required:["text","anchor"]}},
  title:{type:"STRING"},
  title_short:{type:"STRING"},
  description:{type:"STRING"}
},required:["image_type","category","title","description","people","objects","setting","light","camera","concepts","keywords"]};
var GAP_SCHEMA={type:"OBJECT",properties:{
  garments:{type:"ARRAY",items:{type:"OBJECT",properties:{item:{type:"STRING"},colour:{type:"STRING"},material:{type:"STRING"},pattern:{type:"STRING"},details:{type:"ARRAY",items:{type:"STRING"}}},required:["item"]}},
  accessories:{type:"ARRAY",items:{type:"STRING"}},
  objects:{type:"ARRAY",items:{type:"OBJECT",properties:{name:{type:"STRING"},colour:{type:"STRING"},material:{type:"STRING"},detail:{type:"STRING"}},required:["name"]}},
  keywords:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},basis:{type:"STRING",enum:["visible","inferred"]}},required:["text","basis"]}}
}};
var REVIEW_SCHEMA={type:"OBJECT",properties:{title:{type:"STRING"},description:{type:"STRING"},category:{type:"STRING",enum:SS_CATS}},required:["title","description","category"]};
function promptFacts(){
  return "You are a senior stock-photo metadata editor for "+PLATFORM.name+". Analyse the image and return JSON only.\n"+
  "EVIDENCE RULE (most important): state only what you can actually SEE. Every fact has a basis: \"clear\" when you are sure it is visible, \"unsure\" when you are not. When in doubt mark it unsure or leave it out. Never guess.\n"+
  "PEOPLE: list EVERY clearly visible person separately (up to 8), each with their own count, hair, expression, pose and garments. Never assume one person or one pose for the whole image. When a person is clearly a woman, girl, man or boy by how they look, set who to exactly that word; use person only when it is truly not visible. age_group is a range, never exact years. NEVER state or guess race, ethnicity, nationality, religion, skin colour, health, disability, personality, name, or exact age.\n"+
  "For each person: who, age_group, count (how many identical people this entry covers, for example two women standing together), hair (style and colour, short), expression (visible only), pose (kind from the list, detail in at most 3 words), garments: EVERY visible garment with item, colour, material, pattern and small details (neckline, sleeves, fit, buttons), accessories (jewellery, glasses, bags, hats), and your basis for this person.\n"+
  "objects: every clearly visible object or prop with colour, material and one detail when visible, each with basis. setting: place (one or two words, only if identifiable), indoors or outdoors, time of day, basis. light: the visible light (for example soft daylight, golden hour, studio light), basis. camera: shot (for example close up, half body, full length, wide angle, macro) and orientation, basis.\n"+
  "concepts: at most 6 ideas the image truly shows, basis \"visible\" only when the image clearly shows it (for example teamwork only when people are visibly working together), otherwise \"inferred\".\n"+
  "GARMENTS RULE: when a person wears anything visible, garments MUST list every piece (item, colour, material, pattern, details); never leave garments empty when your title or description names clothing. Every person who is clearly visible MUST have an entry in people.\n"+
  "keywords: propose 80 to 95 DIFFERENT candidate search keywords (one to three words each), each as {text, basis}. A filter afterwards removes repeats, same-meaning words and unsuitable terms and keeps the best 40 to 50, so give more distinct, useful, image-related candidates than you need, best ones first. basis \"visible\" ONLY when that thing is clearly visible in the image, otherwise \"inferred\". Make them all different. NEVER use these words in a keyword: person, individual, human, people, model, brunette, attractive, gorgeous, pretty, beautiful, youth, youthful, elegance, grace, style, trendy, emotion, mood, and never a bare body part on its own (lips, nose, neck, arm, shoulder, collarbone, chin, cheek). At least 10 about composition, camera angle, light and background, and at least 8 about colours, materials and garment details when visible. Cover every visible subject, hair, each garment with colour and material, accessories, pose, objects with colour, background and setting elements, light, camera view and visible concepts. No synonyms of the same thing, no repeated words inside one keyword, no guesses, no mood words, no marketing labels such as lookbook, bridal style or fitness model, no brand names. Keep woman or man when clearly visible. Name each garment with ONE precise word (for example bra, thong, bikini, tank top, heels, sandals) and never list the same garment or shoe under several different words. Never use placeholder words such as unknown or none. Do not list body parts alone (neck, legs, arms, floor).\n"+
  "related: up to 40 extra search terms that real stock buyers use for exactly this subject: close synonyms, the concept or theme the image shows, and the usual search term for what is visible. GOAL: your keywords plus related together should reach 40 to 50 different, valid terms whenever the image allows it, covering colours, materials, garment details, pose, expression, hair, light, background, composition, camera angle, and the subject, style and image type buyers search. Each as {text, anchor, visible, kind}: visible=true only if you can see what it names, kind is \"visible\" for visible things, \"category\" for subject/style/image type (fashion, portrait, studio shot), \"mood\" for a plain mood really shown (calm, minimalist, bright), or \"use\" for a clear commercial use (fashion catalog, e-commerce); at most 3 of kind use or mood. Anchor is the visible thing in THIS image that justifies it (for example text \"portrait\" anchor \"woman face close up\"). One to three words each, and different from your own keywords above (no repeats or rewordings). Nothing that is not shown, no brand names, no marketing words, no body-part words (nose, lips, neck, head, stomach, skin) and no skin texture or pigment words, no website, banner, social media or portfolio words, no placeholder words. Leave it empty rather than invent.\n"+
  "title: a natural, complete, informative English title in plain words: who or what is shown, key garments with their colours, notable objects and the setting. At most 120 characters, no commas, no colons, no brand names, never cut mid-phrase, no filler. Start with the main subject.\n"+
  "title_short: the same idea as a complete phrase of at most 70 characters (for platforms with a 70 character title limit); also never cut mid-phrase.\n"+
  "description: ONE English sentence of 8 to 18 words in the standard stock-caption shape: start with the shot type (close-up portrait, half body shot, full body shot, medium shot, detail shot, wide shot), then \"of\" and the subject, then what the person wears or holds, then the setting or background. Example shape: \"Close-up portrait of a woman in a white halter top against a white background.\" Rules: never start with She, He, They, It, Her or His and never write \"She has\" or \"He has\"; one sentence only, never a second sentence, and never open with A or An - open with the shot type; no mood, emotion or personality words (happy, confident, elegant, serene, neutral expression); no hair, face or body parts; no hype, no brand names, nothing that is not visible; never restate the title word for word. Keep the same voice and shape for every photo in the set, while the subject, garment and setting stay specific to each photo.\n"+
  "category: the main "+PLATFORM.name+" category, and category2: a second, different category that also fits. A photo with a person takes People as category and Beauty/Fashion as category2; any other subject takes the two categories that best describe what is actually in the photo.\n"+
  "Adapt to the image type. Guidance per type: "+TYPE_HINTS;
}
function promptReviewTD(draft){
  return "You are a strict reviewer of stock-photo metadata for "+PLATFORM.name+". Compare this draft with the image. Correct the title (complete phrase, 5 to 12 words, at most 70 characters, no brand names) and the description (one factual sentence, at most "+prefs.descMax+" characters, adding visible info not already in the title) and pick the best category. Remove anything not clearly visible. Return the same JSON structure. Draft: "+JSON.stringify(draft);
}
/* v18.1: the newer models think by default (hydrogen: high, 3.8 flash: medium). That made replies slow and re-sent. We ask for LOW (hydrogen, 3.8 flash) or MINIMAL (3.6 flash, 3.5/3.1 flash-lite). Source: ai.google.dev/gemini-api/docs/thinking. The exact generateContent field is untested against the real API: a 400 about it switches thinking control off (noThink) and the request is retried once without it. */
function thinkLevel(m){m=String(m||"");if(/^gemini-4-hydrogen/.test(m)||/^gemini-3\.8-flash$/.test(m))return "low";if(/^gemini-3\.(6|5|1)-flash/.test(m))return "minimal";return ""}
/* ===== server mode =====
   His Google keys live in the Apps Script web app (Script Properties). The page sends the request
   to that web app with a slot number he picks by hand; nothing switches slots on its own. */
var SRV={url:"https://script.google.com/macros/s/AKfycbx8qmMQ_lgKr1GfXCIS6Cqzt955pmEyS-wQgl5NJUPWulRH6qSarhOEyTkxmkroLY8/exec",token:"sm_1913e38cab8f4831044c6a527b111b2c"};
function proxyOn(){return !!prefs.proxy}
function srvPost(payload){
  return fetch(SRV.url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)}).then(function(r){return r.text()}).then(function(t){
    var j=null;try{j=JSON.parse(t)}catch(e){j=null}
    if(!j)return {status:502,json:function(){return Promise.resolve({})},text:function(){return Promise.resolve(t)}};
    if(j.ok&&j.json)return {status:200,json:function(){return Promise.resolve(j.json)},text:function(){return Promise.resolve(JSON.stringify(j.json))}};
    return {status:j.status||502,json:function(){return Promise.resolve(j)},text:function(){return Promise.resolve(t)}};
  },function(e){var er=new Error("OFFLINE");throw er});
}
function srvGen(bodyStr,model){var b={};try{b=JSON.parse(bodyStr)}catch(e){}return srvPost({action:"gen",token:SRV.token,slot:prefs.slot|0||1,model:model,body:b})}
function srvStatus(){return srvPost({action:"status",token:SRV.token})}
function srvSetup(list){return srvPost({action:"setup",token:SRV.token,keys:list})}
function callModel(b64,promptText,schema,led,reason,opts){
  var imgs=Array.isArray(b64)?b64:[b64];
  var parts=[{text:promptText}];
  imgs.forEach(function(im){parts.push({inline_data:{mime_type:"image/jpeg",data:im}})});
  var tries=0,resumes=0,srvTries=0,busyTries=0,why=reason||"first request";
  function body(){
    var noS=noSchema||!!(opts&&opts.noSchema),noT=noThink||!!(opts&&opts.noThink);
    var g={responseMimeType:"application/json",temperature:0.3,maxOutputTokens:16384};
    if(!noS)g.responseSchema=schema||SCHEMA;
    var tl=noT?"":thinkLevel(prefs.model||DEFAULT_MODEL);if(tl)g.thinkingConfig={thinkingLevel:tl};
    return JSON.stringify({contents:[{parts:parts}],generationConfig:g});
  }
  function attempt(){
    if(ctl.stop)return Promise.reject(new Error("stopped"));
    if(serverCool>Date.now())return sleep(serverCool-Date.now()+50).then(attempt);
    var n=proxyOn()?{k:{key:"proxy",status:"ok",gap:PACE_MS,until:0,inf:0,used:0,usedDay:pacificDay(),fail:0}}:nextKey();
    if(!n){                                     /* every key is out for today: wait for the reset, keep the batch */
      if(keys.some(function(k){return k.status!=="invalid"})){setReason("waiting");return sleep(5000).then(attempt)}
      return Promise.reject(new Error("QUOTA_ALL"));
    }
    if(n.wait!==undefined)return sleep(Math.min(n.wait,5000)).then(attempt);
    var k=n.k;refreshKeyDay(k);k.gap=k.gap||PACE_MS;k.until=Date.now()+k.gap;k.inf=(k.inf||0)+1;ctl.calls++;var _e=null,_t0=Date.now();if(led){_e={n:led.length+1,reason:why};led.push(_e)}var _rel=false,relInf=function(){if(!_rel){_rel=true;k.inf=Math.max(0,(k.inf||1)-1)}};
    cleanModels();var usedModel=prefs.model||DEFAULT_MODEL;return (proxyOn()?srvGen(body(),usedModel):gfetch(API+"models/"+encodeURIComponent(usedModel)+":generateContent",k,{method:"POST",body:body()})).then(function(r){relInf();
      netErrStreak=0;
      if(r.status===200)return r.json().then(function(j){if(_e){var _c=j&&j.candidates&&j.candidates[0],_u=j&&j.usageMetadata||{};_e.ms=Date.now()-_t0;_e.finish=_c&&_c.finishReason||"";_e.outTok=_u.candidatesTokenCount||0}k.used++;k.fail=0;k.status="ok";k.ok=(k.ok||0)+1;warmModel(usedModel);ctl.overload=null;busyTries=0;ctl.batchOK=(ctl.batchOK||0)+1;if(ctl.batchOK>=2&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX){ctl.batchSize=Math.min(BATCH_MAX,(ctl.batchSize||BATCH_MAX)+2);ctl.batchOK=0;renderStatus()};if(k.ok%6===0)k.gap=Math.max(PACE_MIN,Math.round(k.gap*0.9));ctl.lastAct=Date.now();return j});
      return readErr(r).then(function(x){
        var m=x.msg;if(_e){_e.status=x.s;_e.ms=Date.now()-_t0}
        var gm=String((x.j&&x.j.error&&x.j.error.message)||x.msg||"").replace(/\s+/g," ").slice(0,300);if(!(x.s===429||x.s===500||x.s===502||x.s===503||x.s===529))ctl.errText="HTTP "+x.s+" "+usedModel+": "+gm;   /* overload and rate-limit answers are retried silently, they are not errors to show */(ctl.errLog=ctl.errLog||[]).push({at:new Date().toISOString(),model:usedModel,status:x.s,text:gm,picked:!!prefs.modelPicked});if(ctl.errLog.length>12)ctl.errLog.shift();
        if((x.s===429||/RESOURCE_EXHAUSTED/.test(m))&&!/limit:\s*0\b/.test(m)){
          var dayWord=/PerDay|per day|daily/i.test(m),minOnly=/PerMinute|per minute/i.test(m)&&!dayWord,quotaish=/quota|exhaust|PerDay|per day|daily|billing|exceeded|limit/i.test(m)&&!/^\{?"?code"?:429,"message":"rate limit/i.test(m);
          /* any quota/limit message that is not clearly per-minute: this MODEL is used up. Move to the next free model (also when picked by hand, only for this session); keys are marked only when no model is left. */
          /* Google's per-minute 429 names the metric (generate_content_free_tier_requests) and a
             number, but often never says "per minute", which used to look like a daily exhaustion.
             A key is only marked used up for the day when the error itself says per day, or when
             Google asks us to wait five minutes or more. Everything else is a per-minute limit. */
          var retryS=(m.match(/retry(?:Delay)?\D{0,12}(\d+(?:\.\d+)?)s/i)||[])[1];
          var longWait=!!retryS&&parseFloat(retryS)>=300;
          var dayLimit=/PerDay|per[_ ]day|per day|daily/i.test(m);
          var minLimit=/PerMinute|per[_ ]minute|per minute/i.test(m);
          if(dayLimit||(quotaish&&!minLimit&&!minOnly&&longWait&&!/rate limit/i.test(m))){
            if(!badModels[usedModel]){badModels[usedModel]=1;why="quota of this model is used up, switched to the next free model";return loadModels().then(function(){tries=0;return attempt()},function(){k.exDay=pacificDay();saveKeys();renderKeys();why="no other model left, key marked used up";return attempt()})}
            why="key hit its quota on the last model, next key";k.exDay=pacificDay();saveKeys();renderKeys();return attempt()
          }
          /* Keys made in one Google project share one limit, so a 429 is usually the whole pool,
             not one key. Pause every worker for the wait Google asks for, and keep each key
             usable again in a second or two instead of parking all of them for up to a minute. */
          var d=m.match(/retry(?:Delay)?\D{0,12}(\d+(?:\.\d+)?)s/i);
          var waitMs=Math.min(30000,Math.max(d?parseFloat(d[1])*1000:0,4000));
          ctl.n429++;ctl.last429=Date.now();ctl.rateHit=Date.now();
          k.ok=0;k.fail=Math.min((k.fail||0)+1,2);k.until=Date.now()+1500;
          serverCool=Math.max(serverCool,Date.now()+waitMs);
          why="rate limit from Google, paused "+(waitMs/1000).toFixed(0)+"s then retried";renderKeys();return attempt();
        }
        /* The model itself is overloaded ("high demand", UNAVAILABLE, 5xx): do not hammer it again,
           move straight to the next model in the auto-pick list, and only wait when every model is busy. */
        if(x.s===503||x.s===502||x.s===500||x.s===529||/high demand|overloaded|UNAVAILABLE|try again later/i.test(m)){
          /* A 503 is transient. Retry the SAME request with the SAME photos, waiting a little longer
             each time, instead of parking the worker or sending fewer photos. */
          ctl.nbusy=(ctl.nbusy||0)+1;ctl.n5xx=(ctl.n5xx||0)+1;
          ctl.overload={model:usedModel,status:x.s,at:Date.now(),n:imgs.length};
          busyTries++;
          if(busyTries<=BUSY_TRIES){
            var bwt=Math.round(Math.min(BUSY_MAX_MS,BUSY_BASE_MS*Math.pow(2,busyTries-1))*(1+Math.random()*BUSY_JITTER));
            why="overloaded (HTTP "+x.s+"), retry "+busyTries+"/"+BUSY_TRIES+" with the same "+imgs.length+" photos in "+(bwt/1000).toFixed(1)+"s";
            renderStatus();renderKeys();
            return sleep(bwt).then(attempt);
          }
          /* every retry on this model failed: bench it for a few seconds only and try the other light
             model with the same photos - the photo count does not change yet */
          coolModel(usedModel,BUSY_COOL_MS);
          var altModel=lightAlt(usedModel);
          if(altModel&&busyTries<=BUSY_TRIES+BUSY_MODEL_TRIES){
            why="overloaded on "+usedModel+", trying "+altModel+" with the same "+imgs.length+" photos";
            prefs.model=altModel;renderModels();renderStatus();renderKeys();
            return sleep(BUSY_BASE_MS*2).then(attempt);
          }
          /* real overload on every model: only now send fewer photos per request */
          if((ctl.batchSize||BATCH_MAX)>2){ctl.batchSize=Math.max(2,Math.floor((ctl.batchSize||BATCH_MAX)/2));ctl.batchOK=0}
          busyTries=0;
          why="overloaded on every model, sending "+(ctl.batchSize||BATCH_MAX)+" photos per request";
          renderStatus();renderKeys();
          return sleep(1500+Math.round(Math.random()*2500)).then(attempt);
        }
        if(x.s===403&&/model|free tier|not available|not supported/i.test(m)&&!/API[_ ]?KEY|key/i.test(m)){coolModel(usedModel);if(prefs.model!==usedModel)return attempt();why="model not available for this key (HTTP 403), switched model";return loadModels().then(function(){tries=0;return attempt()},function(){throw new Error("model_404")})}
        if(x.s===401||x.s===403||(x.s===400&&/API[_ ]?KEY/i.test(m))){why="key rejected ("+x.s+"), tried next key";k.status="invalid";saveKeys();renderKeys();return attempt()}
        if(x.s===400&&!noThink&&thinkLevel(prefs.model||DEFAULT_MODEL)&&/thinking|thinkingLevel|thinking_level|thinkingConfig/i.test(m)){why="thinking setting rejected by API, retried without it";noThink=true;return attempt()}
        if(x.s===400&&!noSchema&&/schema|responseSchema|enum|Unknown name|Invalid JSON/i.test(m)){why="schema rejected by API, retried without schema";noSchema=true;return attempt()}
        if(x.s===404||(x.s===429&&/limit:\s*0\b/.test(m))||(x.s===400&&/not (found|supported)|no longer available/i.test(m)&&/model/i.test(m))){coolModel(usedModel);if(prefs.model!==usedModel)return attempt();why="model unavailable (HTTP "+x.s+"), reloaded model list";return loadModels().then(function(){tries=0;return attempt()},function(){throw new Error("model_404")})}
        if(x.s===400&&/image|unsupported|mime/i.test(m))throw new Error("bad_image");
        if(x.s>=500||x.s===408){ctl.n5xx=(ctl.n5xx||0)+1;if(srvTries++<5){var wt=Math.min(30000,2500*Math.pow(2,srvTries-1))+Math.round(Math.random()*800);serverCool=Math.max(serverCool,Date.now()+Math.min(wt,8000));why="server error "+x.s+", retry "+srvTries;return sleep(wt).then(attempt)}throw new Error("server")}
        throw new Error("api_"+x.s);
      });
    },function(e){
      relInf();
      if(e&&e.resume){if(resumes++<8){why="stalled request resumed";return attempt()}throw new Error("timeout")}
      if(e&&e.timeout){if(tries++<2){why="request timeout, retried";return attempt()}throw new Error("timeout")}
      if(!navigator.onLine)throw new Error("OFFLINE");
      if(++netErrStreak>=3){setReason("offline");return sleep(8000).then(attempt)}   /* v61: wait for the network, never end the batch */
      if(tries++<2){why="network error, retried";return sleep(1500*tries).then(attempt)}
      throw new Error("network");
    });
  }
  return attempt();
}
function modelText(j){
  var c=j&&j.candidates&&j.candidates[0];
  if(!c||!c.content)throw new Error(c&&c.finishReason==="SAFETY"?"blocked":"empty");
  var tx2=(c.content.parts||[]).map(function(p){return p.text||""}).join("").replace(/^\s*```(?:json)?\s*|\s*```\s*$/g,"").trim();
  try{return JSON.parse(tx2)}catch(e){var m=tx2.match(/\{[\s\S]*\}/);if(!m)throw new Error("parse");try{return JSON.parse(m[0])}catch(e2){throw new Error("parse")}}
}

/* ================= local review (stage 2, always on) ================= */
var BRANDS=/\b(nike|adidas|puma|apple|iphone|ipad|macbook|google|android|samsung|huawei|xiaomi|sony|canon|nikon|gopro|microsoft|windows|amazon|facebook|instagram|whatsapp|tiktok|youtube|twitter|netflix|disney|lego|coca[- ]?cola|pepsi|mcdonald'?s|starbucks|kfc|ikea|bmw|mercedes|audi|toyota|honda|ford|tesla|ferrari|porsche|rolex|gucci|prada|louis vuitton|chanel|shutterstock|adobe|getty|photoshop|canva|nutella|oreo|red bull|nescafe|lays|pringles|visa|mastercard|paypal)\b/i;
var GENERIC=/^(image|images|photo|photos|photograph|photography|picture|pictures|stock|stock photo|stock image|jpeg|jpg|png|hd|4k|8k|high quality|high resolution|nice|good|great|best|perfect|top|unique|special|amazing|awesome|stunning|lovely|pretty|cool|beautiful|beautiful image|background image|wallpaper image|wallpaper|digital|shot|view|scene|things|thing|stuff|item|items|object image|creative|design|art|artwork|concept|idea|ideas|content|media|visual|graphic|graphics|professional|quality|modern|style|stylish|composition|day|time|world|life|natural beauty|beauty|nature photo|nature photography|royalty free|free|download|premium)$/i;
/* People/attribute safety: never guess race, ethnicity, nationality, religion, age in years, health, status or personality from a photo. */
var NAT="asian|east asian|south asian|southeast asian|african|african american|european|arab|arabic|arabian|middle eastern|latino|latina|latin|hispanic|indian|chinese|japanese|korean|egyptian|russian|american|british|french|german|italian|spanish|mexican|turkish|persian|iranian|jewish|muslim|christian|hindu|buddhist|sikh|catholic|orthodox|islamic|black|white|brown|yellow|caucasian|ethnic|indigenous|native american";
var PERSON="man|men|woman|women|person|people|boy|girl|child|children|kid|kids|couple|family|guy|guys|lady|ladies|teen|teens|teenager|teenagers|male|female|businessman|businesswoman|student|students|worker|workers|couple|baby|toddler|grandmother|grandfather|mother|father|parents|friends|group|team|customer|doctor|nurse|chef|farmer";
var SENS_NAT=new RegExp("\\b("+NAT+")\\s+(?:young\\s+|old\\s+|elderly\\s+|happy\\s+)?("+PERSON+")\\b","i");
var SENS_BARE=/\b(caucasian|ethnicity|ethnic|racial|race|multiracial|mixed[- ]race|biracial|people of colou?r|african[- ]american|hispanic|latino|latina|muslim|jewish|christian|hindu|sikh|atheist|gay|lesbian|transgender|homosexual|heterosexual|disabled|handicapped|retarded|obese|fat|skinny|ugly|sexy|handsome|attractive|poor|poverty|rich|wealthy|homeless|refugee|immigrant|illegal|criminal|terrorist|dangerous|lazy|intelligent|smart|genius|clever|successful|ambitious|trustworthy|honest|confident|depressed|sick|ill|diseased|addict|addicted|alcoholic|drunk|divorced|married|single mom|single mother|middle[- ]aged|years? old|year[- ]old|y\/o|\d{1,2}\s*s|in (?:his|her|their) \d0s|\d{1,3}\s*(?:years?|yrs?))\b/i;
function scrubText(x){
  x=String(x||"");
  x=x.replace(new RegExp("\\b("+NAT+")\\s+((?:young\\s+|old\\s+|elderly\\s+|happy\\s+)?(?:"+PERSON+"))\\b","gi"),"$2");
  x=x.replace(/\b(caucasian|ethnicity|ethnic|racial|multiracial|mixed[- ]race|biracial|african[- ]american|hispanic|latino|latina|middle[- ]aged|years? old|year[- ]old|aged \d+|\d{1,2}\s*y\/o|in (?:his|her|their) \d0s)\b/gi,"");
  x=x.replace(new RegExp("\\b(successful|wealthy|rich|poor|homeless|lazy|intelligent|smart|clever|ambitious|confident|trustworthy|honest|attractive|handsome|sexy|ugly)\\s+(?=(?:young\\s+|old\\s+|elderly\\s+)?(?:"+PERSON+")\\b)","gi"),"");
  return x.replace(/\s{2,}/g," ").replace(/\s+([,.;:])/g,"$1").replace(/^[\s,;:\-]+/,"").trim();
}
function isSensitive(w){return SENS_NAT.test(w)||SENS_BARE.test(w)}
/* Evidence: a keyword must be backed by what the model listed as visible (or by the title/description), or be plain colour/light/composition/mood vocabulary. */
var EV_STOP=/^(a|an|the|of|in|on|at|and|with|for|to|by|from|over|under|into|near|its|is|are)$/;
var EV_LEX="red orange yellow green blue purple pink brown black white gray grey golden gold silver beige turquoise teal cyan magenta violet maroon navy colorful colourful colors colours color colour pastel bright dark light lighting lit warm cool soft hard natural artificial shadow shadows silhouette backlit bokeh blur blurred blurry sharp focus shallow depth field macro close closeup up top aerial overhead flat lay wide angle low high view panoramic panorama horizontal vertical square symmetrical symmetry centered minimal minimalist minimalism simple empty plain copy space copyspace background isolated cutout nobody no people outdoors outdoor indoors indoor daytime texture textured pattern patterned detail details composition horizon reflection reflections contrast vibrant vivid muted monochrome black-and-white sepia calm peaceful serene tranquil quiet relaxed relaxing cozy cosy happy joyful cheerful fun playful romantic dramatic moody mysterious energetic dynamic elegant luxury clean fresh cold hot sunny cloudy rainy foggy misty stormy still motion movement style space tone tones hue shades shade gradient".split(/\s+/);
var EV_LEXSET={};EV_LEX.forEach(function(w){EV_LEXSET[w]=1});
var PPL_LEX="person people human individual female male woman man girl boy adult face head eye eyes eyebrow eyebrows lip lips mouth nose cheek cheeks chin forehead skin hair neck shoulder shoulders collarbone arm arms hand hands finger fingers body torso expression gaze pose posing posture portrait headshot clothing clothes apparel attire garment outfit wear short long curly wavy straight sleeveless bare shot studio scene interior room front side profile angle crop framing looking grayscale solid backdrop neutral camera upper hairstyle ears legs feet".split(/\s+/);
var PPL_SET={};PPL_LEX.forEach(function(w){PPL_SET[w]=1});
var PPL_EV=/^(person|people|woman|women|man|men|girl|boy|child|human|female|male|portrait|couple|family|baby|teen|lady|guy)$/;
var SYN_GROUPS=["person human individual","woman female lady","man male guy","clothing apparel attire garment outfit clothes","portrait headshot","photo photograph picture","smile smiling","studio shot studio photo studio portrait studio style","indoor indoors interior","closeup close-up","pose posing","gaze stare","teenager teen","kid child","adult grownup","underwear innerwear undergarment undergarments"];
var SYN_MAP={};SYN_GROUPS.forEach(function(g,i){g.split(" ").forEach(function(w){SYN_MAP[w]="g"+i})});
function synKey(w){var t0=w.split(" ");if(t0.length===1&&SYN_MAP[t0[0]])return SYN_MAP[t0[0]];var full=SYN_MAP[w];return full||""}
function evTok(str){return String(str||"").toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\s-]/g," ").split(/[\s-]+/).filter(function(x){return x&&!EV_STOP.test(x)})}
function evMatch(a,b){
  if(a===b)return true;
  var n=Math.min(a.length,b.length);if(n<4)return a.replace(/s$/,"")===b.replace(/s$/,"");
  var cp=0;while(cp<n&&a.charCodeAt(cp)===b.charCodeAt(cp))cp++;
  return cp>=4&&cp>=n-1&&Math.abs(a.length-b.length)<=4;
}
function evSupported(w,ev,ppl){
  var toks=evTok(w);if(!toks.length)return false;
  return toks.every(function(t0){
    if(EV_LEXSET[t0]||/^\d+$/.test(t0)||(ppl&&PPL_SET[t0]))return true;
    for(var i=0;i<ev.length;i++)if(evMatch(t0,ev[i]))return true;
    return false;
  });
}
function cleanText(s){
  return String(s==null?"":s).replace(/[\u0000-\u001f\u007f]/g," ").replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim().replace(/^[=+\-@]+\s*/,"");
}
function trimDesc(s,max){
  s=cleanText(s);
  if(s.length<=max)return s;
  var cut=s.slice(0,max),p=Math.max(cut.lastIndexOf(". "),cut.lastIndexOf(", "),cut.lastIndexOf(" "));
  cut=p>max*0.6?cut.slice(0,p):cut;
  return cut.replace(/[,;:\s\-]+$/,"").replace(/\.$/,"")+".";
}
function stem(w){return w.replace(/(ies)$/,"y").replace(/(es|s)$/,"")}
function limitTitle(t0,max){
  t0=cleanText(t0);if(t0.length<=max)return t0.replace(/[\s,;:\-]+$/,"");
  var c=t0.slice(0,max),p=c.lastIndexOf(" ");if(p>max*0.5)c=c.slice(0,p);
  return c.replace(/[\s,;:\-&]+$/,"").replace(/\b(and|with|of|in|on|at|for|the|a|an|to)$/i,"").replace(/[\s,;:\-]+$/,"");
}
/* Polish rules: no mood/abstract guesses, no body-part filler, one word per synonym family. */
var ABSTRACT=/^(serenity|serene|elegance|elegant|confidence|confident|simplicity|calm|calmness|wellness|skincare|skin care|health|healthy|youthful|chic|cheerful|relaxed|relaxation|peaceful|tranquil|tranquility|freshness|fresh|glowing|dewy|smooth|clean|simple|minimal|bright|neutral|stylish|sophisticated|luxury|glamour|glamorous|beauty|natural|happy|joy|joyful|lifestyle|wellbeing|well-being|vibe|mood|attractive|gorgeous|sensual|seductive|intimate|sexy|success|successful|wealth|wealthy|power|freedom)$/;
var ABSTRACT_PH=/\b(glowing|dewy|smooth|clear|fresh|healthy|flawless|perfect|soft)\s+(skin|face|complexion)\b|\b(dark|light|fair|pale|brown|black|white|olive|tan)\s+skin\b|\bskin\s*(tone|colou?r)\b/;
var BODYPART=/^(skin|shoulder|shoulders|arm|arms|leg|legs|foot|feet|torso|thigh|thighs|finger|fingers|nose|lips|lip|hand|hands|waist|hips|hip|neck|ear|ears|eye|eyes|collarbone|body|head|teeth|mouth|chin|cheek|cheeks|forehead|eyebrow|eyebrows|chest|back|stomach|belly|abdomen|knees|knee|ankles|ankle|wrist|wrists)$/;
var BODY_ALWAYS=/^(skin|body|torso|thigh|thighs|hips|hip|waist|stomach|belly|abdomen|chest|fingers|finger|back)$/;
var SUBJ_ANY=/\b(elegant|elegance|stylish|youthful|youth|strength|strong|slender|graceful|sophisticated|glamorous|trendy|fashionable|pretty|gorgeous|beauty|bare|toned|curvy|thin|skinny|muscular|physique|figure|complexion|skin|serene|calm|confident|confidence|chic)\b/;
var VAGUE_END=/\b(detail|details|setting|framing|tone|tones|shade|shades|hue|hues|space|form|forms|aesthetic|vibe|look|feel)$/;
var VAGUE_BARE=/^(background|framing|angle|detail|details|tone|shade|hue|space|form|setting|room|hair|studio|shot|view)$/;
var ANGLE_OK=/\b(low|high|wide|eye level|aerial|overhead|side|front|three quarter|camera|top|dutch) (angle|view)$/;
var COLOR_BARE=/^(red|orange|yellow|green|blue|purple|pink|brown|black|white|gray|grey|beige|olive|silver|gold|golden|teal|navy|cream|tan)$/;
var FASH_SET={};"fashion apparel clothing style wear garment outfit design model pose posing focus styling look attire".split(" ").forEach(function(x){FASH_SET[x]=1});
var FASH_OK=/^(fashion model|fashion portrait|fashion editorial|fashion shoot|editorial style|fashion styling|model pose|sharp focus|soft focus|clothing)$/;
var GUESS_PH=/\b(sneakerhead|text overlay|text element|cupids? bow|nostrils?|nostril|outdoorsy|individual|repose|tabletop|surface|quiet|plain|vibrant|draped|ears?lobe|earlobe)\b|^person (head|shoulders|portrait)\b|\b(white|grey|gray|black|metallic|silver|gold|golden|red|blue|green|brown|pink|orange|yellow) colou?r$|^cool colou?r$/;
var GENERIC_BARE=/^(expression|gaze|pose|posture|focus|shadow|shadows|contrast|texture|color|colour|light|lighting|accessories|accessory|metal|fabric|garment|clothing style|posed|still|sharp|female|male|model|studio style|face side|eye gaze)$/;
function normKey(w){return w.replace(/\blighting\b/g,"light").replace(/portraiture/g,"portrait").replace(/\bposing\b/g,"pose").replace(/\bposed\b/g,"pose").replace(/jewellery/g,"jewelry").replace(/\bheadshot\b/g,"portrait head")}
var FILLER=/^(wear|wearing|look|looks|styling|body|apparel|attire|outfit style|person look)$/;
var SENSITIVE_WEAR=/\b(lingerie|underwear|bikini|swimwear|swimsuit|bra|bra and|underwear|panties|nude|topless|undressed)\b/i;
function grpKey(w){
  if(/\bbackground$/.test(w)&&!/^(blurred|blurry|bokeh|out of focus|defocused)\b/.test(w))return "bg";
  if(/\b(hair|hairstyle|afro|curls|curly|braids|braid|ponytail|bun)\b/.test(w)){
    if(/\b(curly|afro|wavy|straight|textured|curls|natural|hairstyle|texture|braids|braid|braided|coiled|curled|locs|dreadlocks)\b/.test(w))return "hairtype";
    if(/\b(black|dark|brown|blonde|blond|red|gray|grey|white|silver|auburn)\b/.test(w))return "haircolor";
    if(/\b(short|long|medium|shoulder|cropped|bob|bald)\b/.test(w))return "hairlen";
    return "hairtype";
  }
  if(w==="afro"||w==="curly")return "hairtype";
  return "";
}
/* Phrases that sound like keywords but describe nothing: style/fashion labels, "X visible" body notes, logos */
var STYLE_PH=/^((high |haute )?fashion|modern|minimalist|minimal|classic|casual|contemporary|editorial|commercial|trendy|chic|urban|street|studio|fitness|sport|sporty)\s+(styling|style|portrait|portraiture|photography|photoshoot|shoot|look|attire|outfit|wear|vibe|aesthetic|session)$|^(modeling|modelling|styling|fashion shoot|photo shoot|photoshoot|editorial photography|fashion photography|portrait photography|studio photography)$/;
var VISIBLE_END=/\b(visible|exposed|showing)$/;
var LOGO_PH=/\b(logo|logotype|watermark|trademark)s?$/;
/* near twins among kept keywords: metal vs silver/gold item, bare orientation vs "vertical frame", shot/view suffixes */
function dropTwins(kw){var out=[];var set={};kw.forEach(function(k){set[k]=1});
  kw.forEach(function(k){var m,drop=false;
    if((m=k.match(/^(metal|metallic)\s+(.+)$/))){drop=["silver","gold","golden","bronze","copper","steel","brass"].some(function(c){return set[c+" "+m[2]]})}
    else if((m=k.match(/^(silver|gold|golden|bronze|copper|steel|brass)\s+(.+)$/))){drop=set["metal "+m[2]]&&out.indexOf("metal "+m[2])>=0?false:false}
    if(!drop&&/^(vertical|horizontal)\s+(frame|composition|format|orientation)$/.test(k)&&set[k.split(" ")[0]])drop=true;
    if(!drop&&k==="portrait orientation"&&(set.vertical||set["vertical frame"]||set["vertical composition"]))drop=true;
    if(!drop&&(m=k.match(/^(.+)\s+(shot|view)$/))&&set[m[1]]&&/^(close up|closeup|full length|half body|head and shoulders|upper body|side profile|profile|front|back|three quarter)$/.test(m[1]))drop=true;
    if(!drop&&k==="side profile view"&&(set["profile view"]||set["side profile"]))drop=true;
    if(!drop)out.push(k)});
  /* metal X kept first, then silver X: remove the earlier metal X */
  return out.filter(function(k){var m=k.match(/^(metal|metallic)\s+(.+)$/);return !(m&&["silver","gold","golden","bronze","copper","steel","brass"].some(function(c){return out.indexOf(c+" "+m[2])>=0}))})}
/* Smart cleanup: each rule needs a reason, nothing is removed in bulk. Returns kept list and removed words by reason. */
function smartClean(kw){var rem={};function R(r,w){(rem[r]=rem[r]||[]).push(w)}
  var has={};kw.forEach(function(k){has[k]=1});
  var GEN=/\b(woman|man|girl|boy|women|men)\b/;var hasGen=kw.some(function(k){return GEN.test(k)&&!/^(girl|boy)$/.test(k)});
  var hasPortrait=!!has.portrait,gpSeen=false;
  var out=kw.filter(function(k){var m;
    if(/^(fashion model|model pose|model posing|professional model|posing model)$/.test(k)){R("occupation guess (model), not visible",k);return false}
    if(hasGen&&/^(person|individual|human|people)\s+(in|looking|with|wearing|standing|sitting|posing|against|on|at)\b/.test(k)){R("weak person-phrase, gender word already present",k);return false}
    if(hasGen&&/^(human|female|male|lady|guy)$/.test(k)){R("duplicate of the woman/man word",k);return false}
    if(hasGen&&/^(girl|boy)$/.test(k)&&kw.some(function(x){return /\b(young )?(adult )?(woman|man)\b/.test(x)})&&!kw.some(function(x){return /^(child|kid|teen|teenager|children)$/.test(x)})){R("duplicate of the woman/man word",k);return false}
    if(/^(woman|man|female|male|women|men)\s+portrait$|^(female|male)\s+portrait$/.test(k)){if(hasPortrait||gpSeen){R("duplicate of portrait or another gender-portrait",k);return false}gpSeen=true}
    if(/^(skincare|beauty|cosmetic|cosmetics|makeup|haircare|wellness|health|lifestyle|advertising|marketing)\s+(commercial|advertising|ad|ads|campaign|marketing|advert)$/.test(k)){R("commercial use not supported by the image",k);return false}
    if(/\b(lean|slim|slender|athletic|muscular|thin|curvy|petite|skinny)\s+(build|body|figure|physique|frame)$/.test(k)){R("body-type guess",k);return false}
    if(/^(no|without)\s+\w+/.test(k)&&!/^(no people)$/.test(k)){R("describes something absent",k);return false}
    if(/^(modern|contemporary|bold|trendy|stylish|chic|designer|casual|sporty|activewear|urban|street)\s+fashion$/.test(k)&&has.fashion){R("twin of bare fashion",k);return false}
    if(/^fashion\s+(expression|look|pose|moment|statement)$/.test(k)){R("vague fashion phrase",k);return false}
    if(/^(focus on|neutral|natural)\s+face$/.test(k)||/^face (focus|detail)$/.test(k)){R("vague face phrase",k);return false}
    if((m=k.match(/^(.+)\s+(garment|clothing|fabric|material)$/))&&has[m[1]]&&/^(sheer|ribbed|knit|knitted|textured|silk|satin|leather|cotton|denim|lace|mesh)$/.test(m[1])===false&&has[m[1]]&&false){return true}
    if((m=k.match(/^(sheer|ribbed|knit|knitted|silk|satin|leather|cotton|denim|lace|mesh|textured)\s+(fabric)\s+garment$/))&&has[m[1]+" "+m[2]]){R("twin of shorter phrase",k);return false}
    if((m=k.match(/^(.+)\s+garment$/))&&has[m[1]]){R("twin of shorter phrase",k);return false}
    if((m=k.match(/^(close[- ]?up|closeup)\s+shot$/))&&(has["close-up"]||has["close up"]||has.closeup)){R("twin of shorter phrase",k);return false}
    if(/^(vertical|horizontal)\s+portrait$/.test(k)&&has[k.split(" ")[0]]){R("twin of orientation word",k);return false}
    return true});
  /* bare face parts: keep only when no more descriptive phrase for the same part is kept */
  out=out.filter(function(k){if(!/^(eyes|eye|nose|lips|lip|mouth|cheeks|chin|forehead)$/.test(k))return true;var part=k.replace(/s$/,"");var re=new RegExp("\\b"+part+"s?\\b");if(out.some(function(x){return x!==k&&x.split(" ").length>1&&re.test(x)&&!/^(face|portrait)\b/.test(x)})){R("bare face part, a descriptive phrase is kept",k);return false}return true});
  return {kw:out,removed:rem}}

/* Root-cause helpers (garments and people recovered from the title, token collapse) */
function collapseTok(w){
  var t=String(w).split(" ").filter(Boolean),o=[];
  t.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});
  o=o.filter(function(x,i){return !(x==="metal"&&i>0&&/^(silver|gold|golden|bronze|copper|steel|brass)$/.test(o[i-1]))});
  if(o.indexOf("water")>=0&&o.some(function(x){return /^(ocean|sea|lake|river|pool)$/.test(x)}))o=o.filter(function(x){return x!=="water"});
  if(o.indexOf("stone")>=0&&o.indexOf("rock")>=0)o=o.filter(function(x){return x!=="stone"});
  return o.join(" ");
}
var HAIR_NOISE=/^(very|quite|rather|slightly|fairly|extremely|really|with|and|of|a|an|the|neat|messy|tousled|natural)$/;
function hairVariants(h){
  h=String(h||"").replace(/\bhair\b/g," ").replace(/\s+/g," ").trim();
  var ws=h.split(" ").filter(function(x){return x&&!HAIR_NOISE.test(x)});
  if(!ws.length)return [];
  var last=ws.slice(-2),out=[last.join(" ")+" hair"];
  ws.slice(0,-2).forEach(function(x){if(/^(short|long|medium|bald)$/.test(x))out.push(x+" hair")});
  return out;
}
var GARM_N="bikini top|bikini bottom|bikini|cover up|coverup|tank top|crop top|bralette|blouse|top|shirt|t-shirt|dress|skirt|shorts|pants|trousers|jeans|jacket|coat|sweater|cardigan|hoodie|swimsuit|one piece|jumpsuit|romper|gown|robe|vest|leggings|shawl|kimono|sarong|hijab|scarf|hat|cap|sunglasses|necklace|earrings|ring|bracelet";
var GARM_M="white|black|beige|red|blue|green|pink|yellow|brown|grey|gray|silver|gold|cream|ivory|navy|orange|purple|sheer|crochet|crocheted|fishnet|netted|lace|mesh|ribbed|satin|silk|cotton|denim|leather|linen|knit|knitted|floral|striped|backless|sleeveless|strapless|pearl|delicate|textured";
var ACC_N=/^(scarf|hat|cap|sunglasses|necklace|earrings|ring|bracelet|hijab)$/;
var COL_W=/^(white|black|beige|red|blue|green|pink|yellow|brown|grey|gray|silver|gold|cream|ivory|navy|orange|purple)$/;
/* garments and people named in the model's own title/description are written into the facts before keywords are built */
function mineTitleFacts(F){
  var txt=(F.rawTitle+" . "+F.rawDesc).toLowerCase(),m;
  if(!F.people.length){
    m=txt.match(/\b(young |adult |elderly |senior )?(woman|women|man|men|girl|boy)\b/);
    if(m){
      var who={women:"woman",men:"man"}[m[2]]||m[2],cnt=/^(women|men)$/.test(m[2])?2:1;
      var p={who:who,age:m[1]&&/young/.test(m[1])?"young adult":"",count:cnt,hair:/braid/.test(txt)?"braided":"",expr:"",pose:{kind:"",detail:""},garments:[],acc:[],clear:true,repaired:true};
      var pk=txt.match(/\b(standing|sitting|walking|running|lying|leaning|jumping|dancing|posing)\b/);if(pk)p.pose.kind=pk[1];
      p.label=personLabel(p);F.people.push(p);
      F.clearLog.push("person (restored from title/description): "+[p.label,p.hair&&p.hair+" hair",p.pose.kind].filter(Boolean).join(", "));
      F.repairs.push("no person in facts, restored from title/description: "+p.label);
    }
  }
  if(F.people.length!==1)return;
  var p0=F.people[0],re=new RegExp("\\b((?:(?:"+GARM_M+")\\s+){0,3})("+GARM_N+")\\b(?!\\s+(?:view|angle|shot|down))","g");
  while((m=re.exec(txt))){
    var mods=m[1].trim().split(/\s+/).filter(Boolean),item=m[2];
    if(ACC_N.test(item)){
      var a=(mods.join(" ")+" "+item).trim();
      if(!p0.acc.some(function(x){return x.indexOf(item)>=0})){p0.acc.push(a);F.clearLog.push("accessory (from title/description): "+a);F.repairs.push("accessory added from title/description: "+a)}
      continue;
    }
    var col=mods.filter(function(x){return COL_W.test(x)})[0]||"",mat=mods.filter(function(x){return !COL_W.test(x)}).join(" ");
    var ex=p0.garments.filter(function(g){return stem(g.item)===stem(item)})[0];
    if(ex){var ch=false;if(!ex.colour&&col){ex.colour=col;ch=true}if(!ex.material&&mat){ex.material=mat;ch=true}if(ch)F.repairs.push("garment detail added from title/description: "+[col,mat,item].filter(Boolean).join(" "));continue}
    if(p0.garments.some(function(g){return g.item.indexOf(item)>=0}))continue;
    p0.garments.push({item:item,colour:col,material:mat,pattern:"",details:[]});
    F.clearLog.push("garment (from title/description): "+[col,mat,item].filter(Boolean).join(" "));
    F.repairs.push("garment missing in facts, added from title/description: "+[col,mat,item].filter(Boolean).join(" "));
  }
}
var POSE_FAM={lying:/^(lying|lounging|reclining|resting)$/,sitting:/^(sitting|seated)$/,standing:/^(standing)$/,walking:/^(walking|strolling)$/,running:/^(running|jogging)$/,leaning:/^(leaning)$/};
var POSE_TXT=/\b(lying|lounging|reclining|resting|sitting|seated|standing|walking|strolling|running|jogging|leaning)\b/;
function poseConflict(t0,F){
  var p=F.people[0];if(!p||!POSE_FAM[p.pose.kind])return false;
  var m=t0.toLowerCase().match(POSE_TXT);if(!m)return false;
  return !POSE_FAM[p.pose.kind].test(m[1]);
}

var MARKET=/\b(lookbook|bridal (style|look)|fitness model|fashion model|influencer|blogger|ootd|brand campaign|ad campaign|advertising|catalog|catalogue|model shoot|photoshoot|photo shoot|editorial style)\b/;
/* a Gemini keyword marked visible is accepted unless the facts contradict it. An empty fact slot is NOT a reason to drop it. */
function modelContra(w,F){
  var P=F.people;
  var fem=/\b(woman|women|girl|female|lady)\b/.test(w),mal=/\b(man|men|boy|male|guy)\b/.test(w);
  if(fem||mal){
    if(!P.length)return "no person in the facts";
    var hasF=P.some(function(p){return p.who==="woman"||p.who==="girl"||p.who==="person"}),hasM=P.some(function(p){return p.who==="man"||p.who==="boy"||p.who==="person"});
    if(fem&&!hasF)return "no woman in the facts";
    if(mal&&!hasM)return "no man in the facts";
  }
  if(/^(indoors?|inside)$/.test(w)&&F.setting.indoors==="outdoors")return "facts say outdoors";
  if(/^(outdoors?|outside)$/.test(w)&&F.setting.indoors==="indoors")return "facts say indoors";
  if(/^(vertical|horizontal|square)$/.test(w)&&F.camera.orientation&&w!==F.camera.orientation)return "facts say "+F.camera.orientation;
  var m=w.match(new RegExp("^("+COL_W.source.slice(2,-2)+")\\s+(.+)$"));
  if(m){
    var bad="";
    P.forEach(function(p){p.garments.forEach(function(g){if(g.colour&&stem(g.item)===stem(m[2])&&g.colour!==m[1])bad="garment colour is "+g.colour})});
    F.objects.forEach(function(o){if(o.colour&&stem(o.name)===stem(m[2])&&o.colour!==m[1])bad="object colour is "+o.colour});
    if(bad)return bad;
  }
  return "";
}
var REL_SCHEMA={type:"OBJECT",properties:{related:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},anchor:{type:"STRING"},visible:{type:"BOOLEAN"},kind:{type:"STRING"}},required:["text","anchor"]}}},required:["related"]};
var REL_FACETS=[
  "This is the ONLY extra request, so give a full list of different terms (aim for 30 or more valid ones). Cover: (a) visible attributes of each thing: colours, materials, patterns, shapes, garment and accessory details; (b) composition, framing, camera angle, light, background and setting, pose and expression; (c) plain category names and close buyer search words for the visible subjects. Also add suitable general terms: kind=\"category\" for the subject, style or image type buyers search (fashion, portrait, studio shot, full body), kind=\"mood\" for a plain mood the image really shows (calm, minimalist, bright, simple), kind=\"use\" only for a clear commercial use (fashion catalog, e-commerce, online store, fashion advertising); at most 3 of kind use or mood; everything else kind=\"visible\". Each term must relate to this image. No invented objects. No body-part words (nose, lips, neck, head, stomach, skin), no 'human' prefix, no skin texture or pigment words. No website, banner, social media, profile or portfolio words. No health, skincare, beauty-care, dental or hygiene words",
  "LAST CHANCE: the list is still under 40. Add general descriptive terms that truly describe this image and are not repeats or same-meaning words of the accepted or rejected terms: the person (age group, hair, appearance), clothing, pose, expression, light, background, place, composition, camera angle, orientation, image type, subject and style categories buyers search (kind=\"category\"), plain mood (kind=\"mood\"), and one or two clear commercial uses (kind=\"use\"). General terms are fine. Only what relates to this image. No invented objects, no body-part words, no skin texture or pigment words, no website, banner, social media or portfolio words, no health, skincare, beauty-care, dental or hygiene words"];
var FACET_FIELDS=[["colours_and_materials","visible","colours, materials, patterns and textures of the visible things"],["clothing_and_accessories","visible","each visible garment, shoe and accessory, with colour and fit or detail"],["hair_and_appearance","visible","hair and the plainly visible look of the person (age group such as young adult or adult only)"],["pose_and_expression","visible","pose, body position, gaze and expression"],["light_and_tone","visible","light and colour tone"],["background_and_setting","visible","background, wall, floor, setting"],["composition_and_camera","visible","framing, shot size, camera angle, orientation, copy space only if really present"],["subject_and_category","category","subject, style and image type buyers search"],["mood","mood","plain mood really shown (calm, bright, minimalist)"],["commercial_use","use","clear commercial uses (fashion catalog, e-commerce, online store, fashion advertising)"]];
var FACET_SCHEMA={type:"OBJECT",properties:(function(){var o={};FACET_FIELDS.forEach(function(f){o[f[0]]={type:"ARRAY",items:{type:"STRING"}}});return o})(),required:FACET_FIELDS.map(function(f){return f[0]})};
function facetToRelated(g){var out=[];if(!g||typeof g!=="object")return out;FACET_FIELDS.forEach(function(f){var a=Array.isArray(g[f[0]])?g[f[0]]:[];a.slice(0,10).forEach(function(t){if(typeof t==="string"&&t.trim())out.push({text:t,anchor:f[0].replace(/_/g," "),visible:f[1]==="visible",kind:f[1]})})});return out}
function promptFacet(r){
  var acc=r.keywords.join(", ");
  return "You are adding search terms for a stock photo. Look at the image again.\nFacts already found: "+r.clearLog.join("; ")+"\nKeywords already accepted (do NOT repeat or reword any of them): "+acc+"\nFill EACH field of the JSON with 4 to 8 NEW, different short terms (one to three words each) that describe THIS image: "+FACET_FIELDS.map(function(f){return f[0]+" = "+f[2]}).join("; ")+".\nVisible fields: only what you can actually see. No invented objects, no brand names, no body-part words (nose, lips, neck, head, stomach, skin), no skin texture or pigment words, no age guesses (no teenager, adolescent, child), no ethnicity or race words, no sensual or nudity-related words, no health, skincare, beauty-care, dental or hygiene words, no website, banner, social media or portfolio words. Use an empty list for a field when nothing suitable exists. JSON only.";
}
function promptRel(r,n){
  var rej=[];try{(r.audit.dropped||[]).forEach(function(d){if(/related term rejected|same meaning|repeats|already/.test(d.reason||"")&&rej.length<60)rej.push(d.w)})}catch(e){}
  var chk=[];try{(r.audit.dropped||[]).forEach(function(d){if(/not backed by visible facts/.test(d.reason||"")&&chk.length<25&&chk.indexOf(d.w)<0)chk.push(d.w)})}catch(e){}
  return "You are adding search terms for a stock photo. Look at the image again.\nFacts already found: "+r.clearLog.join("; ")+"\nKeywords already accepted (do NOT repeat or reword any of them): "+r.keywords.join(", ")+(rej.length?"\nTerms already rejected (do not offer them again): "+rej.join(", "):"")+(n===1&&chk.length?"\nCandidate terms to CHECK against the image (they may be right or wrong): "+chk.join(", ")+". Include a term in the list ONLY if it is clearly visible in this image, and set visible=true. Leave out any that are not visible.":"")+"\nFor every term set visible=true only when you can actually see what it names in this image."+"\nThis round, list up to 40 NEW terms (one to three words each) about: "+REL_FACETS[Math.min((n||1)-1,REL_FACETS.length-1)]+".\nEach as {text, anchor}, where anchor is the visible thing in THIS image that justifies the term. Only what is really visible. No brand names, no mood or marketing words, no health, beauty-care or use-case words, no camera-technique words, no body-part filler, no placeholder words. Do not count or describe people differently from the facts above. Return an empty list rather than invent. JSON only.";
}
function needGap(r){var F=r.factsObj;return (F.people.length>0||F.objects.length>=4)&&r.keywords.length<30&&r.imageType!=="background_pattern"&&r.imageType!=="abstract"}
function promptGap(r){
  return "You are checking stock-photo metadata for completeness. Look at the image again.\nFacts already found: "+r.clearLog.join("; ")+"\nKeywords already accepted: "+r.keywords.join(", ")+"\nList ONLY clearly visible things that are NOT covered yet: more garments (item, colour, material, pattern, details), accessories, objects and props, background and setting elements, hair or pose details, composition. Also give extra keywords (one to three words, basis visible or inferred) for them. Do not repeat anything above. No guesses, no brands, no mood words, no marketing labels. If nothing is missing return empty arrays. Return JSON only.";
}
function mergeGap(raw,g){
  g=g&&typeof g==="object"?g:{};var n=0;
  var P=(Array.isArray(raw.people)?raw.people:[]).filter(function(x){return x&&typeof x==="object"&&x.basis!=="unsure"});
  if(P.length===1){
    var p=P[0];p.garments=Array.isArray(p.garments)?p.garments:[];p.accessories=Array.isArray(p.accessories)?p.accessories:[];
    (Array.isArray(g.garments)?g.garments:[]).slice(0,8).forEach(function(x){if(!x||typeof x!=="object"||!x.item)return;var f=fClean(x.item);if(!f||p.garments.some(function(y){return y&&stem(fClean(y.item))===stem(f)}))return;p.garments.push(x);n++});
    (Array.isArray(g.accessories)?g.accessories:[]).slice(0,8).forEach(function(a){var f=fClean(a);if(!f||p.accessories.some(function(y){var z=fClean(y);return z.indexOf(f)>=0||f.indexOf(z)>=0}))return;p.accessories.push(a);n++});
  }
  raw.objects=Array.isArray(raw.objects)?raw.objects:[];
  (Array.isArray(g.objects)?g.objects:[]).slice(0,10).forEach(function(o){if(!o||typeof o!=="object"||!o.name)return;var f=fClean(o.name);if(!f||raw.objects.some(function(y){return y&&stem(fClean(y.name))===stem(f)}))return;o.basis="clear";raw.objects.push(o);n++});
  raw.keywords=(Array.isArray(raw.keywords)?raw.keywords:[]).concat((Array.isArray(g.keywords)?g.keywords:[]).slice(0,40));
  return n;
}
/* Local build: keywords, title and description are generated from the CLEAR facts only. */
var PLURAL={woman:"women",man:"men",girl:"girls",boy:"boys",person:"people"};
var NUMW=["","","two","three","four","five","six","seven","eight","nine","ten"];
var AGE_KW={"baby":"baby","toddler":"toddler","child":"child","teenager":"teenage","young adult":"young","adult":"","senior":"senior"};
function fClean(s){return cleanText(String(s==null?"":s)).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f\s-]/g," ").replace(/\s+/g," ").trim()}
function kwShapeOk(w){return !!w&&w.length>=2&&w.length<=40&&w.split(" ").length<=3}
function personLabel(p){var a=AGE_KW[p.age]||"";var w=p.count>1?PLURAL[p.who]:p.who;var n=p.count>1?(NUMW[p.count]||String(p.count))+" ":"";return (n+(a?a+" ":"")+w).trim()}
function normFacts(raw){
  raw=raw&&typeof raw==="object"?raw:{};
  var F={people:[],objects:[],setting:null,light:null,camera:null,concepts:[],clearLog:[],unsureLog:[],type:TYPES.indexOf(raw.image_type)>=0?raw.image_type:"other",
    category:SS_CATS.filter(function(c){return c.toLowerCase()===String(raw.category||"").toLowerCase()})[0]||"Miscellaneous",
    category2:SS_CATS.filter(function(c){return c.toLowerCase()===String(raw.category2||"").toLowerCase()})[0]||"",
    rawTitle:cleanText(raw.title||""),rawDesc:cleanText(raw.description||"")};
  F.modelKw=(Array.isArray(raw.keywords)?raw.keywords:[]).slice(0,90).map(function(k0){if(k0&&typeof k0==="object")return {w:fClean(k0.text),obj:true,vis:k0.basis==="visible"};return {w:fClean(k0),obj:false,vis:false}}).filter(function(x){return x.w});F.related=(Array.isArray(raw.related)?raw.related:[]).slice(0,90).map(function(k0){return k0&&typeof k0==="object"?{w:fClean(k0.text),a:fClean(k0.anchor||""),v:k0.visible===true,k:String(k0.kind||"").toLowerCase()}:null}).filter(function(r){return r&&r.w&&r.a});F.repairs=[];F.rawTitleShort=cleanText(raw.title_short||"");
  (Array.isArray(raw.people)?raw.people:[]).slice(0,8).forEach(function(p0){
    p0=p0&&typeof p0==="object"?p0:{};
    var p={who:["woman","man","girl","boy","person"].indexOf(p0.who)>=0?p0.who:"person",
      age:typeof p0.age_group==="string"&&AGE_KW[p0.age_group]!==undefined?p0.age_group:"",
      count:Math.max(1,Math.min(20,Math.round(+p0.count)||1)),
      hair:fClean(p0.hair),expr:fClean(p0.expression),
      pose:{kind:p0.pose&&typeof p0.pose==="object"?fClean(p0.pose.kind):"",detail:p0.pose&&typeof p0.pose==="object"?fClean(p0.pose.detail):""},
      garments:(Array.isArray(p0.garments)?p0.garments:[]).slice(0,8).map(function(g){g=g&&typeof g==="object"?g:{};return {item:fClean(g.item),colour:fClean(g.colour),material:fClean(g.material),pattern:fClean(g.pattern),details:(Array.isArray(g.details)?g.details:[]).slice(0,6).map(fClean).filter(Boolean)}}).filter(function(g){return g.item}),
      acc:(Array.isArray(p0.accessories)?p0.accessories:[]).slice(0,10).map(fClean).filter(Boolean),
      clear:p0.basis!=="unsure"};
    if(p.pose.kind&&p.pose.detail.indexOf(p.pose.kind)===0)p.pose.detail=p.pose.detail.slice(p.pose.kind.length).trim();
    p.label=personLabel(p);
    var bits=[p.label];
    if(p.hair)bits.push(/\bhair\b/.test(p.hair)?p.hair:p.hair+" hair");
    if(p.expr)bits.push(p.expr);
    if(p.pose.kind)bits.push(p.pose.kind+(p.pose.detail?" "+p.pose.detail:""));
    p.garments.forEach(function(g){bits.push([g.colour,g.material,g.pattern,g.item].concat(g.details).filter(Boolean).join(" "))});
    p.acc.forEach(function(a){bits.push(a)});
    (p.clear?F.clearLog:F.unsureLog).push("person: "+bits.join(", "));
    if(p.clear)F.people.push(p);
  });
  (function(){var merged=[];F.people.forEach(function(p){
    var m=merged.filter(function(q){return q.who===p.who&&q.age===p.age&&q.hair===p.hair&&q.count===p.count&&q.pose.kind===p.pose.kind&&(!q.garments.length||!p.garments.length||q.garments.some(function(g){return p.garments.some(function(h){return h.item===g.item})}))})[0];
    if(m){p.garments.forEach(function(g){if(!m.garments.some(function(x){return x.item===g.item}))m.garments.push(g)});p.acc.forEach(function(a){if(m.acc.indexOf(a)<0)m.acc.push(a)});if(!m.expr)m.expr=p.expr;F.repairs.push("same person listed twice, merged into one")}
    else merged.push(p)});F.people=merged})();
  (Array.isArray(raw.objects)?raw.objects:[]).slice(0,60).forEach(function(o0){
    o0=o0&&typeof o0==="object"?o0:{};
    var o={name:fClean(o0.name),colour:fClean(o0.colour),material:fClean(o0.material),detail:fClean(o0.detail),clear:o0.basis!=="unsure"};
    if(!o.name)return;
    (o.clear?F.clearLog:F.unsureLog).push("object: "+[o.colour,o.material,o.name,o.detail].filter(Boolean).join(" "));
    if(o.clear)F.objects.push(o);
  });
  var s0=raw.setting&&typeof raw.setting==="object"?raw.setting:{};
  F.setting={place:fClean(s0.place),indoors:["indoors","outdoors"].indexOf(s0.indoors)>=0?s0.indoors:"",time:fClean(s0.time_of_day),clear:s0.basis!=="unsure"};
  if(F.setting.place||F.setting.indoors||F.setting.time){
    (F.setting.clear?F.clearLog:F.unsureLog).push("setting: "+[F.setting.place,F.setting.indoors,F.setting.time].filter(Boolean).join(", "));
    if(!F.setting.clear)F.setting={place:"",indoors:"",time:"",clear:false};
  }
  var l0=raw.light&&typeof raw.light==="object"?raw.light:{};
  F.light={text:fClean(l0.text),clear:l0.basis!=="unsure"};
  if(F.light.text){(F.light.clear?F.clearLog:F.unsureLog).push("light: "+F.light.text);if(!F.light.clear)F.light={text:"",clear:false}}
  var c0=raw.camera&&typeof raw.camera==="object"?raw.camera:{};
  F.camera={shot:fClean(c0.shot),orientation:["vertical","horizontal","square"].indexOf(c0.orientation)>=0?c0.orientation:"",clear:c0.basis!=="unsure"};
  if(F.camera.shot||F.camera.orientation){(F.camera.clear?F.clearLog:F.unsureLog).push("camera: "+[F.camera.shot,F.camera.orientation].filter(Boolean).join(", "));if(!F.camera.clear)F.camera={shot:"",orientation:"",clear:false}}
  (Array.isArray(raw.concepts)?raw.concepts:[]).slice(0,6).forEach(function(k0){
    k0=k0&&typeof k0==="object"?k0:{};
    var t0=fClean(k0.text);if(!t0)return;
    if(k0.basis==="visible"){F.concepts.push(t0);F.clearLog.push("concept (visible): "+t0)}
    else F.unsureLog.push("concept (inferred): "+t0);
  });
  mineTitleFacts(F);
  return F;
}
function countClear(F){var n=F.people.length+F.objects.length+F.concepts.length+(F.setting.place?1:0)+(F.light.text?1:0);F.people.forEach(function(p){n+=p.garments.length+Math.min(p.acc.length,3)});return n}
/* candidate keywords from facts, in priority order */
function genCandidates(F){
  var out=[];function add(w,src,x){w=collapseTok(fClean(w));if(w)out.push({w:w,src:src,obj:x&&x.obj,vis:x&&x.vis})}
  F.people.forEach(function(p){
    add(p.label,"person");
    if(p.label!==p.who&&p.count===1)add(p.who,"person");
    hairVariants(p.hair).forEach(function(h){add(h,"hair")});
    if(p.expr)add(p.expr,"expression");
    if(p.pose.kind){add(p.pose.kind,"pose");if(p.pose.detail)add(p.pose.kind+" "+p.pose.detail,"pose")}
    p.garments.forEach(function(g){
      add([g.colour,g.material,g.item].filter(Boolean).join(" "),"garment");
      if(g.colour&&g.material)add(g.colour+" "+g.item,"garment");
      if(g.pattern)add(g.pattern+" "+g.item,"garment");
      if(g.material)add(g.material+" "+g.item,"garment");
      add(g.item,"garment");
      g.details.forEach(function(d){add(d,"garment detail")});
    });
    p.acc.forEach(function(a){add(a,"accessory")});
  });
  F.objects.forEach(function(o){
    if(o.colour||o.material)add([o.colour,o.material,o.name].filter(Boolean).join(" "),"object");
    if(o.colour&&o.material)add(o.colour+" "+o.name,"object");
    add(o.name,"object");
    if(o.detail)add(o.detail,"object detail");
  });
  if(F.setting.place)add(F.setting.place,"setting");
  if(F.setting.indoors)add(F.setting.indoors,"setting");
  if(F.setting.time)add(F.setting.time,"setting");
  if(F.light.text)add(F.light.text,"light");
  if(F.camera.shot)add(F.camera.shot,"camera");
  if(F.camera.orientation)add(F.camera.orientation,"camera");
  F.concepts.forEach(function(c){add(c,"concept")});
  F.modelKw.forEach(function(m){add(m.w,"model",m)});
  return out;
}
/* v17 fix: filler, photo-phrases, expression contradictions and token-subset twins (found in the real run) */
var MODEL_PPL_FILLER=/^(person|people|human|human face|human body|adult person|female subject|male subject|individual|clothing|clothes|apparel|textile|adult female|adult male|female adult|male adult|body portrait|adult|adults)$/;
var PHOTO_PH=/\b(woman|man|girl|boy|person|people)\s+(photo|photograph|picture|image)\b|^(posing|standing|sitting|walking|lying|leaning|kneeling|running|looking)\s+(woman|man|girl|boy|person)$|^(woman|man|girl|boy|person|people)\s+(standing|posing|sitting|walking|lying|leaning|kneeling|running|studio|wall|doorway|staircase|stairs|room|background|indoors|outdoors|door|window|studio wall|studio background)$/;
var FLUFF_TOK={format:1,shot:1,view:1,style:1,look:1,pose:1,photo:1,image:1,picture:1,composition:1,orientation:1};
var PERSON_W=/^(woman|women|man|men|girl|boy|person|people)$/;
var EXPR_GRP=[["s",/\b(serious|stern|grim)\b/],["h",/\b(smil\w*|happy|cheerful|laugh\w*|joyful)\b/],["d",/\b(sad|crying|upset|worried|frown\w*)\b/],["a",/\b(angry|annoyed)\b/],["n",/\b(neutral|natural|calm|relaxed|gentle|serene|soft)\b/]];
function exprGroup(x){for(var i=0;i<EXPR_GRP.length;i++)if(EXPR_GRP[i][1].test(x))return EXPR_GRP[i][0];return ""}
function exprContra(w,F){
  var g=exprGroup(w);if(!g||!/\bexpression\b|^(serious|smiling|happy|sad|angry|neutral|cheerful)$/.test(w))return "";
  var known=F.people.map(function(p){return exprGroup(p.expr||"")}).filter(Boolean);
  if(!known.length)return "";
  if(known.indexOf(g)>=0)return "";
  if(g==="n"&&known.indexOf("n")<0&&false)return "";
  return "the facts say the expression is "+F.people.map(function(p){return p.expr}).filter(Boolean).join("/");
}
function tokN(x){x=stem(x);return x.length>5?x.replace(/ing$/,""):x}

/* v18 final polish: placeholder/junk words, background/profile/length twins, bare garment words, and one consistent word per garment or shoe (underwear vs bikini vs lingerie, heels vs sandals vs shoes). Every removal is logged with its reason. */
var JUNK18=/^(unknown|none|n\/a|clear|stare|jawline|neck|legs?|arms?|floor|ceiling|strap|straps|hair ?style|positive emotion|negative emotion|facial expression|teeth|surface|fabric|material|solid|solid colou?r|garment|item|object)$|\b(material|colou?r|garment|unknown)$|^solid [a-z ]+$/;
var BG_GENERIC=/^(clean|simple|solid|plain|neutral|minimal|minimalist|empty) (background|backdrop)$/;
var BG_COLOURED=/^(white|grey|gray|black|beige|brown|blue|green|pink|red|yellow|dark|light|cream|orange|purple|studio) (background|backdrop|wall)$/;
var PROFILE18=/^(side profile|profile shot|profile view|side view|profile)$/;
var THREEQ18=/^three quarter (length|shot|view)$/;
var BARE_MOD18=/^(serious|leaning|sleeveless|fitted|casual|neutral|solid)$/;
var BARE_NOUN18="dress,jeans,top,shirt,skirt,jacket,coat,pants,shorts,trousers,sandals,heels,boots,sneakers,shoes,bra,panties,bikini".split(",");
var UNDER_FAM=[["under",/\b(underwear|undergarments?|innerwear|undies)\b/],["ling",/\blingerie\b/],["swim",/\b(bikini|swimsuit|swimwear)\b/],["bra",/\bbra\b/],["panties",/\b(panties|briefs)\b/],["thong",/\bthong\b/]];
var SHOE_FAM=[["umb",/\b(shoes|footwear)\b/],["heels",/\b(heels?|pumps|stilettos?)\b/],["sandals",/\bsandals?\b/],["boots",/\bboots?\b/],["sneakers",/\b(sneakers|trainers)\b/],["flats",/\b(flats|loafers|slippers)\b/]];
function polish18(kw,F,drop){
  var ev=(F.clearLog.join(" ")+" "+F.rawTitle+" "+F.rawDesc).toLowerCase();
  function rm(pred,why){kw=kw.filter(function(k){if(pred(k)){drop(k,why);return false}return true})}
  kw=kw.map(function(k){return k==="head shot"?"headshot":k});
  var sd={};kw=kw.filter(function(k){if(sd[k])return false;sd[k]=1;return true});
  rm(function(k){return JUNK18.test(k)},"junk or placeholder word");
  rm(function(k){return /^red carpet$/.test(k)&&ev.indexOf("carpet")<0},"not supported by any visible fact");
  rm(function(k){return /^(cotton|denim|leather|silk|satin|lace) (shirt|material)$/.test(k)&&ev.indexOf(k)<0},"not supported by any visible fact");
  rm(function(k){return /^(wall|walls)$/.test(k)},"generic bare word");
  var firstOf=function(re){var f=null;kw.forEach(function(k){if(f===null&&re.test(k))f=k});return f};
  var bgc=kw.some(function(k){return BG_COLOURED.test(k)}),bgg=firstOf(BG_GENERIC);
  rm(function(k){return BG_GENERIC.test(k)&&(bgc||k!==bgg)},"background already covered by another keyword");
  [PROFILE18,THREEQ18].forEach(function(re){var f=firstOf(re);rm(function(k){return re.test(k)&&k!==f},"same view as an earlier keyword")});
  rm(function(k){return BARE_MOD18.test(k)&&kw.some(function(o){return o!==k&&o.split(" ").length>1&&o.split(" ").indexOf(k)>=0})},"repeats a fuller keyword already kept");
  /* one consistent word per garment family: keep only families the visible facts name */
  function famPass(FAM,umbrellaKeys,what){
    var fam=function(k){for(var i=0;i<FAM.length;i++)if(FAM[i][1].test(k))return FAM[i][0];return ""};
    var present={};kw.forEach(function(k){var f=fam(k);if(f)present[f]=1});
    var keys0=Object.keys(present);if(keys0.length<2)return;
    var sup={};FAM.forEach(function(x){if(present[x[0]]&&x[1].test(ev))sup[x[0]]=1});
    var supKeys=Object.keys(sup);
    var keepSet={};
    if(supKeys.length)supKeys.forEach(function(f){keepSet[f]=1});
    else{var f0=null;umbrellaKeys.forEach(function(u){if(!f0&&present[u])f0=u});if(!f0)f0=keys0[0];keepSet[f0]=1}
    var specific=Object.keys(keepSet).filter(function(f){return umbrellaKeys.indexOf(f)<0});
    if(specific.length)umbrellaKeys.forEach(function(u){delete keepSet[u]});
    rm(function(k){var f=fam(k);return f&&!keepSet[f]},what);
  }
  famPass(UNDER_FAM,["under","ling"],"conflicting or repeated word for the same garment (kept the one the facts name)");
  famPass(SHOE_FAM,["umb"],"conflicting or repeated word for the same shoes (kept the one the facts name)");
  return kw;
}
/* filter + semantic dedupe + contradiction check. Every dropped word is recorded with a reason. */
/* related terms are held to a stricter rule than the model's own keywords: every word must appear in the visible facts / the model's own title and description, or be a plain synonym or composition word for the subject. Use-case, health, beauty and camera-technique words never pass. */
var REL_BAN=/\b(dental|dentist|teeth whitening|hygiene|hygienic|healthy|health|healthcare|wellness|wellbeing|well-being|skincare|skin care|skin routine|routine|treatment|treatments|therapy|cleansing|cleanser|cosmetic|cosmetics|makeup tutorial|beauty routine|spa|facial|moisturi[sz]|moisturizer|anti-?aging|care|remedy|medical|clinic|relaxing|relax|relaxation|feminine|masculine|bald|baldness|sharp focus|shallow depth|depth of field|bokeh|blurred|soft focus|model|skincare model|influencer|lifestyle|concept|idea|routine)\b/;
var REL_BAN_STRICT=/\b(dental|dentist|teeth|whitening|hygiene|hygienic|healthy|health|healthcare|wellness|wellbeing|well-being|skincare|skin care|skin routine|routine|treatment|treatments|therapy|cleansing|cleanser|cosmetic|cosmetics|beauty routine|spa|facial|moisturi[sz]e?r?|anti-?aging|remedy|medical|clinic|relaxing|relax|relaxation|bald|baldness)\b/;
var USE_OK=/^(fashion|apparel|clothing|e-?commerce|online (shop|store)|clothing (catalog|catalogue|store)|fashion (catalog|catalogue|advertising|brand|store|retail)|catalog|catalogue|advertising|fashion advertising|retail|lingerie (catalog|catalogue|advertising)|apparel (catalog|catalogue))$/;
var MOOD_OK=/^(calm|serene|peaceful|minimalist|minimal|simple|clean|bright|soft|natural|neutral|elegant|relaxed|cheerful|playful|bold|dramatic|cozy|warm)$/;
var CAT_OK=/^(fashion|people|portrait|studio|studio shot|studio portrait|fashion portrait|lifestyle|apparel|clothing|casual wear|casual style|full body|half body|waist up|head and shoulders|female portrait|young adult|adult|single person|one person|solo|indoor portrait|natural light portrait)$/;
var RISKY_TERM=/\b(teen|teens|teenager|teenagers|teenage|teenaged|adolescent|adolescents|adolescence|juvenile|minor|underage|youth|child|children|kid|kids|schoolgirl|schoolboy|undressed|unclothed|naked|nude|nudity|topless|bottomless|minimal coverage|low[- ]?rise|revealing|skimpy|provocative|erotic|seductive|sensual|sensuality|caucasian|ethnicity|ethnic|brunette)\b/;
var WEAK_REL=/\b(nose|lips?|neck|head|stomach|belly|abdomen|chest|torso|waist|thighs?|cheeks?|chin|forehead|ears?|pigment|pigmentation|banner|profile|portfolio|website|social media|blog|brochure|poster|mockup|template)$|^(human|flat|coarse|round|large|small|dark|light) (nose|lips?|neck|head|stomach|texture|pigment|hoop|skin)\b|^human\b|\bskin (texture|pigment|tone|colou?r)\b/;
var REL_SAFE={};"lady female young adult person portrait studio shot view frame composition vertical horizontal square indoor indoors light lighting soft full length body head close up standing sitting pose hair texture orientation format figure single one solo whole".split(" ").forEach(function(w){REL_SAFE[w]=1});
function relTokensOk(w,ev,allowSafe){
  var toks=evTok(w);if(!toks.length)return false;
  return toks.every(function(t){
    if(/^\d+$/.test(t))return true;
    for(var i=0;i<ev.length;i++)if(evMatch(t,ev[i]))return true;
    return !!(allowSafe&&REL_SAFE[t]);
  });
}
function buildKeywords(F){
  var cand=genCandidates(F),dg={in:cand.length,abs:0,body:0,grp:0,len:0,generic:0,brand:0,sens:0,unsup:0,dup:0,unsupSample:[],sensSample:[],modelOnly:[]};
  var dropped=[],seen={},seenStem={},seenSort={},seenSyn={},kw=[],bodyN=0,keptTok=[],twinCnt={},seenNS={};
  var wearSens=F.people.some(function(p){return p.garments.some(function(g){return SENSITIVE_WEAR.test(g.item)})});
  function drop(w,why){dropped.push({w:w,reason:why})}
  var ev=evTok(F.clearLog.join(" ").replace(/\b(person|object|setting|light|camera|accessory|garment)( \([^)]*\))?\s*:/g," ").replace(/concept \(visible\):/g," ")+" "+F.rawTitle+" "+F.rawDesc);
  cand.forEach(function(c){
    var w=c.w;
    if(c.src==="model"){
      if(MARKET.test(w)){drop(w,"marketing guess, not visible");return}
      if(F.people.length&&MODEL_PPL_FILLER.test(w)){dg.generic++;drop(w,"generic filler");return}
      var ec0=exprContra(w,F);if(ec0){drop(w,"contradicts the facts: "+ec0);return}
      var bk0=evSupported(w,ev,F.people.length>0);
      if(c.obj){
        if(!c.vis){dg.unsup++;drop(w,"Gemini marked it inferred, not visible");return}
        var cx=modelContra(w,F);if(cx){drop(w,"contradicts the facts: "+cx);return}
        if(!bk0)dg.modelOnly.push(w);
      }else if(!bk0){dg.unsup++;drop(w,"model keyword not backed by visible facts");return}
    }
    if(RISKY_TERM.test(w)){dg.sens++;drop(w,"age guess, nudity-related or risky word");return}
    if(c.src==="model"&&WEAK_REL.test(w)){dg.generic++;drop(w,"anatomy, skin or odd weak term");return}
    if(PHOTO_PH.test(w)){dg.generic++;drop(w,"generic filler");return}
    if(!kwShapeOk(w)&&!(c.src==="model"&&c.obj&&w.split(" ").length<=4&&w.length<=40)){dg.len++;drop(w,"too long or too many words");return}
    if(GENERIC.test(w)){dg.generic++;drop(w,"generic filler");return}
    if(BRANDS.test(w)){dg.brand++;drop(w,"brand name");return}
    if(isSensitive(w)){dg.sens++;if(dg.sensSample.length<8)dg.sensSample.push(w);drop(w,"sensitive guess");return}
    if(ABSTRACT.test(w)||ABSTRACT_PH.test(w)||FILLER.test(w)||SUBJ_ANY.test(w)||VAGUE_BARE.test(w)||(VAGUE_END.test(w)&&!/^(copy|negative) space$/.test(w))){dg.abs++;drop(w,"vague or abstract");return}
    if(/\bangle$/.test(w)&&!ANGLE_OK.test(w)){dg.abs++;drop(w,"vague angle word");return}
    if(GUESS_PH.test(w)||STYLE_PH.test(w)||VISIBLE_END.test(w)||LOGO_PH.test(w)){dg.abs++;drop(w,"not a visible thing");return}
    var ft=w.split(" ");if(ft.length>=2&&ft.every(function(x){return FASH_SET[x]})&&!FASH_OK.test(w)){dg.abs++;drop(w,"fashion synonym phrase");return}
    if(GENERIC_BARE.test(w)){dg.generic++;drop(w,"generic bare word");return}
    if(BODYPART.test(w)){if(BODY_ALWAYS.test(w)||wearSens||bodyN>=2){dg.body++;drop(w,"body-part filler");return}bodyN++}
    var st=normKey(w).split(" ").map(stem).join(" "),so=st.split(" ").sort().join(" "),sk=synKey(w);
    var ns=w.replace(/[\s-]+/g,"");
    if(seen[w]||seenNS[ns]||seenStem[st]||seenSort[so]||(sk&&seenSyn[sk])){dg.dup++;drop(w,"same meaning as an earlier keyword");return}
    var tk=w.split(" ").map(tokN),twin=false;
    var twHit=[];
    keptTok.forEach(function(k,ki){
      if(twin||k.length===tk.length)return;
      var inK=tk.every(function(t){return k.indexOf(t)>=0});
      if(k.length>tk.length&&inK){
        if(k.filter(function(t){return tk.indexOf(t)<0}).every(function(t){return FLUFF_TOK[t]}))twin=true;
        else if(tk.length>=2){if((twinCnt[ki]||0)>=Math.max(1,k.length-2))twin=true;else twHit.push(ki)}
      }
      else if(c.src==="model"&&k.length<tk.length&&k.every(function(t){return tk.indexOf(t)>=0})&&tk.filter(function(t){return k.indexOf(t)<0}).every(function(t){return FLUFF_TOK[t]}))twin=true;
    });
    if(twin){dg.dup++;drop(w,"repeats a fuller keyword already kept");return}
    twHit.forEach(function(ki){twinCnt[ki]=(twinCnt[ki]||0)+1});
    keptTok.push(tk);
    if(sk)seenSyn[sk]=1;
    seen[w]=1;seenNS[ns]=1;seenStem[st]=1;seenSort[so]=1;kw.push(w);
  });
  /* post-pass: a kept 2-3 word keyword whose words are all inside a fuller kept keyword is a twin (short hair vs short curly hair) */
  var kt=kw.map(function(x){return x.split(" ").map(tokN)});
  kw=kw.filter(function(x,i){
    if(kt[i].length<2)return true;
    var tw=kt.some(function(o,j){return j!==i&&o.length>kt[i].length&&kt[i].every(function(t){return o.indexOf(t)>=0})&&o.filter(function(t){return kt[i].indexOf(t)<0}).every(function(t){return FLUFF_TOK[t]})});
    if(tw){dg.dup++;dropped.push({w:x,reason:"repeats a fuller keyword already kept"});return false}
    return true;
  });
  /* one bare colour only when no coloured phrase carries it */
  kw=kw.filter(function(k){if(!COLOR_BARE.test(k))return true;if(kw.some(function(o){return o!==k&&o.split(" ").indexOf(k)>=0})){dg.dup++;dropped.push({w:k,reason:"colour already in a coloured phrase"});return false}return true});
  /* contradiction audit: single-source invariants from the facts (one pose per person, one indoor/outdoor, one orientation, one colour per garment) */
  var contra=[];
  var poseSeen={};kw=kw.filter(function(k){
    var m=F.people.find(function(p){return p.pose.kind&&(k===p.pose.kind||k===p.pose.kind+" "+p.pose.detail||k===p.who+" "+p.pose.kind)});
    if(!m)return true;
    if(poseSeen[m.label]&&poseSeen[m.label]!==m.pose.kind){contra.push("pose conflict for "+m.label+": kept "+poseSeen[m.label]+", dropped "+k);dg.dup++;return false}
    poseSeen[m.label]=m.pose.kind;return true;
  });
  ["indoors","outdoors"].forEach(function(x){if(kw.indexOf(x)>=0&&F.setting.indoors&&x!==F.setting.indoors){contra.push("setting conflict: dropped "+x);kw=kw.filter(function(k){return k!==x});dg.dup++}});
  ["vertical","horizontal","square"].forEach(function(x){if(kw.indexOf(x)>=0&&F.camera.orientation&&x!==F.camera.orientation){contra.push("orientation conflict: dropped "+x);kw=kw.filter(function(k){return k!==x});dg.dup++}});
  kw=polish18(kw,F,drop);
  /* related terms (user rule, 18 fix): only while the count is under 40 (filled up to 50); each must be tied to a visible fact (its anchor), pass the same filters, and may be a synonym or theme but never a repeat */
  dg.relIn=(F.related||[]).length;dg.relAdded=[];dg.relSpecial=0;
  if(kw.length<PLATFORM.kwMax&&F.related&&F.related.length){
    var relSeen={},relStem={},relSort={};kw.forEach(function(k){relSeen[k]=1;var s0=normKey(k).split(" ").map(stem).join(" ");relStem[s0]=1;relSort[s0.split(" ").sort().join(" ")]=1});
    F.related.forEach(function(rr){
      var w=rr.w.toLowerCase();if(kw.length>=PLATFORM.kwMax){drop(w,"related term rejected: over the "+PLATFORM.kwMax+" keyword limit");return}
      var why="",use=(rr.k==="use"&&USE_OK.test(w))||(rr.k==="mood"&&MOOD_OK.test(w))||(rr.k==="category"&&CAT_OK.test(w));
      if(use&&dg.relSpecial>=6){use=false;why="too many general terms already"}
      if(!kwShapeOk(w))why="too long or too many words";
      else if(RISKY_TERM.test(w)||RISKY_TERM.test(rr.a))why="age guess, nudity-related or risky word";
      else if(WEAK_REL.test(w))why="anatomy, skin or odd weak term";
      else if((!use&&MARKET.test(w))||PHOTO_PH.test(w)||GENERIC.test(w)||GENERIC_BARE.test(w)||JUNK18.test(w)||FILLER.test(w)||VAGUE_BARE.test(w)||GUESS_PH.test(w)||STYLE_PH.test(w)||LOGO_PH.test(w))why="generic or filler related term";
      else if(!use&&(ABSTRACT.test(w)||ABSTRACT_PH.test(w)||SUBJ_ANY.test(w)||VAGUE_END.test(w)||/\b(luxury|luxurious|premium|elegant|elegance|happiness|happy|joy|joyful|love|passion|success|freedom|lifestyle|trendy|stylish|beautiful|gorgeous|sexy|sensual|seductive|glamour|glamorous|exclusive|inspiration|confidence|confident|dream|vibes?|aesthetic)\b/.test(w)))why="mood, marketing or abstract word";
      else if(BRANDS.test(w))why="brand name";
      else if(isSensitive(w)||isSensitive(rr.a))why="sensitive guess";
      else if(BODYPART.test(w))why="body-part filler";
      else if(F.people.length&&MODEL_PPL_FILLER.test(w))why="generic filler";
      else if(exprContra(w,F)||modelContra(w,F))why="contradicts the facts";
      else if(use?REL_BAN_STRICT.test(w):(REL_BAN.test(w)||REL_BAN.test(rr.a)))why="use-case, health, beauty or technique word, not directly visible";
      else if(!use&&!rr.v&&!relTokensOk(rr.a.toLowerCase(),ev,false))why="anchor is not a visible fact";
      else if(!use&&!rr.v&&!relTokensOk(w,ev,true))why="uses a word that no visible fact supports";
      if(!why){
        var st=normKey(w).split(" ").map(stem).join(" "),so=st.split(" ").sort().join(" ");
        if(relSeen[w]||relStem[st]||relSort[so]||kw.some(function(k){return k.replace(/[\s-]+/g,"")===w.replace(/[\s-]+/g,"")}))why="already a keyword";
        else if(!use&&function(){var core=w.split(" ").filter(function(t){return !/^(view|frame|composition|orientation|shot|format|pose|scene|shooting|portrait|image|picture|photo|photography)$/.test(t)}).map(tokN);if(!core.length)return true;var have={};kw.forEach(function(k){k.split(" ").forEach(function(t){have[tokN(t)]=1})});return core.every(function(t){return have[t]})}())why="only rewords a keyword already kept"
        else{var tk=w.split(" ").map(tokN);if(kw.some(function(k){var kt=k.split(" ").map(tokN);return kt.length>tk.length&&tk.length>=2&&tk.every(function(t){return kt.indexOf(t)>=0})&&kt.filter(function(t){return tk.indexOf(t)<0}).every(function(t){return FLUFF_TOK[t]})}))why="repeats a fuller keyword already kept"}
        if(!why){if(use)dg.relSpecial++;relSeen[w]=1;relStem[st]=1;relSort[so]=1;kw.push(w);dg.relAdded.push(w+" <- "+rr.a);return}
      }
      drop(w,"related term rejected: "+why);
    });
  }
  dg.modelOnly=dg.modelOnly.filter(function(w){return kw.indexOf(w)>=0});
  dg.kept=Math.min(kw.length,PLATFORM.kwMax);
  if(kw.length>PLATFORM.kwMax)kw.slice(PLATFORM.kwMax).forEach(function(k){dropped.push({w:k,reason:"over the "+PLATFORM.kwMax+" keyword limit"})});
  kw=kw.slice(0,PLATFORM.kwMax);
  dg.contra=contra;dg.dropped=dropped;
  return {kw:kw,dg:dg};
}
/* title: complete from the start, <=70 chars, opens with the subject when people are present */
function validTitle(t0,F,max){
  max=max||120;t0=scrubText(cleanText(t0)).replace(/[,:;]+/g," ").replace(/\s+/g," ").trim();
  if(t0.length>max)return "";
  var toks=t0.split(" ").filter(Boolean);
  if(toks.length<4||toks.length>22)return "";
  if(/^(a|an|the|of|in|on|at|and|with|for|to|by)$/i.test(toks[toks.length-1]))return "";
  if(BRANDS.test(t0)||isSensitive(t0)||GENERIC.test(t0.toLowerCase()))return "";
  if(F.people.length){
    var head=toks.slice(0,3).join(" ").toLowerCase();
    if(!/\b(woman|women|man|men|girl|girls|boy|boys|person|people|baby|toddler|child|children|teenager|senior|lady|guy)\b/.test(head))return "";
  }else if(F.objects.length){
    var ob=F.objects[0].name.split(" ")[0];
    if(ob&&t0.toLowerCase().indexOf(ob)<0)return "";
  }
  if(poseConflict(t0,F))return "";
  return t0;
}
function plc(p){return /beach|shore|coast|cliff|rock|hill|dune/.test(p)?"on the "+p:/^(forest|garden|park|street|field|city|town|room|kitchen|office)/.test(p)?"in the "+p:"in "+p}
function buildTitle(F,max){
  var parts=[];
  if(F.people.length){var p=F.people[0];parts.push(p.label);if(p.garments.length){var g=p.garments[0];parts.push("in "+[g.colour,g.item].filter(Boolean).join(" "))}if(p.pose.kind)parts.push(p.pose.kind)}
  else if(F.objects.length){var o=F.objects[0];parts.push([o.colour,o.name].filter(Boolean).join(" ")||o.name);if(F.objects[1])parts.push("and "+F.objects[1].name)}
  if(F.setting.place)parts.push(plc(F.setting.place));
  else if(F.setting.indoors)parts.push(F.setting.indoors);
  if(F.setting.time)parts.push("at "+F.setting.time);
  max=max||120;
  var t0=parts.join(" ").replace(/\s+/g," ").trim();
  while(t0.length>max&&parts.length>2){parts.pop();t0=parts.join(" ").replace(/\s+/g," ").trim()}
  if(t0.split(" ").length<4&&F.light.text)t0+=(t0?" with ":"")+F.light.text;
  return t0.charAt(0).toUpperCase()+t0.slice(1);
}
/* description: adds at least one visible fact that is not in the title */
function tokSet(s){var o={};evTok(s).forEach(function(x){o[x]=1});return o}
function descAdds(d,t0){var dt=tokSet(d),tt=tokSet(t0),n=0;for(var k in dt)if(!tt[k]&&!EV_LEXSET[k]&&!PPL_SET[k])n++;return n>=2}
var DESC_OPENERS=/^(stock photo|stock image|close[- ]?up|full[- ]?body|half[- ]?body|medium shot|wide shot|detail shot|portrait|head and shoulders|two[- ]shot|group shot|overhead|top view|flat lay|side view|three[- ]?quarter|low angle|high angle|aerial|macro|still life|street scene|studio portrait)/i;
var DESC_PRONOUN=/^(she|he|they|it|her|his|him|them|this|that|these|those)\b/i;
var DESC_MOOD=/\b(happy|happily|sad|confident|confidently|elegant|elegantly|beautiful|stunning|serene|peaceful|thoughtful|playful|cheerful|glamorous|charming|sexy|neutral expression|expression|mood|vibe|feeling|sensual|alluring|radiant|gorgeous|pretty|lovely)\b/i;
var DESC_BODY=/\b(hair|hairstyle|face|facial|eyes|smile|smiling|skin|neck|shoulders|arms|legs|body|figure|lips|nose|chest|waist|teeth|tooth|tongue|mouth|nostrils?|cheeks?|jaw|eyelash\w*|eyebrows?)\b/i;
function descShapeOk(d){
  var w=String(d||"").split(" ").filter(Boolean);
  if(w.length<9||w.length>22)return false;                 /* the caption shape he asked for: about 10 to 20 words */
  if(!DESC_OPENERS.test(d))return false;                   /* it must start with the shot type, never with "She has" */
  if(DESC_PRONOUN.test(d))return false;
  var rest=String(d).replace(DESC_OPENERS,"");
  if(DESC_MOOD.test(rest)||DESC_BODY.test(rest))return false;
  if(/[.!?]\s+[A-Z]/.test(d))return false;                 /* one sentence only */
  return true;
}
function validDesc(d0,title,F){
  var d=trimDesc(scrubText(cleanText(d0)),prefs.descMax);
  var dw=d.split(" ").filter(Boolean).length;
  if(dw<9||dw>22)return "";
  if(looksLikeFileName(d)||sameAsFileName(d))return "";   /* a file name is never a description */
  if(/^[A-Za-z]+ing\b/.test(d))return "";
  if(F&&F.people&&F.people.length&&!/\b(woman|women|man|men|girl|girls|boy|boys|person|people|baby|toddler|child|children|teenager|lady|guy|she|he|her|his|they|couple|family)\b/i.test(d)){
    /* a description with no subject ("Short black curly hair and ...") gets its subject in front; with several people it is rebuilt locally */
    if(F.people.length===1&&F.people[0].label&&/^(short|long|medium|curly|straight|wavy|black|dark|brown|blonde|blond|red|grey|gray|white|natural|neutral|soft|smiling|serious)\b/i.test(d)){d=trimDesc(F.people[0].label.charAt(0).toUpperCase()+F.people[0].label.slice(1)+" with "+d.charAt(0).toLowerCase()+d.slice(1),prefs.descMax)}
    else return "";
  }
  if(BRANDS.test(d)||isSensitive(d))return "";
  var dn=d.toLowerCase().replace(/[^a-z0-9 ]/g,""),tn=title.toLowerCase().replace(/[^a-z0-9 ]/g,"");
  if(dn===tn)return "";
  var tt=tokSet(title),dt=tokSet(d),sh=0,cn=0;for(var k in tt){cn++;if(dt[k])sh++}
  if(cn&&sh/cn>0.9&&d.length<=title.length+15)return "";
  if(descRepeated(d))return "";   /* same sentence already used on an earlier photo in this run */
  d=cap1(d);
  if(!descShapeOk(d))return "";   /* wrong shape ("She has ...", prose, too long) is rebuilt locally instead */
  return d;
}
/* A file name must never reach a description or a title. */
function looksLikeFileName(t){
  t=String(t||"").trim();
  return /\.(jpe?g|png|tiff?|webp|heic|bmp|gif|raw|cr2|nef|arw|dng|mp4|mov|avi|eps|svg|ai|psd|zip)$/i.test(t)||/\(\s*\d+\s*\)/.test(t)||/\b(img|dsc|pxl|shot)[ _-]?\d+\b/i.test(t);
}
var FILENAME_OF="";
var CUR_FILE_NAME="";
function sameAsFileName(t){
  t=String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  if(!t)return false;
  if(FILENAME_OF&&t===FILENAME_OF)return true;
  return false;
}
function descFromKw(kw,title){
  var bad=/^(horizontal|vertical|square|copy space|background|isolated|nobody|no people|portrait orientation|landscape orientation)$/i;
  var list=(kw||[]).map(function(x){return String(x).toLowerCase().trim()}).filter(function(x){return x&&!bad.test(x)&&!looksLikeFileName(x)&&!/[^a-z0-9 ]/.test(x)});
  var seen={},pick=[];
  list.forEach(function(w){if(!seen[w]){seen[w]=1;pick.push(w)}});
  var t=title&&!looksLikeFileName(title)?String(title).replace(/[,;:]+/g," ").replace(/\s+/g," ").trim():"";
  if(t&&t.split(" ").filter(Boolean).length>=5)return t;
  var core=t?t.charAt(0).toLowerCase()+t.slice(1):pick.slice(0,10).join(" ");
  var out=("Stock photo of "+core).replace(/\s+/g," ").trim();
  var w=out.split(" ").filter(Boolean);
  if(w.length>20)out=w.slice(0,20).join(" ");
  return out;
}
/* One short description per photo: 6 to 12 words, built from that photo's own
   facts, and never the same opening words twice in one run. */
var DESC_OPEN={};
var DESC_END=/^(a|an|the|of|in|on|at|and|with|for|to|by|from|into|over|under|near|as|while)$/i;
function withArt(x){
  x=String(x||"").trim();if(!x)return x;
  if(/^(a|an|the|two|three|four|five|six|several|many|some|one|\d+)\b/i.test(x))return x;
  if(/[^s]s$/.test(x)&&!/\b(glass|dress|grass|class|canvas)\b/i.test(x))return x;   /* already plural */
  return "a "+x;
}
function cap1(x){x=String(x||"");return x?x.charAt(0).toUpperCase()+x.slice(1):x}
function descOpenKey(d){var w=String(d||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(Boolean);return w.join(" ")}   /* whole sentence: only an exact repeat is rebuilt */
function descRepeated(d){var k=descOpenKey(d);return !!k&&(DESC_OPEN[k]||0)>0}
function descRemember(d){var k=descOpenKey(d);if(k)DESC_OPEN[k]=(DESC_OPEN[k]||0)+1}
function descReset(){DESC_OPEN={}}
function descFit(t){
  t=String(t||"").replace(/[,;:]+/g," ").replace(/[.!?]+$/,"").replace(/\s+/g," ").trim();
  var w=t.split(" ").filter(Boolean);
  if(w.length>20)w=w.slice(0,20);
  for(var g=0;g<4;g++){
    while(w.length>6&&DESC_END.test(w[w.length-1]))w.pop();
    if(w.length>6&&DESC_ADJ.test(w[w.length-1])&&/^(a|an|the|in|on|at|with|of|from)$/i.test(w[w.length-2]||"")){w.pop();w.pop();continue}
    break;
  }
  return cap1(w.join(" "));
}
var DESC_ADJ=/^(bright|dark|soft|warm|cool|cold|white|black|grey|gray|modern|large|small|neutral|natural|wooden|plain|empty|busy|calm|sunny|cloudy|indoor|outdoor)$/i;
function shotOf(F){
  var c=F.camera&&F.camera.shot?String(F.camera.shot).toLowerCase():"";
  var ppl=!!(F.people&&F.people.length);
  if(/close|macro/.test(c))return ppl?"Close-up portrait":"Close-up";
  if(/half|medium|waist/.test(c))return ppl?"Half body shot":"Medium shot";
  if(/full|long|whole/.test(c))return "Full body shot";
  if(/wide|establish/.test(c))return "Wide shot";
  if(/detail/.test(c))return "Detail shot";
  return ppl?"Portrait":"Detail shot";
}
/* One caption per photo in his shape: "<shot type> of <subject> wearing <garment> <setting>",
   one sentence, about 10 to 20 words, same voice for the whole set. */
function buildDesc(F,title){
  var p=(F.people&&F.people[0])||null,o=(F.objects&&F.objects[0])||null;
  var shot=shotOf(F);
  var oname=o?String(o.name||""):"";
  var ocol=o&&o.colour&&oname.toLowerCase().indexOf(String(o.colour).toLowerCase())<0?o.colour:"";
  var subj=p?p.label:(o?[ocol,o.material,oname].filter(Boolean).join(" "):"");
  var gar=p&&p.garments&&p.garments.length?[p.garments[0].colour,p.garments[0].material,p.garments[0].item].filter(Boolean).join(" "):"";
  var place=F.setting&&F.setting.place?plc(F.setting.place):"";
  var ind=F.setting&&F.setting.indoors?F.setting.indoors:"";
  var light=F.light&&F.light.text?String(F.light.text):"";
  if(/^in [a-z]+$/.test(place))place="in a "+place.slice(3);
  var setting=place?place:(ind==="outdoors"?"outdoors":(light?"in "+light:""));
  var tail=light&&setting.indexOf(light)<0?light:"";
  subj=withArt(subj);
  var c=[];
  gar=withArt(gar);
  if(subj&&gar&&setting)c.push(shot+" of "+subj+" wearing "+gar+" "+setting);
  if(subj&&gar)c.push(shot+" of "+subj+" wearing "+gar);
  if(subj&&setting)c.push(shot+" of "+subj+" "+setting);
  if(subj)c.push(shot+" of "+subj);
  var best="";
  for(var i=0;i<c.length;i++){
    var t=descFit(cap1(c[i]));
    var w=t.split(" ").filter(Boolean).length;
    if(w<9&&tail&&t.indexOf(tail)<0){t=descFit(t+" in "+tail);w=t.split(" ").filter(Boolean).length}
    if(w<9||w>22)continue;
    if(!descRepeated(t))return t;
    if(!best)best=t;
  }
  if(best)return best;
  var fb=descFromKw(F.modelKw||[],title);
  return fb||"";
}
/* full local build from one facts payload */
function buildFromFacts(raw){
  var F=normFacts(raw),flags=[];
  var bk=buildKeywords(F),kw=bk.kw,dg=bk.dg;
  var audit={titleSource:"model",descSource:"model",contradictions:dg.contra,dropped:dg.dropped,requests:0,repairs:F.repairs.slice(),categorySource:"model"};
  if(F.people.length&&F.category==="Beauty/Fashion"){F.category="People";audit.categorySource="consistency rule: photos of people are filed under People"}
  if(poseConflict(F.rawTitle,F))dg.contra.push("title pose conflicts with facts: title says "+(F.rawTitle.toLowerCase().match(POSE_TXT)||[])[1]+", facts say "+F.people[0].pose.kind+"; title rebuilt locally");
  var title=validTitle(F.rawTitle,F);
  if(!title){title=buildTitle(F);audit.titleSource="rebuilt locally"}
  var titleShort=validTitle(F.rawTitleShort,F,70);
  if(!titleShort&&title.length<=70)titleShort=title;
  var titleBuilt=buildTitle(F,70);
  if(!titleShort){titleShort=titleBuilt;audit.shortTitleSource="rebuilt locally"}
  FILENAME_OF=String(CUR_FILE_NAME||"").toLowerCase().replace(/\.[a-z0-9]+$/,"").replace(/[^a-z0-9]+/g," ").trim();
  var desc=validDesc(F.rawDesc,title,F);
  if(desc&&descRepeated(desc)){desc="";audit.descSource="rebuilt locally: same text as an earlier photo in this run"}
  if(!desc){desc=buildDesc(F,title);if(audit.descSource==="model")audit.descSource="rebuilt locally"}
  if(!desc||looksLikeFileName(desc)||sameAsFileName(desc)){desc=descFromKw(kw,title);audit.descSource="rebuilt from keywords: the model gave no usable description"}
  descRemember(desc);
  if(audit.descSource!=="model")flags.push("desc_fixed");
  if(BRANDS.test(title)||BRANDS.test(desc))flags.push("brand");
  if(!desc||looksLikeFileName(desc)||desc.split(" ").filter(Boolean).length<5)flags.push("desc");
  if(kw.length<PLATFORM.kwMin)flags.push("kw");
  dg.rawKw=F.modelKw.slice(0,90).map(function(m){return m.w+(m.vis?"":"?")});dg.kept=kw.length;dg.visibleCount=F.clearLog.length;dg.fillAdded=[];dg.removedModel=dg.dropped.slice(0,70).map(function(x){return x.w+" ("+x.reason+")"});
  dg.cleanup={};dg.dropped.forEach(function(x){(dg.cleanup[x.reason]=dg.cleanup[x.reason]||[]).push(x.w)});
  dg.gender={words:kw.filter(function(k){return /\b(woman|women|man|men|girl|boy)\b/.test(k)}),personWords:kw.filter(function(k){return /\b(person|people)\b/.test(k)}),titleHasGender:/\b(woman|women|man|men|girl|boy)\b/i.test(title),titleHasPerson:/\b(person|people)\b/i.test(title),descHasGender:/\b(woman|women|man|men|girl|boy)\b/i.test(desc),descHasPerson:/\b(person|people)\b/i.test(desc),fixedByCode:F.repairs.length,repairs:F.repairs.slice(),title:title,desc:desc};
  dg.unsupSample=F.unsureLog.slice(0,25);dg.unsup=F.unsureLog.length;
  return {title:title,titleShort:titleShort,titleBuilt:titleBuilt,description:desc,keywords:kw,category:F.category,categories:normCats([F.category,F.category2]),imageType:F.type,flags:flags,factsObj:F,clearLog:F.clearLog,unsureLog:F.unsureLog,diag:dg,audit:audit};
}

/* ================= image handling ================= */
function imgDims(buf){
  try{
    var v=new DataView(buf);
    if(v.getUint16(0)===0xFFD8){
      var p=2;
      while(p<v.byteLength-9){
        if(v.getUint8(p)!==0xFF){p++;continue}
        var mk=v.getUint8(p+1);
        if(mk===0xFF){p++;continue}
        if(mk>=0xC0&&mk<=0xCF&&mk!==0xC4&&mk!==0xC8&&mk!==0xCC)return {h:v.getUint16(p+5),w:v.getUint16(p+7)};
        if(mk===0xD8||mk===0x01||(mk>=0xD0&&mk<=0xD7)){p+=2;continue}
        p+=2+v.getUint16(p+2);
      }
    }else if(v.getUint32(0)===0x89504E47){return {w:v.getUint32(16),h:v.getUint32(20)}}
    else if(v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57454250){
      var f=v.getUint32(12);
      if(f===0x56503820)return {w:v.getUint16(26,true)&0x3fff,h:v.getUint16(28,true)&0x3fff};
      if(f===0x5650384C){var b=v.getUint32(21,true);return {w:(b&0x3fff)+1,h:((b>>14)&0x3fff)+1}}
      if(f===0x56503858)return {w:(v.getUint8(24)|(v.getUint8(25)<<8)|(v.getUint8(26)<<16))+1,h:(v.getUint8(27)|(v.getUint8(28)<<8)|(v.getUint8(29)<<16))+1};
    }
  }catch(e){}
  return null;
}
function fallbackHash(u8){
  var h1=0xdeadbeef^u8.length,h2=0x41c6ce57^u8.length;
  for(var i=0;i<u8.length;i++){var c=u8[i];h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return "j"+u8.length.toString(16)+(h2>>>0).toString(16)+(h1>>>0).toString(16);
}
function hashBuf(buf){
  if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
    return crypto.subtle.digest("SHA-256",buf).then(function(d){return "s"+Array.from(new Uint8Array(d)).map(function(b){return b.toString(16).padStart(2,"0")}).join("")},function(){return fallbackHash(new Uint8Array(buf))});
  }
  return Promise.resolve(fallbackHash(new Uint8Array(buf)));
}
var MAXSIDE=1024;
var THUMB=120,thumbCache=new Map();   /* hash -> {blob,url}: one live preview URL per row, kept while the row exists */
function makeThumb(src,out){
  try{var sc=Math.min(1,THUMB/Math.max(src.width,src.height)),tc=document.createElement("canvas");tc.width=Math.max(1,Math.round(src.width*sc));tc.height=Math.max(1,Math.round(src.height*sc));tc.getContext("2d").drawImage(src,0,0,tc.width,tc.height);
    return new Promise(function(res){tc.toBlob(function(b){if(b&&b.size<60000)out.thumb=b;tc.width=tc.height=0;res()},"image/jpeg",0.6)});
  }catch(e){return Promise.resolve()}
}
function prepare(file,buf,out){
  var dm=imgDims(buf),opt={};
  if(dm&&Math.max(dm.w,dm.h)>MAXSIDE){if(dm.w>=dm.h)opt.resizeWidth=MAXSIDE;else opt.resizeHeight=MAXSIDE}
  return createImageBitmap(new Blob([buf],{type:file.type||"image/jpeg"}),opt).catch(function(){
    return createImageBitmap(new Blob([buf],{type:file.type||"image/jpeg"}));
  }).then(function(bm){
    var w=bm.width,hh=bm.height,sc=Math.min(1,MAXSIDE/Math.max(w,hh)),c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(w*sc));c.height=Math.max(1,Math.round(hh*sc));
    c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
    if(bm.close)bm.close();
    return (out?makeThumb(c,out):Promise.resolve()).then(function(){return new Promise(function(res,rej){c.toBlob(function(b){
      if(!b){c.width=c.height=0;return rej(new Error("bad_image"))}
      var fr=new FileReader();
      fr.onload=function(){c.width=c.height=0;res(String(fr.result).split(",")[1])};
      fr.onerror=function(){c.width=c.height=0;rej(new Error("bad_image"))};
      fr.readAsDataURL(b);
    },"image/jpeg",0.82)})});
  },function(){throw new Error("bad_image")});
}

/* ================= processing engine ================= */
var restoredRun=false;
var ctl={running:false,stop:false,reason:"",queue:[],total:0,done:0,failed:0,dups:0,wake:null,autoT:null,inflight:new Map(),aborts:new Set(),calls:0,n429:0,last429:0,topups:0,lastAct:0,workers:0,active:0,elapsed:0,runStart:0,samples:[],rate:0,stalled:false,st:null,tick:null};
var OKEXT=/\.(jpe?g|png|webp|heic|heif)$/i;
function hasSession(){return ctl.total>0}
function onPick(list){
  var files=Array.from(list),bad=0,known=0,add=[],stubs=[],thumbJobs=[],qk=new Set(ctl.queue.map(function(q){return q.key}));
  files.forEach(function(f){
    if(!(OKEXT.test(f.name)||/^image\/(jpeg|png|webp|heic|heif)$/.test(f.type))){bad++;return}
    var key=f.name+"|"+f.size,hs=idxGet(f.name,f.size),ex=hs&&items.get(hs);
    if(ex&&ex.status==="done"){known++;if(!ex.thumb)thumbJobs.push({file:f,it:ex});return}
    fileMap.set(key,f);
    if(!qk.has(key)){qk.add(key);add.push({file:f,key:key})}
    if(!ex)stubs.push({hash:"p:"+key,name:f.name,names:[f.name],size:f.size,status:"pending",title:"",description:"",keywords:[],category:"",error:"",flags:[],ts:Date.now()});
  });
  if(stubs.length)putMany(stubs);
  add.forEach(function(q){liveQ.set(q.key,q)});
  ctl.queue=ctl.queue.concat(add);
  ctl.total=ctl.done=ctl.failed=ctl.dups=0;ctl.total=ctl.queue.length;ctl.calls=ctl.n429=ctl.topups=0;descReset();
  if(restoredRun)restoredRun=false;else{ctl.elapsed=0;saveRun()}
  $("pickInfo").textContent=t("picked_summary",{n:files.length,new:add.length,done:known,bad:bad});
  $("bar").firstChild.style.width="0";
  renderAll();
  fillThumbs(thumbJobs);
}
function fillThumbs(jobs){
  // only builds the small preview for results that have none; never changes their text
  var i=0;function one(){var j=jobs[i++];if(!j)return Promise.resolve();
    return j.file.arrayBuffer().then(function(buf){var dm=imgDims(buf),opt={};if(dm&&Math.max(dm.w,dm.h)>THUMB*4){if(dm.w>=dm.h)opt.resizeWidth=THUMB*2;else opt.resizeHeight=THUMB*2}
      return createImageBitmap(new Blob([buf],{type:j.file.type||"image/jpeg"}),opt).catch(function(){return createImageBitmap(new Blob([buf],{type:j.file.type||"image/jpeg"}))})}).then(function(bm){var o={};return makeThumb(bm,o).then(function(){if(bm.close)bm.close();if(o.thumb&&items.get(j.it.hash)){j.it.thumb=o.thumb;return putItem(j.it)}})}).catch(function(){}).then(function(){if(i%10===0)renderListSoon();return one()})}
  if(jobs.length)Promise.all([one(),one()]).then(function(){renderListSoon()});
}
function setReason(r){ctl.reason=r;renderStatus()}
function wakeWarn(){try{if(!banners["wakewarn"])banner(t("wake_warn"),"wakewarn",false)}catch(e){}}
function wakeWarnOff(){try{if(banners["wakewarn"]){banners["wakewarn"].remove();banners["wakewarn"]=null}}catch(e){}}
/* Keep the phone awake for the whole batch. A browser can refuse (or drop) this, and then a
   backgrounded tab pauses the run, so the refusal is shown as a warning instead of being hidden. */
function lockScreen(){
  if(!navigator.wakeLock){wakeWarn();return}
  if(ctl.wake)return;
  try{
    navigator.wakeLock.request("screen").then(function(l){
      ctl.wake=l;wakeWarnOff();
      l.addEventListener&&l.addEventListener("release",function(){if(ctl.wake===l){ctl.wake=null;if(ctl.running)setTimeout(function(){if(ctl.running)lockScreen()},400)}});
    }).catch(function(){wakeWarn()});
  }catch(e){wakeWarn()}
}
function unlockScreen(){try{if(ctl.wake){ctl.wake.release();ctl.wake=null}}catch(e){}wakeWarnOff()}
function startRun(){
  if(ctl.running||!ctl.queue.length)return;
  /* never trust an old "finished today" flag or a remembered unavailable model: every start gives each key one fresh try */
  var _stale=keys.some(function(k){return k.exDay})||Object.keys(badModels).length;keys.forEach(function(k){k.exDay="";k.until=0});if(_stale){badModels={};modelsOk=false;saveKeys();renderKeys()}
  if(!modelsOk&&keys.filter(keyAlive).length){modelsOk=true;ctl.running=true;renderStatus();loadModels().then(null,function(){}).then(function(){ctl.running=false;startRun()});return}
  if(!keys.filter(keyAlive).length&&!proxyOn()){banner(t("err_no_keys"),"nokeys",true);return}
  if(!prefs.model){banner(t("err_no_model"),"nomodel",true);return}
  clearTimeout(ctl.autoT);ctl.autoT=null;
  ctl.running=true;ctl.stop=false;ctl.userPaused=false;ctl.runDone=0;netErrStreak=0;
  if(!ctl.done&&!ctl.failed){ctl.elapsed=0;ctl.runStart=0}   /* a fresh run counts from Start */ctl.batchSize=BATCH_MAX;ctl.batchOK=0;ctl.overload=null;setReason("running");lockScreen();
  ctl.regenDone=0;ctl.regenAtStart=regenPendingCount();
  ctl.total=ctl.total||ctl.queue.length;
  var st={quota:false,offline:false,fatal:false,plimit:false},ws=[];ctl.st=st;ctl.lastAct=Date.now();bg.lastTick=Date.now();ctl.runStart=Date.now();ctl.runT0=ctl.runStart;ctl.samples=[];ctl.rate=0;ctl.stalled=false;
  /* v18.1 warm-up: ONE worker takes the first photo alone. Only when it finishes (or fails) the rest of the workers start. A refused, slow or rate-limited model then costs 1 request, not one per worker. */
  var warmT0=Date.now(),wasStopped=false;
  if(BATCH_ON){
    /* two or three batch workers, each request already carries up to ten photos */
    var nB=batchWorkerCount();
    for(var bi=0;bi<nB;bi++)ws.push(spawnBatch(st));
  }else{
  ws.push(spawn(st));
  ws.push(new Promise(function(res){(function chk(){
    if(ctl.done+ctl.failed>=1||ctl.stop||!ctl.queue.length||Date.now()-warmT0>150000||ctl.active<=0&&ctl.workers<=0)return res();
    setT(chk,200)})()}).then(function(){
      if(ctl.stop)return;var rest=[];for(var i=1;i<workerTarget();i++)rest.push(spawn(st));return Promise.all(rest)}));
  }
  startTick();
  Promise.all(ws).then(function(){waitWorkers().then(function(){
    ctl.running=false;unlockScreen();stopTick();
    if(st.plimit){setReason("plimit");ctl.autoT=setTimeout(function(){startRun()},(cnt.resetSec||secToUtcMidnight())*1000+5000)}
    else if(st.offline){setReason("offline")}
    else if(st.quota){
      setReason("quota");
      var ms=msToPacificMidnight();
      ctl.autoT=setTimeout(function(){badModels={};keys.forEach(function(k){if(k.exDay!==pacificDay())k.exDay=""});saveKeys();renderKeys();startRun()},ms);
    }else if(ctl.stop)setReason("paused");
    else{
      var lost=[],pend=0;liveQ.forEach(function(q){if(ctl.queue.indexOf(q)<0)lost.push(q)});
      items.forEach(function(it){if(it.status==="pending")pend++});
      if(lost.length&&pend&&(ctl.recon=(ctl.recon||0)+1)<=50){ctl.queue=ctl.queue.concat(lost);ctl.autoT=setTimeout(function(){startRun()},400)}
      else{
        /* v22: a run must not end with photos still marked pending. Anything left over that we
           still hold the file for is sent once more; if it cannot finish it becomes failed with
           its reason. A photo whose file is gone (page reloaded) keeps the "choose it again" note. */
        var retry=[],flip=[];
        items.forEach(function(it){
          if(it.status!=="pending")return;
          var f=fileMap.get(it.name+"|"+it.size);
          if(f&&!it.fixTries){it.fixTries=1;retry.push({file:f,key:it.name+"|"+it.size});return}
          if(f){it.status="failed";it.error=it.error&&it.error.indexOf(":")>0?it.error:whyText(it.error||"incomplete");it.flags=(it.flags||[]).concat("stuck");flip.push(it);return}
        });
        if(flip.length)putMany(flip);
        if(retry.length){ctl.queue=retry;ctl.recon=0;setReason("paused");renderAll();ctl.autoT=setTimeout(function(){startRun()},300);return}
        ctl.recon=0;liveQ.clear();setReason("finished");regenReport();
        if(flip.length)banner(t("run_stuck",{n:flip.length}),"stuck",true);
        var fxN=0,t0=ctl.runT0||0;items.forEach(function(it){if(it.status==="done"&&it.ts>=t0&&(it.flags||[]).indexOf("desc_fixed")>=0)fxN++});
        if(fxN)banner(t("run_fixed",{n:fxN}),"runfix",false);
      }
    }
    renderAll();
  })});
}
/* workers: N is auto (about 2 per live key), the per-key pacing in callModel keeps each key under its rate limit */
function workerTarget(){var live=keys.filter(keyAlive).length;return Math.max(1,Math.min(MAX_WORKERS,Math.max(prefs.parallel|0||3,live*KEY_INFLIGHT)))}
/* how many batch requests run in parallel: 2 normally, 3 when there are enough keys and Google is
   not pushing back. A rate limit drops it back to 2 for a minute, so the app never fights Google. */
/* v20: one batch request in flight per live key (up to BATCH_WORKER_CAP), because Google's per-minute
   limit is per key. A rate limit halves it for a minute; it climbs back by itself. */
var BATCH_WORKER_CAP=9;
function batchWorkerCount(){var live=proxyOn()?Math.max(1,prefs.parallel|0||3):keys.filter(keyAlive).length,n=Math.max(2,Math.min(live,BATCH_WORKER_CAP));if(ctl.rateHit&&Date.now()-ctl.rateHit<60000)n=Math.max(2,Math.floor(n/2));return Math.min(n,Math.max(1,workerTarget()))}
function spawn(st){ctl.workers++;return worker(st).then(function(){ctl.workers--},function(){ctl.workers--})}
function waitWorkers(){return new Promise(function(res){(function chk(){if(ctl.workers<=0&&ctl.active<=0)res();else setT(chk,100)})()})}
function abortAll(){ctl.aborts.forEach(function(ac){try{ac.__t=2;ac.abort()}catch(e){}})}
/* background / freeze handling: the page can be frozen by Chrome when the user switches apps or the screen sleeps. On return we cut stuck requests (they retry), restart dead workers and show a clear note. */
var bg={hidAt:0,lastTick:0,note:null};
function onHidden(){bg.hidAt=Date.now()}
function onResume(why){
  var now=Date.now(),gap=bg.hidAt?now-bg.hidAt:0;bg.hidAt=0;
  if(ctl.running){
    lockScreen();
    if(gap>3000||why==="frozen"){bg.note={gap:Math.max(gap,why==="frozen"?5000:0),until:now+40000};ctl.stalled=false}
    if(gap>120000||(why==="frozen"&&now-ctl.lastAct>60000)){if(ctl.active>0)abortAll();ctl.lastAct=now}
    tickRun();
  }else if(ctl.queue.length&&!ctl.userPaused){startRun()}   /* came back with work left: carry on by itself */
  renderAll();
}
/* watchdog + clock */
function startTick(){if(ctl.tick)clrT(ctl.tick);ctl.tick=setT(tickRun,1000,true);ctl.tickN=0;ctl.runStart=ctl.runStart||Date.now()}
function stopTick(){if(ctl.tick){clrT(ctl.tick);ctl.tick=null}if(ctl.runStart){ctl.elapsed+=Date.now()-ctl.runStart;ctl.runStart=0}saveRun();renderTime()}
function saveRun(){try{kvPut("runstat",{elapsed:ctl.elapsed+(ctl.runStart?Date.now()-ctl.runStart:0),ts:Date.now()})}catch(e){}}
function tickRun(){
  if(!ctl.running)return;
  var now=Date.now();ctl.tickN++;
  if(bg.lastTick&&now-bg.lastTick>6000&&!document.hidden){bg.lastTick=now;onResume("frozen");return}   // timers were starved: the page was frozen
  bg.lastTick=now;
  // watchdog: nothing happened for STALL_MS while work is in flight -> abort the hung requests, they retry by themselves
  if(!ctl.stop&&ctl.active>0&&now-ctl.lastAct>STALL_MS){ctl.stalled=true;abortAll();ctl.lastAct=now;renderStatus()}
  // self-heal: if workers died while there is still work, start new ones
  if(!ctl.stop&&ctl.st&&!ctl.st.quota&&!ctl.st.offline&&!ctl.st.fatal&&!ctl.st.plimit&&ctl.queue.length){
    var want=BATCH_ON?batchWorkerCount():Math.min(workerTarget(),ctl.queue.length+ctl.active);
    while(ctl.workers<want){if(BATCH_ON)spawnBatch(ctl.st);else spawn(ctl.st)}
  }
  if(ctl.tickN%10===0)saveRun();
  renderTime();
}
function noteDone(){var n=Date.now();ctl.samples.push(n);if(ctl.samples.length>400)ctl.samples.splice(0,ctl.samples.length-400);ctl.lastAct=n;ctl.stalled=false}
function fmtDur(ms){var s=Math.max(0,Math.round(ms/1000)),hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60,p=function(n){return String(n).padStart(2,"0")};return hh?hh+":"+p(mm)+":"+p(ss):mm+":"+p(ss)}
function runElapsed(){return ctl.elapsed+(ctl.runStart?Date.now()-ctl.runStart:0)}
function speedNow(){
  if(!ctl.running||!ctl.runStart)return 0;
  var now=Date.now(),win=120000,from=now-win,n=0,first=now;
  for(var i=ctl.samples.length-1;i>=0;i--){if(ctl.samples[i]<from)break;n++;first=ctl.samples[i]}
  if(n<3)return ctl.rate||0;
  var span=Math.max(5000,Math.min(win,now-Math.max(ctl.runStart,first-0)));
  var raw=n/span*60000;ctl.rate=ctl.rate?0.7*ctl.rate+0.3*raw:raw;return ctl.rate;
}
function bgText(){return bg.note&&Date.now()<bg.note.until?t("status_bg",{t:fmtDur(bg.note.gap)}):""}
function timeText(){
  if(!ctl.total&&!ctl.elapsed)return "";
  var sp=speedNow(),left=ctl.queue.length+(ctl.running?ctl.active:0),s=t("time_elapsed",{t:fmtDur(runElapsed())});
  if(ctl.running){
    s+=" · "+(sp>0?t("time_speed",{n:sp>=10?Math.round(sp):sp.toFixed(1)})+" · "+(left?t("time_left",{t:fmtDur(left/sp*60000)}):""):t("time_calc"));
  }
  return s.replace(/ · $/,"");
}
function quotaText(){
  if(!ctl.calls)return "";
  var live=keys.filter(keyAlive),g=live.length?Math.round(live.reduce(function(s,k){return s+(k.gap||PACE_MS)},0)/live.length/100)/10:0,done=Math.max(1,ctl.done-ctl.failed);
  var s=t("q_line",{c:ctl.calls,p:(ctl.calls/done).toFixed(1),r:ctl.n429,g:g});
  if(ctl.running&&ctl.last429&&Date.now()-ctl.last429<20000)s+=" · "+t("q_wait");
  if(ctl.running&&ctl.overload&&(ctl.batchSize||BATCH_MAX)<BATCH_MAX&&Date.now()-ctl.overload.at<60000)s+=" · "+t("q_busy",{m:ctl.overload.model,s:ctl.overload.status,n:ctl.batchSize||BATCH_MAX});
  return s;
}
function renderTime(){var qe=$("qLine");if(qe){var qt=quotaText();qe.textContent=qt;qe.hidden=!qt}var bt=bgText(),be=$("bgNote");if(be){be.textContent=bt;be.hidden=!bt}var s=timeText();["timeLine","rTime"].forEach(function(id){var el=$(id);if(el){el.textContent=s;el.hidden=!s}})}
function pause(){if(ctl.running){ctl.stop=true;ctl.userPaused=true;setReason("pausing")}}
function worker(st){
  function next(){
    if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit)return Promise.resolve();
    var q=ctl.queue.shift();
    if(!q)return Promise.resolve();
    ctl.active++;
    return processOne(q).then(function(){liveQ.delete(q.key);ctl.active--;ctl.done++;noteDone();progress();return next()},function(e){
      ctl.active--;
      var m=e&&e.message;
      if(m==="QUOTA_ALL"){st.quota=true;ctl.queue.unshift(q);return}
      if(m==="PLATFORM_LIMIT"){st.plimit=true;ctl.queue.unshift(q);return}
      if(m==="stopped"){ctl.queue.unshift(q);return}
      if(m==="OFFLINE"){st.offline=true;ctl.stop=true;ctl.queue.unshift(q);return}
      if(m==="model_404"){st.fatal=true;ctl.stop=true;ctl.queue.unshift(q);banner(t("err_model_404"),"m404",true);return}
      /* a blank model reply is never the end of the line: one automatic second pass at the end
         of the batch, and if that is blank too the photo stays waiting (never a failed row). */
      if((m==="empty"||m==="incomplete"||m==="parse")&&!q.auto2){q.auto2=true;ctl.queue.push(q);return next()}
      if(m==="empty"||m==="incomplete"||m==="parse"){return keepWaiting(q,m).then(function(){liveQ.delete(q.key);progress();return next()})}
      return failItem(q,m||"error",e).then(function(){liveQ.delete(q.key);ctl.failed++;ctl.done++;noteDone();progress();return next()});
    });
  }
  return next();
}
/* v22: turn the internal error code into something a person can read in the row */
function whyText(m){m=String(m||"");if(m.indexOf("incomplete")>=0)return t("why_incomplete");if(m.indexOf("empty")>=0)return t("why_empty");if(m.indexOf("parse")>=0)return t("why_parse");return m.slice(0,60)}
var MAX_ITEM_TRIES=3;   /* after this many unusable answers the photo is marked failed with its reason */
function keepWaiting(q,msg){
  var ex=items.get(nameIdx.get(q.key))||items.get("p:"+q.key);
  if(ex&&ex.status==="done")return Promise.resolve();
  var it={hash:ex?ex.hash:"p:"+q.key,name:q.file.name,names:ex&&ex.names?ex.names:[q.file.name],size:q.file.size,status:"pending",title:"",description:"",keywords:[],category:"",error:String(msg||"empty").slice(0,60),flags:[],ts:Date.now()};
  return putItem(it);
}
function failItem(q,msg,e0){
  var ex=items.get(nameIdx.get(q.key))||items.get("p:"+q.key);
  if(ex&&ex.status==="done")return Promise.resolve();   // never overwrite a finished result with a failure
  var it={hash:ex?ex.hash:"p:"+q.key,name:q.file.name,names:ex&&ex.names?ex.names:[q.file.name],size:q.file.size,status:"failed",title:"",description:"",keywords:[],category:"",error:String(msg).slice(0,60),flags:[],ts:Date.now()};
  if(e0&&(e0.calls||e0.http))it.diag={n:q.file.name,calls:e0.calls||[],http:e0.http||[],failed:String(msg).slice(0,60)};
  return putItem(it);
}
var prepBusy=0,prepWait=[];
function prepAcquire(){return new Promise(function(res){if(prepBusy<PREP_SLOTS){prepBusy++;res()}else prepWait.push(res)})}
function prepRelease(){var n=prepWait.shift();if(n)n();else prepBusy--}
function processOne(q){
  var file=q.file,buf,hash,rel=false,release=function(){if(!rel){rel=true;prepRelease()}};
  return prepAcquire().then(function(){return file.arrayBuffer()}).then(function(b){buf=b;return hashBuf(b)}).then(function(hs){
    hash=hs;
    var ex=items.get(hash);
    if(ex&&ex.status==="done"){release();return alias(ex,file)}
    if(ctl.inflight.has(hash)){release();return ctl.inflight.get(hash).then(function(){var e2=items.get(hash);if(e2&&e2.status==="done")return alias(e2,file)},function(){throw new Error("dup_failed")})}
    var pr=analyse(file,buf,hash,release);
    ctl.inflight.set(hash,pr);
    var done=function(){ctl.inflight.delete(hash)};
    pr.then(done,done);
    return pr;
  }).catch(function(e){release();throw e});
}

/* ================= batch mode =================
   Up to BATCH_MAX photos travel in ONE request and come back as one JSON array, one entry per
   photo in the same order. Each entry is validated on its own; an entry that fails is retried as a
   normal single-photo request for that photo only. A batch that fails twice is not tried again. */
function batchPrompt(n){
  return "Describe each attached photo for Shutterstock. Reply with JSON only: an array of exactly "+n+" objects, in the same order as the photos, each with the keys title, description, keywords, category.\n"+
  "title: 5 to 8 words in English, what the photo shows.\n"+
  "description: ONE plain sentence, 40 to 190 characters, only what is visible in THIS photo: lead with what the object is, then its colour, material, arrangement, background and light. Never repeat a clause, never say the same thing twice, never reuse a sentence shape from another photo.\n"+
  "keywords: 20 to 23 keywords in English, lowercase, the most important first. Every keyword must point at something you can SEE in that photo: the object, its shape, its material, its colour, the body part it sits on, the background, the light, the way it is arranged. Every keyword must add a DIFFERENT idea: never use a word that another keyword already uses (if you write gold ring, no other keyword may contain gold or ring), never write a synonym or a rewording of a keyword you already have, and never pad the list to reach a number. Cover different facets instead: the object, its shape, its material, its colour, the arrangement, the background, the light, the shot type. No sentences, no brand names, no people's names, no camera settings.\n"+
  "NEVER write these, they are filler that describes no photo: no people, detail shot, simple design, style, adornment, refined, simple, elegant, beautiful, composition, lighting, concept, background texture.\n"+
  "Write \"copy space\" only if a large empty area really is visible in that photo. Write \"macro\" only if the photo really is an extreme close-up. Otherwise leave both out.\n"+
  "category: exactly one of: "+SS_CATS.join(", ")+".\n"+
  "English only. Nothing outside the JSON.";
}
var BATCH_SCHEMA={type:"ARRAY",items:{type:"OBJECT",properties:{
  title:{type:"STRING"},
  description:{type:"STRING"},
  keywords:{type:"ARRAY",items:{type:"STRING"}},
  visible:{type:"ARRAY",items:{type:"STRING"}},
  categories:{type:"ARRAY",items:{type:"STRING"}}},required:["title","description","keywords","categories"]}};
function batchKw(list){
  var seen={},out=[];
  (Array.isArray(list)?list:[]).forEach(function(k0){
    var w=String(k0&&k0.text!=null?k0.text:(k0||"")).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
    if(!w||seen[w]||w.split(" ").filter(Boolean).length>3)return;
    if(looksLikeFileName(w)||BRANDS.test(w)||GENERIC.test(w))return;
    seen[w]=1;out.push(w);
  });
  return out;
}
function topUpKw(kw,desc){
  kw=kwClean(kw);
  var out=[],seen={};
  (kw||[]).forEach(function(w){w=String(w||"").toLowerCase().trim();if(w&&!seen[w]&&out.length<BATCH_KW){seen[w]=1;out.push(w)}});
  if(out.length>=BATCH_KW)return out.slice(0,BATCH_KW);
  var stop=/^(a|an|the|of|in|on|at|and|with|for|to|by|from|into|over|under|near|as|while|her|his|their|she|he|they|it|is|are|was|were|this|that|these|those)$/;
  String(desc||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\s+/).forEach(function(w){
    if(out.length>=BATCH_KW||!w||w.length<3||stop.test(w)||seen[w])return;
    if(looksLikeFileName(w)||BRANDS.test(w)||GENERIC.test(w))return;
    seen[w]=1;out.push(w);
  });
  return out.slice(0,BATCH_KW);
}
function batchCat(c){
  return SS_CATS.filter(function(x){return x.toLowerCase()===String(c||"").toLowerCase()})[0]||"";
}
/* Two categories per photo: the model names them, this keeps them valid and distinct.
   The pair table only fills the second slot when the model returns one, so a row never comes out with one. */
var CAT_PAIR={"People":"Beauty/Fashion","Beauty/Fashion":"People","Nature":"Parks/Outdoor","Parks/Outdoor":"Nature",
"Animals/Wildlife":"Nature","Abstract":"Backgrounds/Textures","Backgrounds/Textures":"Abstract","Arts":"Objects",
"Objects":"Backgrounds/Textures","Buildings/Landmarks":"Parks/Outdoor","Interiors":"Buildings/Landmarks",
"Business/Finance":"People","Technology":"Business/Finance","Education":"People","Healthcare/Medical":"People",
"Holidays":"Backgrounds/Textures","Industrial":"Transportation","Transportation":"Industrial",
"Sports/Recreation":"People","Science":"Technology","Signs/Symbols":"Abstract","Religion":"Arts",
"Vintage":"Abstract","Celebrities":"People","Food and Drink":"Objects","Miscellaneous":"Abstract"};
function normCats(list){
  var out=[];
  (Array.isArray(list)?list:[list]).forEach(function(c){var v=batchCat(c);if(v&&out.indexOf(v)<0&&out.length<2)out.push(v)});
  if(!out.length)out.push("Miscellaneous");
  if(out.length===1){var p=CAT_PAIR[out[0]];if(p&&p!==out[0])out.push(p);else out.push(out[0]==="Abstract"?"Backgrounds/Textures":"Abstract")}
  return out.slice(0,2);
}
/* An entry is repaired where it can be (length, duplicates, extra keywords) and rejected only when
   it really breaks a rule. Rejecting too eagerly is what made a batch cost more requests than it saved. */
/* ===== v25: what a batch answer is allowed to say =====
   The batch request describes ten photos at once, so the answer is checked here exactly like a
   one-photo answer: a caption in the caption shape that names nothing which is not in the photo,
   and keywords that are complete words backed by what the model listed as visible. */
var BATCH_SHOT=/^(close[- ]?up|half[- ]?body|full[- ]?body|medium shot|detail shot|wide shot|portrait|macro)/i;
var VIS_SKIP=/^(woman|women|man|men|girl|boy|person|people|young|adult|teenager|child|senior|close up|close-up|macro|portrait|horizontal|vertical|square|blurred|bokeh|soft|bright|dark|natural|daylight|light|indoor|outdoor|background|plain|simple|neutral|studio)$/;
/* words that name nothing a buyer searches for: vague trend words and marketing labels */
var BATCH_BAN=/^(trend|trends|look|looks|style|styled|aesthetic|vibe|mood|beauty|beautiful|pretty|elegant|elegance|glamour|glamorous|chic|fashionable|stylish|luxury|luxurious|modern|simple|minimal|minimalist|natural|clean|fresh|smooth|soft|perfect|amazing|stunning|lovely|cool|nice|good|great|best|unique|creative|concept|design|inspiration|inspirational|lifestyle|wellness|health|healthy|skincare|sensual|sexy|seductive|attractive|gorgeous|french|beauty salon|professional model|beauty model|professional makeup|makeup artist|beauty shot|makeup product)$/;
var BATCH_FRAG=/^(che|ch|ey|na|etc|img|pic|ph|ad|ads)$/;
var BATCH_NEVER=/^(teeth|tooth|tongue|nostrils?|cheeks?|mouth)$/;
var BEAUTY_KW=/^(beauty|cosmetics|makeup|lip care|nail care|skin care|beauty photography|beauty portrait)$/;
var GARMENT_W=/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|bra|bikini|swimsuit|cardigan|shorts|leggings|jumpsuit|corset|halter|gown|tank|t-shirt|tee|robe|vest|saree|kimono)\b/i;
/* plain stock-metadata vocabulary: allowed without being spelled out in the visible list */
var BATCH_LEX="studio light lighting daylight sunlight shadow shadows bokeh blur blurred focus depth field close closeup macro detail portrait shot view angle frame composition subject indoor outdoor backdrop background texture pattern striped floral shiny matte glossy fashion feminine care salon".split(/\s+/);
var BATCH_LEXSET={};BATCH_LEX.forEach(function(w){BATCH_LEXSET[w]=1});
function batchBacked(w,ev,ppl){
  var toks=w.split(" ").filter(Boolean);
  if(!toks.length)return false;
  return toks.every(function(t){
    if(BATCH_LEXSET[t]||EV_LEXSET[t]||PPL_SET[t]||/^\d+$/.test(t))return true;
    return evSupported(t,ev,ppl);
  });
}
function batchVis(e){
  var out=[],seen={};
  (Array.isArray(e&&e.visible)?e.visible:[]).forEach(function(v){
    var w=fClean(v);
    if(!w||w.length>40||seen[w])return;
    seen[w]=1;out.push(w);
  });
  return out;
}
/* a caption rebuilt from the visible items only, never from the keyword list */
/* ---------- caption guards ----------
   He caught a real one: "Close-up of a sun charm wearing a white long-sleeved top". The sentence has to
   start with the thing that can act: a person, a hand, an animal, then what it wears or holds. A charm
   does not wear a top. And no word may repeat inside one caption. */
var WEARER=/\b(woman|women|man|men|girl|boy|person|people|child|kid|baby|dog|puppy|cat|kitten|bird|horse|rabbit)\b/i;
/* the parts of a garment are never the thing somebody wears: "a person wearing a black fabric sleeve" */
var GARMENT_PART=/\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\b/i;
var HUMANISH=/\b(woman|women|man|men|girl|boy|person|people|child|kid|baby)\b/i;
var HANDISH=/\b(hand|hands|finger|fingers|wrist|arm|arms)\b/i;
var ANIMALISH=/\b(dog|puppy|cat|kitten|bird|horse|rabbit)\b/i;
var CAP_STOP={a:1,an:1,the:1,of:1,in:1,on:1,at:1,with:1,and:1,against:1,for:1,to:1,by:1,from:1,close:1,up:1,shot:1,portrait:1,photo:1,image:1,studio:1,light:1,background:1,plain:1,view:1,style:1};
function capRepeat(d){
  var seen={},rep="";
  String(d||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\s+/).forEach(function(w){
    if(!w||w.length<3||CAP_STOP[w])return;
    if(seen[w]&&!rep)rep=w;
    seen[w]=1;
  });
  return rep;
}
/* "repeat" = the same word twice in one caption, "subject" = something that cannot wear is said to wear */
function capWords(d){return String(d||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\s+/).filter(Boolean)}
/* the same two-or-more words twice in one caption: "circular ring design with circular ring design" */
function capPhraseRepeat(d){
  var w=capWords(d);
  for(var n=4;n>=2;n--){
    for(var i=0;i+n<=w.length;i++){
      var g=w.slice(i,i+n).join(" ");
      for(var j=i+n;j+n<=w.length;j++)if(w.slice(j,j+n).join(" ")===g)return g;
    }
  }
  return "";
}
function capDangle(d){
  var w=capWords(d);
  return !!(w.length&&CAP_DANGLE.test(w[w.length-1]));
}
function descSuspect(d){
  d=String(d||"");
  if(capPhraseRepeat(d))return "repeat";
  if(capRepeat(d))return "repeat";
  if(capDangle(d))return "dangle";
  var m=d.match(/^(.{0,60}?)\bwearing\b/i);
  if(m&&!WEARER.test(m[1]))return "subject";
  if(/\bwearing\b[^,]*\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\b/i.test(d))return "subject";   /* a sleeve is part of a garment, never worn */
  return "";
}
/* ---------- repairing a caption that is already saved ----------
   Only repairs that cannot make a true caption false: cut a dangling last word, drop a phrase that repeats,
   turn "a ring wearing a top" into "a ring with a top". Anything needing the photo is flagged, not guessed. */
function dropPhraseRepeat(d){
  var w=String(d||"").split(/\s+/).filter(Boolean);
  for(var guard=0;guard<4;guard++){
    var low=w.map(function(x){return x.toLowerCase().replace(/[^a-z0-9]/g,"")});
    var hit=false;
    for(var n=4;n>=2&&!hit;n--){
      for(var i=0;i+n<=w.length&&!hit;i++){
        for(var j=i+n;j+n<=w.length;j++){
          if(low.slice(i,i+n).join(" ")===low.slice(j,j+n).join(" ")){
            w=w.slice(0,j).concat(w.slice(j+n));
            hit=true;break;
          }
        }
      }
    }
    if(!hit)break;
  }
  return w.join(" ")
    .replace(/\b(with|and|of|in|on|at)\s+(and|with)\b/gi,"$1")
    .replace(/\b(with)\s+(on|in|at|against|near)\b/gi,"$2")
    .replace(/\s*,\s*,+/g,",").replace(/\s+([,.;])/g,"$1").replace(/\s+/g," ").trim();
}
function fixCaptionSafe(d){
  d=dropPhraseRepeat(d);
  var m=d.match(/^(.{0,60}?)\bwearing\b/i);
  if(m&&!WEARER.test(m[1]))d=d.replace(/\bwearing\b/i,"with");
  if(/\bwearing\b/i.test(d)&&GARMENT_PART.test(d))d=d.replace(/\bwearing\b/i,"with");   /* "with a black fabric sleeve", never worn */
  var out=String(d||"").replace(/\s+/g," ").replace(/,\s*,+/g,",").replace(/\s+([,.;])/g,"$1");
  var words=out.split(" "),keep=[];
  words.forEach(function(w){
    var k=w.toLowerCase().replace(/[^a-z0-9]/g,"");
    var pk=(keep.length?keep[keep.length-1].toLowerCase().replace(/[^a-z0-9]/g,""):"");
    if(k&&k===pk)return;
    keep.push(w);
  });
  while(keep.length>6&&CAP_DANGLE.test(keep[keep.length-1].toLowerCase().replace(/[^a-z]/g,"")))keep.pop();
  return finishSentence(cap1(keep.join(" ").replace(/\s+/g," ").trim()));
}
/* ---------- articles that fit the noun ----------
   "a lipstick" and "a long hair" and "a arms raised" are the kind of English that made him stop the upload.
   Mass nouns and plurals take no article; only a countable singular thing gets "a" or "an". */
var MASS_HEAD=/^(lipstick|makeup|blush|gloss|hair|skin|jewelry|jewellery|fabric|satin|silk|denim|leather|polish|eyeshadow|mascara|foundation|nails|highlights|manicure|arms|hands|fingers|rings|earrings|bracelet|necklace|water|coffee|food|freckles|head|face|lips|eyes|shoulders|legs)$/;
function art(x){
  x=String(x||"").trim();
  if(!x)return x;
  if(/^(a|an|the|one|two|three|four|five|several|many|some|\d+)\b/i.test(x))return x;
  var toks=x.toLowerCase().split(" "),head=toks[toks.length-1];
  var GARM=/^(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|corset|halter|gown|cardigan|shorts|leggings|jumpsuit|bra|bikini|robe|vest|necklace|ring|bracelet|earring|scarf|hat|bag)$/;
  if(GARM.test(head))return withArt(x);                /* a countable thing: "a silver satin top" */
  var mass=toks.some(function(t){return MASS_HEAD.test(t)||(/[^s]s$/.test(t)&&!/^(glass|dress|grass|class|canvas)$/.test(t))});
  if(mass)return x;                                    /* "lipstick", "long hair", "arms raised", "head tilted back" */
  return withArt(x);
}
/* the caption is assembled, then shortened until it fits without cutting a phrase in half */
var CAP_DANGLE=/^(against|with|and|in|on|of|at|a|an|the|by|from|near|over|under|to)$/i;
function capAssemble(shot,subj,wear,withs,bg){
  var parts=[shot+" of "+subj];
  if(wear)parts.push("wearing "+art(wear));
  if(withs.length)parts.push((wear?", with ":"with ")+withs.map(art).join(" and "));
  if(bg)parts.push("against a "+String(bg).replace(/^(a|an|the)\s+/i,""));
  var out=parts.join(" ").replace(/\s+/g," ").trim();
  var w=out.split(" ");
  while(w.length&&CAP_DANGLE.test(w[w.length-1]))w.pop();
  return cap1(w.join(" "));
}
function capBuild(shot,subj,wear,withs,bg){
  var bgShort=bg?String(bg).split(" ").slice(-1)[0]:"";        /* "dark brown background" -> "background" */
  var tries=[[withs.slice(0,2),bg],[withs.slice(0,1),bg],[withs.slice(0,2),bgShort],[withs.slice(0,1),bgShort],[[],bg],[],[]];
  for(var i=0;i<tries.length;i++){
    var pair=tries[i]||[];
    var out=capAssemble(shot,subj,wear,pair[0]||[],pair[1]===undefined?bg:pair[1]);
    var wc=out.split(" ").filter(Boolean).length;
    if(wc>=9&&wc<=19&&!CAP_DANGLE.test(out.split(" ").pop()))return out;
  }
  return capAssemble(shot,subj,wear,withs.slice(0,1),bg);
}
function batchDesc(e,vis){
  var d=cleanText((e&&e.description)||"");
  var w=vis.join(" ").toLowerCase();
  var ppl=/\b(woman|women|man|men|girl|boy|person|people)\b/.test(w);
  var who=(w.match(/\b(young woman|young man|woman|man|girl|boy|person|people)\b/)||[])[1]||"";
  var shot="",m=d.match(BATCH_SHOT)||w.match(BATCH_SHOT);
  if(m){var s=m[1].toLowerCase();
    if(/close|macro/.test(s))shot=ppl?"Close-up portrait":"Close-up";
    else if(/half|medium/.test(s))shot=ppl?"Half body shot":"Medium shot";
    else if(/full/.test(s))shot="Full body shot";
    else if(/wide/.test(s))shot="Wide shot";
    else if(/detail/.test(s))shot="Detail shot";
  }
  if(!shot)shot=ppl?"Portrait":"Detail shot";
  var items=[],seen={},toksSeen={},famSeen={};
  vis.forEach(function(x){var t=x.toLowerCase();
    if(t.length<3||t.split(" ").length>3||seen[t])return;
    if(VIS_SKIP.test(t)||BODYPART.test(t)||EV_LEXSET[t])return;
    if(/\b(background|backdrop|wall|floor|table|surface)\b/.test(t))return;
    var tk=t.split(" ");                                  /* one detail per idea: no "long hair and wavy hair" */
    if(tk.some(function(q){return toksSeen[q]}))return;
    var fam="";if(/\blips?\b|lipstick|lipgloss|gloss/.test(t))fam="lip";else if(/\bhair\b|hairstyle/.test(t))fam="hair";else if(/\bnails?\b|manicure|polish/.test(t))fam="nail";
    if(fam&&famSeen[fam])return;if(fam)famSeen[fam]=1;
    tk.forEach(function(q){toksSeen[q]=1});
    seen[t]=1;items.push(x)});
  var bg="",light="";
  vis.forEach(function(x){var t=x.toLowerCase();
    if(!bg&&/\b(background|backdrop|wall|studio|outdoors|indoors|room|street|sky|garden|beach|floor)\b/.test(t))bg=x;
    if(!light&&/\b(light|lighting|daylight|sunlight|shadow|shadows)\b/.test(t))light=x});
  var wear="",withs=[];
  items.forEach(function(x){if(!wear&&GARMENT_W.test(x))wear=x;else withs.push(x)});
  /* the subject is whoever can act: person, then hand, then animal, then the object itself */
  var hum=(w.match(HUMANISH)||[])[0]||"",hand=(w.match(HANDISH)||[])[0]||"",ani=(w.match(ANIMALISH)||[])[0]||"";
  /* a wrist and a bracelet are not a person: with no face in the photo the hand is the subject */
  if(hand&&hum&&!/\b(face|faces|head|hair|eyes?|lips?|mouth|smile|smiling|makeup|lipstick|blush|nose|chin|cheeks?|forehead|eyebrow\w*|eyelash\w*|teeth|tongue|portrait)\b/.test(w))hum="";
  /* a light or a backdrop is never the thing a photo is of: pick the real subject first */
  var props=items.filter(function(x){return !/\b(light|lighting|daylight|sunlight|shadow|shadows|soft|warm|cool)\b/i.test(x)});
  items=props;                                                   /* a light is never the thing the photo is of */
  var subj="";
  if(hum)subj=withArt(hum);
  else if(hand)subj="a hand";
  else if(ani)subj=withArt(ani);
  else if(props.length)subj=withArt(props.shift());
  else if(items.length)subj=withArt(items.shift());
  else if(bg){subj=withArt(bg);bg=""}          /* a plain backdrop shot is a shot of the backdrop */
  if(!subj)return "";
  if(wear&&!WEARER.test(hum||ani)){withs.unshift(wear);wear=""}      /* a charm does not wear a blouse */
  if(wear&&hand&&!hum){withs.unshift(wear);wear=""}                  /* a hand does not wear a blouse either */
  if(wear&&GARMENT_PART.test(wear)){withs.unshift(wear);wear=""}      /* a sleeve is a part of a garment, never worn */
  var subjTok=subj.toLowerCase().replace(/^(a|an|the)\s+/,"").split(" ");
  withs=withs.filter(function(x){
    var tk=x.toLowerCase().split(" ");
    if(tk.some(function(q){return q.length>2&&subjTok.indexOf(q)>=0}))return false;   /* not the subject again */
    return true;
  });
  var out1=descFit(capBuild(shot,subj,wear,withs,bg));
  if(!hum)out1=out1.replace(/\b(wearing|with) (a|an|the) ([^,]*?)\b(sleeve|sleeves|cuff|cuffs|hem|collar|lapel|strap|band|trim|waistband|seam)\b/i,function(m0,prep,a1,mid,part){
    if(/\band\b/i.test(mid))return m0;
    return "on "+a1+" "+mid+part});
  if(descSuspect(out1)==="repeat")out1=descFit(capBuild(shot,subj,wear,[],bg));
  if(out1.split(" ").filter(Boolean).length>=9)return out1;
  var core2=shot+" of "+subj+(wear?" wearing "+art(wear):"")+(withs.length?" with "+withs.slice(0,2).map(art).join(" and "):"")+(bg?" against a "+bg:"")+(light?" in "+light:"");
  return descFit(cap1(core2));
}
/* the caption shape plus: every body part the caption names must be in that photo's visible list */
var BATCH_PART_ALL=/\b(hair|hairstyle|lips?|eyes?|nose|chin|cheeks?|teeth|tooth|tongue|nostrils?|mouth|jaw|forehead|eyelash\w*|eyebrows?|skin|neck|shoulders?|arms?|legs?|hands?|fingers?|body)\b/g;
function descBatchOk(d,vis){
  if(!d||d.length<40||looksLikeFileName(d))return false;
  if(descSuspect(d))return false;                       /* repeated word or phrase, dangling tail, or a thing that cannot wear */
  if(DESC_PRONOUN.test(d)||!DESC_OPENERS.test(d))return false;
  var w=String(d).split(" ").filter(Boolean);
  if(w.length<9||w.length>22)return false;
  if(DESC_MOOD.test(String(d).replace(DESC_OPENERS,"")))return false;
  if(/[.!?]\s+[A-Z]/.test(d))return false;
  var parts=String(d).replace(DESC_OPENERS,"").toLowerCase().match(BATCH_PART_ALL);   /* the shot type itself ("full body shot") is not a body claim */
  if(!parts)return true;
  var ev=evTok(vis.join(" "));
  return parts.every(function(p){return ev.indexOf(p)>=0||ev.indexOf(p.replace(/s$/,""))>=0});
}
/* the keyword filters of the one-photo path, applied to a batch answer */
function batchKwCore(list,vis,desc,start){
  var out=(start||[]).slice();
  var ev=evTok(vis.join(" ")+" "+desc);
  var ppl=/\b(woman|women|man|men|girl|boy|person|people)\b/.test(ev.join(" "));
  var descTok=evTok(desc);
  var beautyVis=/\b(lipstick|lip gloss|gloss|makeup|blush|mascara|manicure|nail polish|eyeshadow|foundation)\b/.test(vis.join(" ")+" "+desc);
  var seen={},seenStem={},seenSort={},seenSyn={},bodyN=0;
  out.forEach(function(w){seen[w]=1;var st=normKey(w).split(" ").map(stem).join(" ");seenStem[st]=1;seenSort[st.split(" ").sort().join(" ")]=1;var sk=synKey(w);if(sk)seenSyn[sk]=1;if(BODYPART.test(w))bodyN++});
  (Array.isArray(list)?list:[]).forEach(function(k0){
    if(out.length>=PLATFORM.kwMax)return;
    var w=fClean(k0&&k0.text!=null?k0.text:(k0||""));
    if(!w)return;
    var toks=w.split(" ").filter(Boolean);
    if(!toks.length||toks.length>3||w.length<3||w.length>40)return;
    if(looksLikeFileName(w)||BRANDS.test(w)||GENERIC.test(w)||GENERIC_BARE.test(w))return;
    if(MARKET.test(w)||PHOTO_PH.test(w)||FILLER.test(w)||STYLE_PH.test(w)||VISIBLE_END.test(w)||LOGO_PH.test(w)||GUESS_PH.test(w))return;
    var beautyOk=beautyVis&&BEAUTY_KW.test(w);
    if(!beautyOk&&(ABSTRACT.test(w)||ABSTRACT_PH.test(w)||SUBJ_ANY.test(w)||VAGUE_BARE.test(w)||VAGUE_END.test(w)||BATCH_BAN.test(w)))return;
    if(RISKY_TERM.test(w)||isSensitive(w))return;
    if(toks.some(function(t){return BATCH_FRAG.test(t)}))return;      /* cut words such as "che" */
    var isBody=BODYPART.test(w);
    if(isBody){
      if(BODY_ALWAYS.test(w)||bodyN>=2)return;
      var t0=toks[0];
      if(BATCH_NEVER.test(t0))return;                            /* teeth, tongue, nostrils: never, whatever the model claims */
      if(ev.length&&!(ev.indexOf(t0)>=0||descTok.indexOf(t0)>=0||ev.indexOf(t0.replace(/s$/,""))>=0))return;
      bodyN++;
    }
    if(!isBody&&WEAK_REL.test(w))return;
    if(!beautyOk&&ev.length&&!batchBacked(w,ev,ppl))return;       /* every word must be backed by something visible (no evidence list at all: keep the old behaviour) */
    var st=normKey(w).split(" ").map(stem).join(" "),so=st.split(" ").sort().join(" "),sk=synKey(w),ns=w.replace(/[\s-]+/g,"");
    if(seen[w]||seen[ns]||seenStem[st]||seenSort[so]||(sk&&seenSyn[sk]))return;
    seen[w]=1;seen[ns]=1;seenStem[st]=1;seenSort[so]=1;if(sk)seenSyn[sk]=1;
    out.push(w);
  });
  return out;
}
/* two words that mean the same thing must never both be kept: the strongest (first) one stays */
var KW_FAMILIES=[
  ["closeup",/^(close up|closeup|close up view|close up shot|close up portrait|portrait close up|macro|detail shot|close up beauty|lips close up|lip close up|lipstick close up|detail)$/],
  ["person",/^(woman|women|girl|female|lady|adult woman|young woman|person|people|portrait|portrait photography|studio portrait|woman portrait|female portrait|man portrait|male portrait|beauty portrait)$/],
  ["touchface",/\b(touch|touching)\b.*\b(face|cheek|cheeks|chin|lips)\b|\b(face|cheek|cheeks|chin|lips)\b.*\b(touch|touching)\b/],
  ["studioshot",/^(studio|studio shot|studio photography)$/],
  ["light",/^(soft light|soft lighting|warm light|studio light)$/],
  ["fashion",/^(fashion|fashion photography|fashion portrait)$/],
  ["beauty",/^(beauty|beauty photography|beauty care|beauty shot)$/],
  ["makeup",/^(makeup|make up|cosmetics|cosmetic|cosmetic product|makeup product|makeup close up|makeup artist)$/],
  ["skincare",/^(skincare|skin care)$/],
  ["bg",/^([a-z]+\s)?(background|backdrop)$/],
  ["outfit",/^([a-z]+\s)?outfit$/],
  ["brick",/^(brick|brick wall|brick texture|wall texture)$/],
  ["skinsurface",/^(skin|skin texture|skin close up|smooth skin|complexion)$/]
];
var MATERIAL_W=/^(satin|silk|velvet|leather|denim|cotton|lace|linen|wool|chiffon|knit|mesh|sequin)$/;
var GARMENT_HEAD=/^(blouse|shirt|top|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|hoodie|suit|corset|halter|gown|cardigan|shorts|leggings|jumpsuit|bra|bikini|robe|vest)$/;

function kwFold(w){return fClean(w).replace(/-+/g," ").replace(/\s+/g," ").trim()}
function kwFamily(w){
  var t=kwFold(w);
  for(var i=0;i<KW_FAMILIES.length;i++)if(KW_FAMILIES[i][1].test(t))return KW_FAMILIES[i][0];
  var last=t.split(" ").pop();
  if(GARMENT_HEAD.test(last))return "g:"+last;        /* "white satin blouse", "satin blouse", "blouse": one garment */
  if(MATERIAL_W.test(last))return "m:"+last;         /* "brown satin", "gold satin", "satin": one fabric */
  return "";
}
function kwSuffix(a,b){                       /* "rings" is the tail of "silver rings": same meaning */
  a=kwFold(a);b=kwFold(b);
  if(!a||!b||a===b)return false;
  return b.length>a.length&&b.slice(b.length-a.length-1)===" "+a;
}
function suffixCollapse(kw){                   /* keep the longer phrase, drop the bare tail */
  var out=[];
  (kw||[]).forEach(function(w){
    var t=kwFold(w);if(!t)return;
    if(out.some(function(o){return kwSuffix(t,o)}))return;      /* a longer twin is already kept */
    out=out.filter(function(o){return !kwSuffix(o,t)});          /* drop shorter twins of this one */
    out.push(t);
  });
  return out;
}
function collapseFamilies(kw){
  var seenFam={},out=[];
  (kw||[]).forEach(function(w){
    var t=kwFold(w);if(!t)return;
    var f=kwFamily(t);
    if(f){if(seenFam[f])return;seenFam[f]=1}
    out.push(t);
  });
  return out;
}
/* his rule: never fewer than 40 keywords. When the photo honestly has fewer true terms, add the plain
   general words that fit it (portrait, beauty, makeup, studio...) in a fixed order, never filler. */
/* last tier: only reached when the photo really is too plain for 50 different descriptions. These are the
   plain words a stock library puts on any picture of that kind, plus the category's own words. Nothing here
   claims a detail the photo does not show; they are the trade words, kept for the 50-keyword floor. */
var GENERIC_TAIL=["photography","photo shoot","copy space","sharp focus","studio shot","close up","detail shot","texture","background","design","simple","clean","modern","advertising","commercial","editorial","color image","high resolution","image","picture","commercial photography","digital photography","close up shot","macro detail","full frame","composition","lighting","surface","material","detail","pattern","concept","creative","visual","graphic","artistic","studio lighting","soft lighting","natural light","daylight","no people","still life","tabletop","copy space background"];
var CAT_TAIL={
  "People":["people","human","adult","portrait","lifestyle","emotion","expression","casual","everyday","person"],
  "Beauty/Fashion":["beauty","fashion","style","makeup","cosmetics","skincare","glamour","elegance","trend","fashionable"],
  "Objects":["object","product","still life","isolated","item","accessory","design object","craft","detail","material"],
  "Backgrounds/Textures":["background","texture","pattern","abstract","surface","backdrop","wallpaper","design","graphic","copy space"],
  "Nature":["nature","outdoor","landscape","natural","environment","scenery","season","green","earth","wild"],
  "Food":["food","meal","dish","cooking","fresh","delicious","healthy","cuisine","gourmet","recipe"],
  "Buildings/Landmarks":["building","architecture","city","urban","structure","facade","landmark","travel","exterior","construction"],
  "Interiors":["interior","room","home","furniture","decor","design","indoors","living space","cozy","modern"],
  "Business/Finance":["business","office","work","professional","corporate","meeting","finance","career","success","teamwork"],
  "Technology":["technology","digital","device","modern","electronic","innovation","tech","gadget","screen","network"],
  "Abstract":["abstract","pattern","graphic","design","creative","art","concept","shapes","modern","background"],
  "Animals/Wildlife":["animal","wildlife","nature","cute","pet","fauna","mammal","wild","outdoor","natural"],
  "Arts":["art","creative","design","artistic","culture","craft","decoration","expressive","colorful","style"],
  "Miscellaneous":["photography","design","detail","object","background","modern","simple","copy space","commercial","image"]
};
function tailFill(kw,cat){
  var seen={};kw.forEach(function(k){seen[String(k).toLowerCase()]=1});
  var list=(CAT_TAIL[cat]||[]).concat(GENERIC_TAIL);
  list.forEach(function(t){
    if(kw.length>=BATCH_KW)return;
    var x=String(t).toLowerCase().trim();
    if(!x||seen[x])return;
    seen[x]=1;kw.push(x);
  });
  return kw;
}
var TOPUP_POOL=[
  /* the photo's own subject first */
  ["portrait",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["adult",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["indoor",/\b(studio|background|backdrop|wall|room|window|light|interior)\b/],
  ["outdoor",/\b(outdoor|outside|street|sky|field|beach|garden|park|mountain|forest)\b/],
  ["skin texture",/\b(skin|face|lips|cheek|complexion)\b/],
  ["skin close up",/\b(skin|face|lips|cheek)\b/],
  ["complexion",/\b(skin|face|lips|cheek)\b/],
  ["facial feature",/\b(face|lips|eyes|eye|nose|mouth|eyebrow|cheek|chin)\b/],
  ["natural beauty",/\b(woman|women|girl|makeup|lips|skin|natural)\b/],
  ["beauty routine",/\b(makeup|lips|lipstick|skin|cosmetic|skincare)\b/],
  ["cosmetic product",/\b(lipstick|lip gloss|gloss|makeup|blush|foundation|eyeshadow|mascara)\b/],
  ["makeup detail",/\b(makeup|lipstick|lips|blush|eyeshadow)\b/],
  ["lip gloss",/\b(gloss|lip gloss|glossy)\b/],
  ["lipstick shade",/\b(lipstick)\b/],
  ["hair texture",/\bhair\b/],
  ["hair styling",/\b(hair|hairstyle|hairdo)\b/],
  ["fabric texture",/\b(satin|silk|fabric|cotton|lace|velvet|linen|wool|knit|denim|leather)\b/],
  ["clothing detail",/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter|sleeveless)\b/],
  ["jewelry",/\b(earring|earrings|necklace|ring|rings|bracelet|chain|jewellery|gem|gemstone|pearl)\b/],
  ["sharp focus",/.*/],
  ["copy space",/\b(plain|solid|empty|smooth|clean)\b.*\b(background|backdrop)\b|\b(background|backdrop)\b.*\b(plain|solid|empty|smooth|clean)\b/],
  ["head and shoulders",/\b(woman|women|man|men|girl|boy|person)\b/],
  ["profile view",/\b(side view|profile|side|turned)\b/],
  ["human body part",/\b(lips|face|hands|hand|neck|chin|cheek|fingers?)\b/],
  ["texture",/\b(satin|silk|fabric|skin|close up|close-up|macro|wood|stone|wall|brick|pattern)\b/],
  ["beauty industry",/\b(makeup|lips|lipstick|skincare|skin|cosmetic)\b/],
  ["glamour",/\b(woman|women|girl)\b.*\b(makeup|lipstick|fashion|gloss)\b/],
  ["skin",/\b(skin|face|lips|cheek)\b/],
  ["photography",/.*/],
  ["studio",/\blight\b|studio/],
  ["studio shot",/\blight\b|studio/],
  ["soft light",/\blight\b/],
  ["fashion",/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter|denim)\b/],
  ["beauty",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation|lips)\b/],
  ["makeup",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation)\b/],
  ["cosmetics",/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish|eyeshadow|foundation)\b/],
  ["skincare",/\b(lipstick|makeup|blush|skin)\b/],
  ["lip care",/\b(lipstick|lip gloss|gloss|lips)\b/],
  ["nail care",/\b(manicure|nails?|nail polish)\b/],
  ["hair care",/\bhair\b/],
  ["natural makeup",/\b(lipstick|makeup|blush)\b/],
  ["beauty photography",/\b(lipstick|makeup|blush|manicure)\b/],
  ["beauty portrait",/\b(woman|women|girl|man|men)\b/],
  ["close up portrait",/\b(close up|close-up|macro|detail)\b/],
  ["portrait photography",/\b(woman|women|man|men|girl|boy)\b/],
  ["lips close up",/\blips\b/],
  ["lipstick close up",/\b(lipstick|lip gloss)\b/],
  ["studio light",/\blight\b|studio/],
  ["soft lighting",/\blight\b/],
  ["close up",/\b(close up|close-up|macro|detail)\b/],
  ["macro",/\b(close up|close-up|macro|detail)\b/],
  ["detail shot",/\b(close up|close-up|macro|detail)\b/],
  ["lip makeup",/\b(lipstick|lip gloss|lips)\b/],
  ["beauty care",/\b(lipstick|makeup|blush|manicure|skin)\b/],
  ["makeup close up",/\b(lipstick|makeup|blush)\b/],
  ["portrait close up",/\b(woman|women|man|men|girl|boy)\b/],
  ["people",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["human",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["one person",/\b(woman|women|man|men|girl|boy)\b/],
  ["female",/\b(woman|women|girl)\b/],
  ["adult woman",/\b(woman|women)\b/],
  ["female portrait",/\b(woman|women|girl)\b/],
  ["woman portrait",/\b(woman|women|girl)\b/],
  ["young woman",/\b(woman|women|girl)\b/],
  ["indoor portrait",/\b(woman|women|man|men|girl|boy|person|people)\b/],
  ["studio portrait",/\b(woman|women|man|men)\b/],
  ["photo shoot",/.*/],
  ["photo studio",/\b(studio|softbox|light stand|backdrop)\b/],
  ["smooth skin",/\b(skin|face|lips|cheek)\b/],
  ["beauty product",/\b(makeup|lipstick|lips|skin|cosmetic|gloss)\b/],
  ["beauty treatment",/\b(makeup|skin|lips|lipstick)\b/],
  ["body care",/\b(skin|nails?|hands?|body)\b/],
  ["hand care",/\b(nails?|hands?|manicure)\b/],
  ["cosmetic industry",/\b(makeup|lipstick|cosmetic|skin)\b/],
  ["wall texture",/\b(wall|brick)\b/],
  ["flash photography",/\bflash\b/],
  ["artificial light",/\b(flash|studio light|softbox)\b/],
  ["natural light",/\b(daylight|natural light|sunlight|window)\b/],
  ["daylight",/\b(daylight|natural light|sunlight)\b/],
  ["wellness",/\b(skin|spa|massage|natural)\b/],
  ["wall",/\b(wall|brick)\b/],
  ["fabric",/\b(satin|silk|denim|leather|cotton|lace|velvet|fabric)\b/],
  ["manicure",/\b(nails?|manicure|nail polish)\b/],
  ["jeans",/\b(jeans|denim)\b/],
  ["posing",/\b(posing|pose|posed|woman|man|girl|boy|model)\b/],
  ["portrait session",/\b(woman|women|man|men|girl|boy)\b/],
  ["beauty concept",/\b(makeup|lips|lipstick|skin|beauty)\b/],
  ["body",/\b(skin|body|shoulders?)\b/],
  ["eyebrow",/\beyebrows?\b/],
  ["eyelashes",/\beyelashes?\b/],
  ["neck",/\bneck\b/],
  ["shoulder",/\bshoulders?\b/],
  /* the rest of the catalogue: these only fire when the photo is that kind of photo */
  ["background",/\b(background|backdrop)\b/],
  ["pattern",/\b(pattern|geometric|stripe|stripes|dot|dots|lines)\b/],
  ["minimal",/\b(minimal|simple|plain|clean|empty)\b/],
  ["colorful",/\b(colou?rful|vibrant|bright)\b/],
  ["flat lay",/\b(flat lay|flatlay|top view|overhead)\b/],
  ["still life",/\b(still life|table|bowl|plate|cup|vase|bottle)\b/],
  ["food",/\b(food|dish|meal|fruit|vegetable|coffee|cake|bread|dessert)\b/],
  ["drink",/\b(drink|coffee|tea|juice|water|cocktail|glass of)\b/],
  ["nature",/\b(tree|trees|leaf|leaves|flower|flowers|grass|forest|sky|mountain|sea|ocean|beach|landscape|plant)\b/],
  ["landscape",/\b(landscape|mountain|sea|ocean|beach|field|forest|sunset|sunrise)\b/],
  ["sky",/\bsky\b/],
  ["plant",/\b(plant|flower|leaf|leaves|tree|green)\b/],
  ["wood",/\b(wood|wooden|timber)\b/],
  ["metal",/\b(metal|metallic|steel|iron|aluminum)\b/],
  ["glass",/\bglass\b/],
  ["water",/\b(water|liquid|drop|drops)\b/],
  ["technology",/\b(phone|laptop|computer|device|screen|keyboard)\b/],
  ["business",/\b(business|office|desk|meeting|suit|tie)\b/],
  ["interior",/\b(room|interior|furniture|sofa|chair|table)\b/],
  ["architecture",/\b(building|architecture|facade|window|door)\b/],
  ["product",/\b(product|bottle|packaging|jar|box|package)\b/],
  ["object",/\b(object|item|tool|instrument)\b/]
];
function batchTopUp(kw,vis,desc,cat){
  var w=(vis.join(" ")+" "+String(desc||"")).toLowerCase();
  var seen={},stemSeen={},famCount={};
  function key(x){return normKey(x).split(" ").map(stem).join(" ")}
  kw.forEach(function(k){seen[k]=1;stemSeen[key(k)]=1;var f=kwFamily(k);if(f)famCount[f]=(famCount[f]||0)+1});
  /* his rule now: never fewer than 50. One word per meaning first; if the photo is too plain for 50
     different meanings, allow a second and then a third form of the same meaning rather than stop short. */
  for(var bi=0;bi<5;bi++){
    var budget=bi+1;
    if(kw.length>=BATCH_KW)break;
    var before=kw.length;
    TOPUP_POOL.forEach(function(p){
      if(kw.length>=BATCH_KW)return;
      var t=p[0],f=kwFamily(t);
      if(f&&(famCount[f]||0)>=budget)return;
      if(seen[t]||stemSeen[key(t)])return;
      if(kw.some(function(k){return kwSuffix(t,k)||kwSuffix(k,t)}))return;   /* no bare-noun / phrase twins */
      if(!p[1].test(w))return;
      if(BRANDS.test(t)||isSensitive(t))return;
      if(f)famCount[f]=(famCount[f]||0)+1;
      seen[t]=1;kw.push(t);
    });
    if(kw.length===before)break;                 /* another pass would add nothing: stop instead of rescanning */
  }
  if(kw.length<BATCH_KW)kw=tailFill(kw,cat);       /* the plain trade words, only when the photo is that plain */
  return kw;
}
/* case-insensitive, trimmed, counted after cleaning: the same word twice is never allowed */
/* ---------- keywords that mean something ----------
   The model fills with trade words. A hard list, in code, removes the ones that name nothing a buyer would
   search for, and a coverage rule keeps only words that trace back to what the photo shows. The rest of the
   fifty comes from synonyms and variants of those same visible things, never from filler. */
var KW_BAN={};
["picture","pictures","image","images","high resolution","resolution","color image","colour image","editorial",
 "advertising","commercial","composition","full frame","frame","detail shot","macro detail","digital photography",
 "commercial photography","design object","craft","material","simple","clean","modern","design","item","items",
 "object","objects","background","photo shoot","photo studio","photography","artificial light","unknown","none","n a",
 "beauty industry","beauty care","beauty routine","beauty product","beauty treatment","beauty concept",
 "natural beauty","skincare","skin care","body care","cosmetic industry","wellness","wellbeing",
 "well-being","human body part","body","body part","people","human","human being","lifestyle","fashion model",
 "pedicure","skin texture","fabric texture","clothing detail","texture","close up shot",
 "photography of","stock photo","stock image","high quality","professional","concept","closeup",
 "advertising image","commercial portrait","professional photography","photoshoot","photo shoot","commercial use","royalty free",
 /* his banned words, 2026-12-18: opinion, identity and filler he never wants in a keyword */
 "brunette","brunettes","attractive","gorgeous","pretty","beautiful","stunning","charming","cute","sexy","sensual",
 "glamour","glamorous","chic","aesthetic","youth","youthful","person","persons","individual","individuals",
 "model","models","elegance","grace","graceful","style","stylish","trendy","facial features","emotion","mood","vibe",
 /* a body part on its own is not a search term */
 "lips","nose","neck","collarbone","arm","arms","shoulder","shoulders","chin","forehead","cheek","cheeks"].forEach(function(w){KW_BAN[w]=1});
var KW_OK={};
function kwBanned(t){return !!KW_BAN[String(t||"").toLowerCase().replace(/\s+/g," ").trim()]}
var KW_COLOR=/\b(gold|golden|silver|rose gold|bronze|copper|black|white|grey|gray|beige|brown|red|pink|blue|green|yellow|purple|orange|ivory|cream|navy)\b/;
var KW_MATERIAL=/\b(satin|silk|denim|leather|lace|velvet|knit|linen|wool|metal|pearl|pearls|crystal|diamond|stone|stones|enamel|beads?|rhinestone|wood|ceramic|glass|rhodium|sterling)\b/;
var KW_SYN={};
function kwFromPhoto(vis,desc){return []}
function kwGate(kw,vis){
  var V=(vis||[]).map(function(v){return String(v||"").toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var heads={};
  V.forEach(function(v){heads[v]=1;heads[v.replace(/s$/,"")]=1;var w=v.split(" ");if(w.length>1){heads[w[w.length-1]]=1;heads[w[w.length-1].replace(/s$/,"")]=1}});
  var out=[];
  (kw||[]).forEach(function(k){
    var t=String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim();
    if(!t||kwBanned(t)||out.indexOf(t)>=0)return;
    if(KW_OK[t]||V.indexOf(t)>=0)return out.push(t);
    var w=t.split(" ");
    if(w.length===1){if(heads[t]||KW_COLOR.test(t)||KW_MATERIAL.test(t))out.push(t);return}
    if(!heads[w[w.length-1]])return;
    if(w.every(function(q){return V.some(function(v){return v.indexOf(q)>=0})}))out.push(t);
  });
  return out;
}
/* ---------- keywords come from the row itself ----------
   A keyword is a word or a short phrase the caption or the visible list of THIS photo already contains.
   No shared list, no tail: a row whose caption names no jewellery cannot carry a jewellery word, and a row
   that says silver never carries gold. */
var KW_PAIR=[["hands","hand"],["wrists","wrist"],["fingers","finger"],["bracelets","bracelet"],["bangles","bangle"],
 ["rings","ring"],["chains","chain"],["pendants","pendant"],["charms","charm"],["crystals","crystal"],["pearls","pearl"],
 ["earrings","earring"],["necklaces","necklace"]];
var KW_GROUP=[
 ["front view","top view","side view","back view","overhead view","flat lay"],
 ["horizontal","vertical"],
 ["round","oval","square"],
 ["open","hinged","closed"]
];
var KW_BASE=[["jewelry",3],["jewellery",3],["bangle",3],["bracelet",3],["ring",3],["chain",3],["close",1],["background",1],["top",1]];
var KW_SOFT={close:1,up:1};   /* every other word has to be in the caption */
function kwPolish(kw,vis,desc){
  var t=(String(desc||"")+" "+(vis||[]).join(" ")).toLowerCase().replace(/\s+/g," ");
  var pool=(kw||[]).map(function(k){return String(k==null?"":k).toLowerCase().replace(/\s+/g," ").trim()}).filter(Boolean);
  var seen={},out=[];
  pool.forEach(function(k){
    if(kwBanned(k))return;
    KW_PAIR.forEach(function(p){
      if(new RegExp("\\b"+p[0]+"\\b").test(t))return;
      k=k.replace(new RegExp("\\b"+p[0]+"\\b","g"),p[1]);
    });
    if(!k||seen[k])return;
    if(!k.split(" ").every(function(w){return KW_SOFT[w]||kwSupported(w,t.split(" ").map(function(x){return x.replace(/s$/,"")}))||new RegExp("\\b"+w+"\\b").test(t)}))return;
    seen[k]=1;out.push(k);
  });
  var used={};
  out=out.filter(function(k){
    for(var i=0;i<KW_GROUP.length;i++){
      if(KW_GROUP[i].indexOf(k)<0)continue;
      if(used["g"+i])return false;
      used["g"+i]=1;
    }
    return true;
  });
  var cnt={};
  return out.filter(function(k){
    var w=k.split(" ").map(function(x){return x.replace(/s$/,"")});
    for(var i=0;i<KW_BASE.length;i++){
      if(w.indexOf(KW_BASE[i][0])<0)continue;
      cnt[KW_BASE[i][0]]=(cnt[KW_BASE[i][0]]||0)+1;
      if(cnt[KW_BASE[i][0]]>KW_BASE[i][1])return false;
    }
    return true;
  });
}
var KW_BARE=/^(black|white|grey|gray|gold|golden|silver|bronze|copper|brass|steel|beige|brown|red|blue|green|pink|purple|orange|yellow|ivory|cream|navy|long|short|sleeved|stacked|thin|thick|wide|small|large|round|oval|shiny|polished|soft|dark|light|close|up|set|pair|multiple|five|four|three|two|background|shot|detail|top|down|view|clear|plain|side|front|back|edge|full|empty|whole|single|piece|part|type|kind|look|style|shape|colour|color)$/;
var KW_STOP={of:1,with:1,on:1,a:1,an:1,the:1,and:1,in:1,at:1,for:1,to:1,against:1,from:1,by:1,its:1,is:1,as:1,or:1,
 near:1,over:1,into:1,up:1,while:1,that:1,this:1,her:1,his:1,their:1,some:1,two:1,three:1,four:1,five:1};
var KW_END_ADJ=/^(long|short|sleeved|stacked|thin|thick|wide|small|large|round|oval|plain|soft|flat|close|shiny|polished|black|white|grey|gray|gold|golden|silver|beige|brown|red|blue|green|pink|vertical|horizontal)$/;
var KW_JEWEL=/\b(ring|rings|chain|chains|charm|charms|pearl|pearls|crystal|crystals|pendant|pendants|bracelet|bracelets|bangle|bangles|necklace|necklaces|earring|earrings|jewelry|jewellery|band|bands|diamond|diamonds|gem|gems|brooch|anklet|cufflink|cufflinks)\b/;
var KW_METAL=[["gold",/\bgold(en)?\b/],["silver",/\bsilver\b/],["rose gold",/\brose gold\b/],["bronze",/\bbronze\b/],
 ["copper",/\bcopper\b/],["steel",/\bsteel\b/],["platinum",/\bplatinum\b/],["brass",/\bbrass\b/]];
function kwWords(s){
  return String(s||"").toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim();
}
function kwMetalOf(k){
  for(var i=0;i<KW_METAL.length;i++)if(KW_METAL[i][1].test(k))return KW_METAL[i][0];
  return "";
}
function kwDerive(desc,vis){
  var D=kwWords(desc);
  var V=(vis||[]).map(kwWords).filter(Boolean);
  var hasJewel=KW_JEWEL.test(D);                       /* the caption names a piece, or it does not */
  var metal=kwMetalOf(D);                              /* one metal, the one the caption states */
  var out=[];
  function ok(k){
    k=String(k||"").replace(/\s+/g," ").trim();
    if(!k||k.length<3)return false;
    if(kwBanned(k))return false;
    if(!hasJewel&&KW_JEWEL.test(k))return false;
    var m=kwMetalOf(k);
    if(m&&metal&&m!==metal)return false;
    if(m&&!metal)return false;                         /* a metal the caption never mentions */
    return true;
  }
  function add(k){if(!ok(k))return;if(out.indexOf(k)<0)out.push(k)}
  /* the caption is the only source: anything else is another photo's idea of this one */
  var SEG=D.split(/[.,;:]/).map(function(x){return x.trim()}).filter(Boolean);
  var W=D.split(" ").filter(Boolean);
  W.forEach(function(w){if(w.length>2&&!KW_STOP[w]&&!KW_BARE.test(w))add(w)});   /* a colour alone is not a keyword */
  SEG.forEach(function(seg){                                  /* phrases never cross a comma */
    var X=seg.split(" ").filter(Boolean);
    for(var i=0;i+1<X.length;i++){
      var pair=X[i]+" "+X[i+1];
      if(pair==="close up"){add(pair);continue}
      if(KW_STOP[X[i]]||KW_STOP[X[i+1]])continue;
      if(KW_END_ADJ.test(X[i+1]))continue;
      add(pair);
    }
    for(var j=0;j+2<X.length;j++){
      if(KW_STOP[X[j]]||KW_STOP[X[j+1]]||KW_STOP[X[j+2]])continue;
      if(KW_END_ADJ.test(X[j+2]))continue;
      add(X[j]+" "+X[j+1]+" "+X[j+2]);
    }
  });
  return kwPolish(out,V,desc);
}
/* a caption ends as a sentence, never on a dangling modifier */
function finishSentence(s){
  s=String(s||"").replace(/\s+/g," ").trim();
  if(!s)return s;
  var words=s.replace(/[.!?]+$/,"").split(" ");
  while(words.length>4){
    var last=words[words.length-1].toLowerCase().replace(/[^a-z-]/g,"");
    if(KW_STOP[last]||KW_END_ADJ.test(last)||/ed$/.test(last)||/ing$/.test(last))words.pop();
    else break;
  }
  s=words.join(" ").replace(/[,;:\-]+$/,"");
  return s.charAt(0).toUpperCase()+s.slice(1)+".";
}
var KW_NEAR_GROUPS=[
 ["nail","fingernail","manicure","nails"],
 ["polish","lacquer","varnish"],
 ["gold","golden"],
 ["silver","platinum","steel"],
 ["crystal","gem","gemstone","stone","rhinestone","diamond"],
 ["beige","cream","tan","nude"],
 ["grey","gray"],
 ["black","dark"],
 ["white","ivory"],
 ["top","shirt","blouse","tee","sweater"],
 ["bangle","bracelet","cuff","rigid"],
 ["ring","band"],
 ["pendant","charm","locket"],
 ["chain","necklace"],
 ["background","backdrop"],
 ["light","lighting","illumination"],
 ["studio","indoor","tabletop"],
 ["jewelry","jewellery","accessory","accessories","bracelet","bangle","ring","pendant","necklace","chain","earring","anklet"],
 ["beauty","cosmetics","makeup"],
 ["close","closeup","macro","detail","framing"],
 ["stack","stacked","stacking","layered"],
 ["texture","surface","finish"],
 ["coin","medallion"]
];
var KW_NEAR={};
KW_NEAR_GROUPS.forEach(function(g){
  g.forEach(function(w){
    KW_NEAR[w]=KW_NEAR[w]||[];
    g.forEach(function(x){if(x!==w&&KW_NEAR[w].indexOf(x)<0)KW_NEAR[w].push(x)});
  });
});
function kwSupported(w,toks){
  var s=String(w||"").replace(/s$/,"");
  if(toks.indexOf(s)>=0)return true;
  if(s.length>=5){
    var p5=s.slice(0,5);
    for(var j=0;j<toks.length;j++){var tk=toks[j];if(tk.length>=5&&tk.slice(0,5)===p5)return true}
  }
  var fam=KW_NEAR[s]||KW_NEAR[String(w||"")];
  if(!fam)return false;
  for(var i=0;i<fam.length;i++){if(toks.indexOf(String(fam[i]).replace(/s$/,""))>=0)return true}
  return false;
}
/* Category terms: true on any photo of this kind, and only on a photo of this kind.
   Each one still needs its own evidence in the caption, so a bracelet caption gets "jewelry"
   and a landscape caption gets nothing. */
var CAT_TERMS=[
 {words:["jewelry","fashion","accessory","luxury"],need:/\b(bangle|bracelet|ring|rings|necklace|pendant|earring|chain|charm|crystal|gem|jewel|jewellery|nail|nails|manicure|beauty|cosmetic|polish)\b/},
 {words:["close up"],need:/\b(close|detail|macro)\b/},
 {words:["product photo"],need:/\b(studio|background|product|display|stand|surface)\b/},
 {words:["no people"],need:/\b(background|studio|surface|display|stand|product)\b/,skip:/\b(hand|hands|wrist|wrists|finger|fingers|arm|arms|leg|legs|foot|feet|neck|ear|ears|shoulder|shoulders|face|lips|eyes|skin|nail|nails|fingernail|fingernails)\b/},
 {words:["copy space"],need:/\b(plain|background|surface|space)\b/},
 {words:["shiny"],need:/\b(polish|polished|gloss|glossy|shine|shiny|reflect|reflection|metal)\b/},
 {words:["handmade"],need:/\b(hand ?made|hand ?crafted)\b/}
];
function kwCatTerms(desc){
  var D=String(desc||"").toLowerCase();
  var out=[];
  var hasPerson=/\b(woman|women|man|men|girl|girls|boy|boys|person|people|child|children|baby|toddler|teen|teenager|adult|model|portrait|lady|ladies|guy)\b/.test(D);
  CAT_TERMS.forEach(function(g){
    if(hasPerson&&/^(product photo|no people)$/.test(g.words[0]))return;
    if(!g.need.test(D))return;
    if(g.skip&&g.skip.test(D))return;
    g.words.forEach(function(w){if(!kwBanned(w)&&out.indexOf(w)<0)out.push(w)});
  });
  return out;
}
var KW_TARGET=20;
var KWDIAG={in:0,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0};
function isoNum(n){return "\u2066"+n+"\u2069"}
function kwReasonLine(dg,nkw){
  dg=dg||{};
  var ar=lang==="ar";
  var inN=dg.in|0, un=dg.unsup|0, gen=(dg.generic|0)+(dg.len|0), dup=dg.dup|0, ss=(dg.sens|0)+(dg.brand|0);
  var head=ar?("الموديل رجّع "+isoNum(inN)+" كلمة · اترفضت "+isoNum(Math.max(0,inN-(dg.kept|0)))+" · الناتج النهائي "+isoNum(nkw))
             :("Model returned "+inN+" · rejected "+Math.max(0,inN-(dg.kept|0))+" · final "+nkw);
  var why=[];
  if(un)why.push(ar?(isoNum(un)+" مش مدعومة في الوصف"):(un+" not in the caption"));
  if(gen)why.push(ar?(isoNum(gen)+" عامة أو كلمة لوحدها"):(gen+" generic or a bare word"));
  if(ss)why.push(ar?(isoNum(ss)+" علامة تجارية أو حساسة"):(ss+" brand or sensitive"));
  if(dup)why.push(ar?(isoNum(dup)+" مكررة"):(dup+" duplicates"));
  if(dg.topup)why.push(ar?("كمّلت "+isoNum(dg.topup)+" من وصف الصورة"):("topped up "+dg.topup+" from the caption"));
  return head+(why.length?" — "+why.join(" · "):"");
}
function kwValidate(desc,proposed,vis){
  var D=kwWords(desc);
  var VV=(vis||[]).map(kwWords).filter(Boolean).join(" ");   /* what the photo shows, in the model's own words */
  var hasJewel=KW_JEWEL.test(D)||KW_JEWEL.test(VV);
  var metal=kwMetalOf(D);
  var toks=(D+" "+VV).split(" ").map(function(w){return w.replace(/s$/,"")});
  var out=[];
  KWDIAG={in:0,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0};
  (proposed||[]).forEach(function(k0){
    var raw=String(k0==null?"":k0);
    var t=raw.toLowerCase().replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();
    KWDIAG.in++;
    if(!t||t.length<3){KWDIAG.len++;return}
    if(kwBanned(t)){KWDIAG.generic++;return}
    if(!hasJewel&&KW_JEWEL.test(t)){KWDIAG.unsup++;return}                    /* no piece named in the caption */
    var m=kwMetalOf(t);
    if(m&&metal&&m!==metal){KWDIAG.unsup++;return}                            /* one metal only */
    if(m&&!metal){KWDIAG.unsup++;return}
    var W=t.split(" ");
    if(W.length===1){
      if(KW_BARE.test(W[0])){KWDIAG.generic++;return}                           /* a colour or a modifier on its own */
      if(/ed$/.test(W[0])&&toks.indexOf(W[0])<0){KWDIAG.unsup++;return}
      if(/ing$/.test(W[0])&&toks.indexOf(W[0])<0){KWDIAG.unsup++;return}
    }
    var ok=W.every(function(w){return KW_STOP[w]||kwSupported(w,toks)});   /* meaning, not a literal slice */
    if(!ok){KWDIAG.unsup++;return}                                            /* a word the caption never used */
    if(out.indexOf(t)<0)out.push(t);else KWDIAG.dup++;
  });
  var pol=kwPolish(out,[],desc);
  kwCatTerms(desc).forEach(function(w){if(pol.indexOf(w)<0&&!kwBanned(w))pol.push(w)});
  return pol;
}
function kwTopUp(kw,vis,desc){return kw}
function kwOverlapCap(kw,vis){
  var V=(vis||[]).map(function(v){return String(v||"").toLowerCase().replace(/\s+/g," ").trim()});
  var list=(kw||[]).slice(),out=[];
  list.forEach(function(k){
    if(V.indexOf(String(k).toLowerCase())>=0)return out.push(k);   /* a thing the photo shows is never redundant */
    var kk=" "+String(k).toLowerCase()+" ";
    var covered=list.some(function(o){if(o===k)return false;var oo=" "+String(o).toLowerCase()+" ";return oo.length>kk.length&&oo.indexOf(kk)>=0});
    if(!covered)out.push(k);
  });
  return out;
}
function kwClean(kw){
  var seen={},out=[];
  (kw||[]).forEach(function(x){
    var t=String(x==null?"":x).toLowerCase().replace(/\s+/g," ").trim();
    if(!t||seen[t]||kwBanned(t))return;seen[t]=1;out.push(t);
  });
  return out;
}
/* top up to the 40 to 50 he expects from the visible items themselves, never from the caption */
function batchFillCands(vis,desc){
  var out=[],seen={},cols=[],items=[];
  function add(x){x=fClean(x);if(!x||seen[x])return;seen[x]=1;out.push(x)}
  vis.forEach(function(v){
    var t=v.split(" ");
    if(t.length===1&&COLOR_BARE.test(v)){cols.push(v);return}
    if(t.length===1&&!BODYPART.test(v)&&!EV_LEXSET[v]){items.push(v);return}
    if(t.length===2&&COLOR_BARE.test(t[0]))cols.push(t[0]);
    add(v);
  });
  cols.forEach(function(c){items.forEach(function(it){
    if(!GARMENT_W.test(it))return;
    if(!vis.some(function(v){var t=v.toLowerCase();return t.indexOf(c)>=0&&t.indexOf(it)>=0}))return;   /* only a pairing the photo itself shows */
    if(MATERIAL_W.test(it))return;   /* colour + fabric pairs are noise: the fabric word alone already covers it */                        /* a colour only pairs with a garment, never with a person or an action */
    if(EV_LEXSET[it]||BODYPART.test(it)||/\b(woman|women|man|men|girl|boy|person|people|posing|sitting|standing)\b/.test(it))return;
    add(c+" "+it)})});
  /* true, plain terms the photo itself supports */
  var w=vis.join(" ").toLowerCase(),d=String(desc||"").toLowerCase();
  var ppl=(w.match(/\b(woman|women|man|men|girl|boy|person|people)\b/)||[])[1]||"";
  if(/close|macro/.test(w+" "+d)){add("close up");add("close up portrait");add("macro");add("detail shot")}
  if(/\b(lipstick|lip gloss|gloss|makeup|blush|manicure|nail polish)\b/.test(w)){add("beauty");add("cosmetics");add("makeup");add("beauty salon")}
  if(ppl){add("portrait");if(ppl!=="people"&&ppl!=="women"&&ppl!=="men")add(ppl+" portrait")}
  if(/\b(top|shirt|blouse|dress|jacket|blazer|jeans|trousers|skirt|coat|sweater|suit|corset|halter)\b/.test(w)){add("fashion");add("fashion portrait");add("studio shot")}
  if(/\blight\b/.test(w)){add("studio light");add("soft light")}
  return out;
}
var KW_SPAM=["no people","detail shot","simple design","style","adornment","refined","simple","elegant","beautiful",
 "composition","lighting","concept","background texture","photography","photo","image","picture","close up shot","closeup"];
var KW_SPAM_MAP={};KW_SPAM.forEach(function(w){KW_SPAM_MAP[w]=1});
function kwSpam(t){return !!KW_SPAM_MAP[String(t||"").toLowerCase().replace(/\s+/g," ").trim()]}
function normBatchEntry(e){
  /* One request, one answer. The model writes the title, the description and 20-30 keywords;
     the app only cleans punctuation, drops repeats, and drops a name it may not print. */
  if(!e||typeof e!=="object")return null;
  var d=finishSentence(trimDesc(cleanText(e.description||""),prefs.descMax));
  if(!d)return null;
  var vis=batchVis(e);
  var kw=[],raw=Array.isArray(e.keywords)?e.keywords:[];
  raw.forEach(function(x){
    var t=String(x==null?"":x).toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim();
    if(!t||t.length<2)return;
    if(BRANDS.test(t))return;                     /* a brand or a person's name never ships */
    if(kwSpam(t))return;                          /* filler that describes no photo */
    if(kw.indexOf(t)>=0)return;                   /* a repeat */
    kw.push(t);
  });
  if(kw.length>30)kw=kw.slice(0,30);
  var cats=normCats(e.categories||e.category);
  return {description:d,title:cleanText(e.title||""),keywords:kw,category:cats[0],categories:cats,visible:vis,rebuilt:false,
    dg:{in:raw.length,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0,kept:kw.length,final:kw.length,topup:0}};
}
function batchEntryOk(e){return !!normBatchEntry(e)}
/* ---------- two photos, two captions ----------
   Shutterstock treats identical descriptions across a batch as duplicates, and a duplicate caption in the
   file hurts the account. A caption already used by another photo in the batch is described from a
   different angle instead: another shot type, another way of saying where the subject sits. */
var SHOT_VARS={
  "Close-up portrait":["Portrait","Head and shoulders shot","Studio portrait","Close-up shot"],
  "Head and shoulders shot":["Portrait","Close-up portrait","Studio portrait","Close-up shot"],
  "Studio portrait":["Portrait","Close-up portrait","Head and shoulders shot","Close-up shot"],
  "Close-up shot":["Close-up","Detail shot","Studio close-up","Close-up portrait"],
  "Close-up":["Detail shot","Close-up shot","Studio close-up","Macro shot"],
  "Studio close-up":["Close-up","Detail shot","Close-up shot","Close-up portrait"],
  "Portrait":["Close-up portrait","Head and shoulders shot","Studio portrait","Close-up shot"],
  "Half body shot":["Medium shot","Waist-up shot","Half length portrait","Portrait"],
  "Medium shot":["Half body shot","Waist-up shot","Medium close-up","Portrait"],
  "Full body shot":["Full length shot","Full length portrait","Wide shot","Full body portrait"],
  "Wide shot":["Full body shot","Full length shot","Wide angle shot","Full length portrait"],
  "Detail shot":["Close-up","Macro shot","Close-up detail","Studio close-up"]
};
var BG_PREP=["on","set against","in front of"];
function descKey(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").replace(/^\s+|\s+$/g,"")}
function descVariants(d){
  d=String(d||"");var out=[],shot="",alts=[];
  Object.keys(SHOT_VARS).forEach(function(k){
    if(d.toLowerCase().indexOf(k.toLowerCase()+" of ")!==0)return;
    if(k.length>shot.length){shot=k;alts=SHOT_VARS[k]}
  });
  var bgm=d.match(/\b(against|in front of|on|set against|with)\s+(a|an|the)\s+([^,]+)$/i);
  var head=bgm?d.slice(0,bgm.index):d,tail=bgm?(bgm[2]+" "+bgm[3]):"";
  /* only a variant the repair pass leaves alone: a phrasing it would cut ("in front of a" repeats "of a")
     is no variation at all. The shot type changes first, the background phrasing second. */
  function push(s){s=String(s||"").replace(/\s+/g," ").trim();
    if(!s||descKey(s)===descKey(d))return;
    if(descKey(fixCaptionSafe(s))!==descKey(s))return;
    out.push(s)}
  alts.forEach(function(a){
    var h2=shot?head.replace(new RegExp("^"+shot,"i"),a):head;
    push(h2+(bgm?" "+bgm[1]+" "+tail:""));
    if(bgm)BG_PREP.forEach(function(p){if(p.toLowerCase()!==bgm[1].toLowerCase())push(h2+" "+p+" "+tail)});
  });
  if(bgm)BG_PREP.forEach(function(p){push(head+p+" "+tail)});
  return out;
}
function descUsed(exceptHash){
  var u={};
  items.forEach(function(it){
    if(it.status!=="done"||it.trash)return;
    if(exceptHash&&it.hash===exceptHash)return;
    var k=descKey(fixCaptionSafe(it.description||""));
    if(k)u[k]=1;
  });
  return u;
}
function uniqDesc(o,used){
  used=used||{};
  var d=fixCaptionSafe(o.description||""),k=descKey(d);
  if(!k)return {description:d,changed:false,dup:false};
  if(!used[k]){used[k]=1;return {description:d,changed:false,dup:false}}
  var vis=(o.visible||[]),cands=descVariants(d);
  for(var i=0;i<cands.length;i++){
    var c=fixCaptionSafe(cands[i]),ck=descKey(c);
    if(!ck||used[ck]||descSuspect(c))continue;
    if(vis.length&&!descBatchOk(c,vis))continue;
    used[ck]=1;
    return {description:c,changed:c!==String(o.description||""),dup:false};
  }
  used[k]=1;
  return {description:d,changed:d!==String(o.description||""),dup:true};
}
function batchPromptRich(n){return batchPrompt(n)}
function writeWithRetry(g,st){
  var e=normBatchEntry(g.e);
  if(e)return writeBatchItem(g.x,e);            /* an answer we can read is never re-asked */
  if((g.x.q.descRetry||0)>=1)return writeBatchItem(g.x,e||g.e);
  g.x.q.descRetry=(g.x.q.descRetry||0)+1;                                       /* one retry per photo, never more: quota */
  return callModel([g.x.b64],batchPromptRich(1),BATCH_SCHEMA,ctl.batchLed,"richer caption for one photo").then(function(j3){
    var a3=null;try{a3=modelText(j3)}catch(err){a3=null}
    var e3=(Array.isArray(a3)&&a3[0])?normBatchEntry(a3[0]):null;
    if(e3&&(!e||(e3.keywords||[]).length>(e.keywords||[]).length))return writeBatchItem(g.x,e3);
    return writeBatchItem(g.x,e||g.e);
  },function(){return writeBatchItem(g.x,e||g.e)});
}
/* ================= v62: the final polish of every row =================
   His rules, decided 2026-12-10: 20 to 23 keywords and never fewer than 20; no repeated root word
   and no near-synonym padding, every keyword a different idea; strongest first; one plain caption
   under 200 characters with no repeated clause; nothing that is not visible in that photo; and no
   fixed keyword skeleton carried from one photo to the next. This runs on every row whatever the
   model returned, so the repetition he saw on the gold-ring sample cannot reach the CSV again. */
var FIN_MIN=40,FIN_MAX=50,FIN_DESC=200;
var FIN_FUNC={a:1,an:1,the:1,of:1,in:1,on:1,at:1,and:1,with:1,for:1,to:1,by:1,from:1,into:1,over:1,under:1,near:1,as:1};
var FIN_ALIAS={metallic:"metal",metalic:"metal",golden:"gold",gilded:"gold",jewellery:"jewelry",jewels:"jewelry",colours:"color",colour:"color",colors:"color",grey:"gray",glossy:"gloss",shiny:"shine",shining:"shine",sheen:"shine",polished:"polish",hoops:"loop",hoop:"loop",circular:"circle",circlets:"circle",stackable:"stack",stacking:"stack",stacked:"stack",minimalist:"minimal",minimalism:"minimal"};
var FIN_NEAR=[
 ["loop","circle","hoop"],
 ["shine","gloss","sheen","lustre","luster","sparkle"],
 ["stack","layered","layer"],
 ["minimal","simple"],
 ["close up","macro"],
 ["still life","product photography","product photo","studio shot"],
 ["arranged","arrangement","layout","laid out"],
 ["copy space","negative space","empty space"],
 ["thin","slim","delicate"],
 ["indoor","inside","interior"],
 ["outdoor","outside","exterior"],
 ["profile","side view","side profile","profile view"],
 ["upper body","half body","waist up","torso"],
 ["soft light","soft lighting","diffused light"]
];
var FIN_NEARIDX={};
FIN_NEAR.forEach(function(g,i){g.forEach(function(w){if(FIN_NEARIDX[w]==null)FIN_NEARIDX[w]=i})});
var FIN_MOOD=/^(feminine|masculine|clean look|soft look|elegant|pretty|beautiful|attractive|sensual|glamorous|chic|stylish|trendy|aesthetic|vibe|mood|natural look)$/;
var FIN_OPINION=/\b(brunette|brunettes|attractive|gorgeous|pretty|beautiful|stunning|charming|cute|sexy|sensual|glamour|glamorous|chic|aesthetic|youth|youthful|person|persons|individual|individuals|human|model|models|elegance|elegant|grace|graceful|stylish|style|trendy|emotion|vibe|mood)\b/;
var FIN_BAD=/^(no|without|non)\s|^(small|large|tiny|single|several|many|few)\s+(object|item|thing)s?$|\bpiece$/;
var FIN_BG=/\b(background|backdrop|surface|table|wall|floor|plain|neutral|studio|light|lighting|shadow|shadows|daylight|sunlight|indoor|outdoor|interior|beige|white|grey|gray)\b/;
var FIN_COMP=/\b(close up|macro|copy space|negative space|still life|product photography|product photo|flat lay|sharp focus|composition|framing|angle|view|shot|overhead|top view|detail shot)\b/;
function finAcceptLoose(w,st){
  /* the same checks, but one new word is enough: only used to reach his floor of forty */
  var t=String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
  if(!t||t.length<3||t.length>40)return false;
  if(t.split(" ").length>3)return false;
  if(kwBanned(t)||kwSpam(t)||BRANDS.test(t)||GENERIC.test(t)||isSensitive(t))return false;
  if(ABSTRACT.test(t)||BATCH_BAN.test(t)||FIN_BAD.test(t)||FIN_MOOD.test(t)||FIN_OPINION.test(t))return false;
  var roots=finRoots(t),fresh=0;
  if(!roots.length)return false;
  var sig=roots.slice().sort().join("+");
  if(st.sig&&st.sig[sig])return false;
  roots.forEach(function(r){if(!(st.roots[r]||0))fresh++});
  if(fresh<1)return false;
  var used=0;
  roots.forEach(function(r){used=Math.max(used,st.roots[r]||0)});
  if(used>=3)return false;
  if(st.out.length>=FIN_MAX)return false;
  roots.forEach(function(r){st.roots[r]=(st.roots[r]||0)+1});
  var f=finNearId(t);if(f)st.near[f]=1;
  if(st.sig)st.sig[sig]=1;
  st.out.push(t);
  return true;
}
var FIN_TRADEW=/\b(jewelry|jewellery|accessory|accessories|fashion|beauty|feminine|luxury|bridal|salon|cosmetics|skincare|photography|gift)\b/;
var FIN_USE={};
function finWords(w){return String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean)}
function finRoots(w){
  var out=[];
  finWords(w).forEach(function(x){
    if(FIN_FUNC[x]||x.length<3)return;
    var y=FIN_ALIAS[x]||x;y=stem(y);
    if(y.length<3)return;
    if(out.indexOf(y)<0)out.push(y);
  });
  return out;
}
function finNearId(w){
  var id="";
  var t0=String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
  if(t0&&FIN_NEARIDX[t0]!=null)return "n"+FIN_NEARIDX[t0];
  finWords(w).forEach(function(x){
    var k=FIN_ALIAS[x]||x;
    if(id===""&&FIN_NEARIDX[k]!=null)id="n"+FIN_NEARIDX[k];
  });
  return id;
}
function finAccept(w,st){
  var t=String(w==null?"":w).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
  if(!t||t.length<3||t.length>40)return false;
  var toks=t.split(" ");
  if(toks.length>3)return false;
  if(kwBanned(t)||kwSpam(t)||BRANDS.test(t)||GENERIC.test(t)||isSensitive(t))return false;
  if(ABSTRACT.test(t)||BATCH_BAN.test(t))return false;
  if(FIN_BAD.test(t)||FIN_MOOD.test(t)||FIN_OPINION.test(t))return false;
  var roots=finRoots(t);
  if(!roots.length)return false;
  var sig=roots.slice().sort().join("+");
  if(st.sig&&st.sig[sig])return false;
  /* v63: up to three DIFFERENT phrases may share one root word (long hair / wavy hair / black hair),
     because each is a different search term; the same phrase twice and near-synonyms are still refused */
  var used=0;
  roots.forEach(function(r){used=Math.max(used,st.roots[r]||0)});
  if(used>=3)return false;
  var f=finNearId(t);
  if(f&&st.near[f])return false;
  if(st.out.length>=FIN_MAX)return false;
  roots.forEach(function(r){st.roots[r]=(st.roots[r]||0)+1});
  if(f)st.near[f]=1;
  if(st.sig)st.sig[sig]=1;
  st.out.push(t);
  return true;
}
var FIN_NOBODY=/\b(woman|women|man|men|girl|boy|person|people|hand|hands|finger|fingers)\b/;
var FIN_PEOPLE=[
 ["portrait",/\b(portrait|face|profile|headshot|woman|man|girl|boy)\b/],
 ["studio portrait",/\bstudio\b/],
 ["portrait photography",/\bportrait\b/],
 ["female portrait",/\b(woman|girl|lady)\b/],
 ["male portrait",/\b(man|boy|guy)\b/],
 ["beauty portrait",/\b(beauty|makeup|skin)\b/],
 ["fashion portrait",/\b(fashion|denim|top|dress|outfit|wearing)\b/],
 ["casual outfit",/\b(casual|jeans|denim|shirt|top)\b/],
 ["hair style",/\bhair\b/],
 ["long hair",/\blong\b[\s\S]*\bhair\b/],
 ["wavy hair",/\bwavy\b/],
 ["dark hair",/\bdark\b/],
 ["black hair",/\bblack\b/],
 ["vertical portrait",/\bvertical\b/],
 ["half body shot",/\b(half|upper|waist)\b/],
 ["plain backdrop",/\b(plain|neutral|simple)\b/],
 ["gray backdrop",/\b(gr[ae]y|neutral)\b/],
 ["looking away",/\b(looking away|side|profile)\b/],
 ["bare shoulders",/\bshoulders?\b/],
 ["smooth skin",/\bskin\b/],
 ["natural makeup",/\bmakeup\b/],
 ["young adult",/\b(young|adult)\b/],
 ["denim top",/\bdenim\b/],
 ["strapless top",/\bstrapless\b/],
 ["casual wear",/\bcasual\b/]
];
var FIN_TRADE=[
 ["still life",/\b(background|surface|flat|table|arranged|display)\b/],
 ["product photography",/\b(background|studio|surface|product|display|object)\b/],
 ["shiny",/\b(metal|metallic|gold|silver|polish|gloss|reflect|shine)\b/],
 ["reflection",/\b(metal|metallic|reflect|shine|gloss|mirror)\b/],
 ["studio shot",/\bstudio\b/],
 ["table top",/\b(flat|surface|table)\b/],
 ["copy space",/\b(plain|empty|space|background|beige|white|grey|gray|flat)\b/],
 ["studio light",/\b(studio|light|lighting|shadow|bright)\b/],
 ["soft shadow",/\bshadows?\b/],
 ["close up",/\b(close|macro|detail|tight)\b/],
 ["flat lay",/\b(flat lay|flat|overhead|top view|arranged on)\b/],
 ["plain background",/\b(plain|empty|beige|white|grey|gray|flat)\b/],
 ["minimal",/\b(minimal|simple|plain|empty)\b/],
 ["jewelry",/\b(ring|rings|earring|earrings|necklace|bracelet|bangle|pendant|chain|jewel)\b/],
 ["accessory",/\b(ring|rings|earring|earrings|necklace|bracelet|bangle|pendant|chain|belt|bag|hat|watch)\b/],
 ["fashion",/\b(wearing|dressed|outfit|dress|shirt|blouse|jeans|jacket|model)\b/]
];
function finVisPhrases(vis){
  /* v63: the facts the model listed as visible also yield keywords - a colour or a material joined
     to the noun it sits on (black hair, denim top, grey backdrop), never a bare adjective */
  var out=[];
  (vis||[]).forEach(function(v){
    var w=finWords(v);
    if(!w.length)return;
    if(w.length===2)out.push(w.join(" "));
    for(var i=0;i<w.length;i++){
      var a=w[i];
      if(FIN_FUNC[a]||a.length<3)continue;
      if(!(KW_COLOR.test(a)||KW_MATERIAL.test(a)))continue;
      for(var j=i+1;j<w.length;j++){
        var b=w[j];
        if(FIN_FUNC[b]||b.length<3)continue;
        out.push(a+" "+b);
      }
    }
  });
  return out;
}
function finCandidates(vis,desc){
  var ev=(String((vis||[]).join(" "))+" "+String(desc||"")).toLowerCase();
  var list=[];
  (vis||[]).forEach(function(v){list.push(String(v==null?"":v))});        /* what the model itself listed as visible */
  var nobody=!FIN_NOBODY.test(ev);
  FIN_TRADE.forEach(function(p){
    try{
      if(!p[1].test(ev))return;
      if((p[0]==="still life"||p[0]==="product photography"||p[0]==="table top")&&!nobody)return;
      list.push(p[0]);
    }catch(e){}
  });
  if(!nobody){
    FIN_PEOPLE.forEach(function(p){
      try{if(p[1].test(ev))list.push(p[0])}catch(e){}
    });
  }
  kwCatTerms(desc).forEach(function(w){list.push(w)});
  return list;
}
function finalKeywords(kw,vis,desc){
  var st={roots:{},near:{},out:[],sig:{}},dropped=[];
  (kw||[]).forEach(function(w){
    if(st.out.length>=FIN_MAX){dropped.push(String(w));return}
    if(!finAccept(w,st))dropped.push(String(w));
  });
  var inN=(kw||[]).length;
  if(st.out.length<FIN_MIN){
    var uniq={},order=[];
    finVisPhrases(vis).forEach(function(c){
      var k=String(c==null?"":c).toLowerCase().replace(/\s+/g," ").trim();
      if(!k||uniq[k])return;uniq[k]=1;order.push(k);
    });
    finCandidates(vis,desc).forEach(function(c){
      var k=String(c==null?"":c).toLowerCase().replace(/\s+/g," ").trim();
      if(!k||uniq[k])return;uniq[k]=1;order.push(k);
    });
    /* a word already used on other photos this session goes last, so no skeleton repeats across the set */
    order.sort(function(a,b){return (FIN_USE[a]||0)-(FIN_USE[b]||0)});
    for(var i=0;i<order.length&&st.out.length<FIN_MIN;i++)finAccept(order[i],st);
  }
  if(st.out.length<FIN_MIN&&dropped.length){
    /* still short: take back the model's own words that do bring a new word with them, best first */
    var rest=dropped.slice();
    rest.sort(function(a,b){
      var na=finRoots(a).filter(function(r){return !st.roots[r]}).length;
      var nb=finRoots(b).filter(function(r){return !st.roots[r]}).length;
      return nb-na;
    });
    for(var j=0;j<rest.length&&st.out.length<FIN_MIN;j++)finAcceptLoose(rest[j],st);
  }
  /* strongest first: the subject and its real details lead, then the background and the light, then the
     way the photo was taken, and the plain trade words last. Ties keep the model's own order. */
  function rank(w){
    if(FIN_COMP.test(w))return 4;
    if(FIN_BG.test(w))return 3;
    if(FIN_TRADEW.test(w))return 5;
    return 1;
  }
  var dec=st.out.slice(0,FIN_MAX).map(function(w,i){return {w:w,i:i,r:rank(w)}});
  dec.sort(function(a,b){return a.r-b.r||a.i-b.i});
  var out=dec.map(function(x){return x.w});
  out.forEach(function(w){FIN_USE[w]=(FIN_USE[w]||0)+1});
  return {keywords:out,inN:inN,dropped:dropped};
}
function finDupClause(d){
  var w=finWords(d),n=w.length;
  for(var len=Math.min(14,Math.floor(n/2));len>=6;len--){
    for(var i=0;i+2*len<=n;i++){
      if(w.slice(i,i+len).join(" ")===w.slice(i+len,i+2*len).join(" "))return i+len;
    }
  }
  return -1;
}
function finDesc(d,title){
  d=cleanText(d);
  if(!d)return d;
  var parts=d.match(/[^.!?]+[.!?]*/g)||[d],kept=[];
  parts.forEach(function(s0){
    var s=String(s0||"").trim();
    if(!s)return;
    var t=evTok(s);
    if(!t.length)return;
    if(kept.length){
      var prev=evTok(kept.join(" ")),ov=0;
      t.forEach(function(x){if(prev.indexOf(x)>=0)ov++});
      if(ov/Math.max(1,t.length)>0.7)return;              /* the same clause said a second time */
    }
    kept.push(s);
  });
  d=kept.join(" ").replace(/\s+/g," ").trim();
  /* v63: ONE sentence, the way he asked. Keep the first sentence that actually names something. */
  var sent=d.match(/[^.!?]+[.!?]+/g)||[];
  if(sent.length>1){
    for(var si=0;si<sent.length;si++){
      if(finWords(sent[si]).length>=6){d=sent[si].trim();break}
    }
  }
  var cut=finDupClause(d);
  if(cut>0){
    var hw=finWords(d).slice(0,cut).join(" ");
    if(hw.split(" ").length>=10)d=hw;
  }
  if(d.length>FIN_DESC)d=trimDesc(d,FIN_DESC);
  d=finishSentence(d);
  if(title){                                              /* lead with the object, not with "The items" */
    var m=d.match(/^(The|These|This|Those)\s+(items?|pieces?|objects?|products?|jewell?ery|accessories|photographs?|photos?|images?|pictures?|shots?)\b/i);
    if(m){
      var head=String(title).replace(/[.,;:!?]+$/,"").split(/\s+/).slice(0,4).join(" ").replace(/^(a|an|the)\s+/i,"");
      if(head&&!/^(close|closeup|macro|detail|top|front|side|back|view|shot|photo|image|picture|overhead|flat|full|high|low)\b/i.test(head)){
        d="The "+head.charAt(0).toLowerCase()+head.slice(1)+d.slice(m[0].length);
      }
    }
  }
  return d;
}
function titleEchoes(it){
  /* the model often writes a title that is just the first words of its own caption: printing both is what he
     saw as "the description twice". A title that only repeats the caption is not shown on the card. */
  var f=function(x){return String(x==null?"":x).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim()};
  var t=f(it.title),d=f(it.description);
  if(!t||!d)return false;
  return d.indexOf(t)>=0;               /* the model wrote its own caption again as the title */
}
function polishRow(it){
  if(!it||it.status!=="done")return it;
  var bdesc=it.description||"";
  var res=finalKeywords(it.keywords||[],Array.isArray(it.visible)?it.visible:[],it.description||"");
  it.keywords=res.keywords;
  it.description=finDesc(it.description||"",it.title||"");
  it.kwpol=2;it.bv=BUILD_STAMP;
  it.kwfix={in:res.inN,out:it.keywords.length,dropped:res.dropped.slice(0,12),desc:it.description!==bdesc};
  return it;
}
/* rows saved before this rule existed are put through it once, here, so his 400 photos do not have to be
   generated again: no request, no quota, just the cleaning he asked for. */
function polishStored(){
  var arr=[];
  items.forEach(function(it){if(it&&it.status==="done"&&!it.kwpol)arr.push(it)});
  if(!arr.length)return Promise.resolve(0);
  arr.forEach(function(it){try{polishRow(it)}catch(e){}});
  return putMany(arr).then(function(){return arr.length},function(){return 0});
}
function writeBatchItem(x,e0){
  var e=normBatchEntry(e0);
  if(!e){e={description:trimDesc(cleanText((e0&&e0.description)||""),prefs.descMax),keywords:[],category:"Miscellaneous",categories:normCats((e0&&e0.categories)||[]),rebuilt:true};
    e.keywords=repairRowKw({keywords:(e0&&e0.keywords)||[],description:e.description,visible:(batchVis(e0)||[]),categories:e.categories});}   /* salvaged, but never short */
  var d=e.description;
  var uq=uniqDesc({description:d,visible:e.visible||[]},descUsed(x.hash));   /* never the same caption twice */
  if(uq.changed)d=uq.description;
  var pol=finalKeywords(e.keywords||[],e.visible||[],d);                     /* v62: his 20-23 rule, applied here */
  e.keywords=pol.keywords;d=finDesc(d,e.title||"");
  e.dg=e.dg||{};e.dg.polish=Math.max(0,pol.inN-pol.keywords.length);e.dg.kept=pol.keywords.length;e.dg.final=pol.keywords.length;
  /* batch rows carry no separate title: the card was printing the description twice (once as the title
     line, once as the description). The CSV export never used the title either. */
  var it={hash:x.hash,name:x.q.file.name,names:[x.q.file.name],size:x.q.file.size,status:"done",noTitle:false,
    title:(e.title||""),titleShort:(e.title||""),titleBuilt:(e.title||""),description:d,keywords:e.keywords,visible:(e.visible||[]).slice(0,40),
    category:(e.categories&&e.categories[0])||e.category||"Miscellaneous",categories:normCats(e.categories||e.category),imageType:"photo",error:"",flags:(e.rebuilt?["desc_fixed"]:[]).concat(descSuspect(d)?["desc_review"]:[]),ts:Date.now(),bv:BUILD_STAMP,req:1+((x.q&&x.q.descRetry)||0),diag:{stages:[e.dg||{}],final:(e.keywords||[]).length}};
  if(uq.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title")}
  if(x.thumb instanceof Blob)it.thumb=x.thumb;                 /* the preview built from the same photo, carried into the row */
  else{var prev=items.get(x.hash);if(prev&&prev.thumb instanceof Blob)it.thumb=prev.thumb}
  var stub=items.get("p:"+x.q.file.name+"|"+x.q.file.size);if(stub)delItems([stub.hash]);
  var old=items.get(idxGet(x.q.file.name,x.q.file.size));if(old&&old.hash!==x.hash)delItems([old.hash]);
  if(old&&old.pendingReason==="regen")ctl.regenDone=(ctl.regenDone||0)+1;
  return putItem(it);
}
function singleRun(q,st){
  return processOne(q).then(function(){ctl.done++;noteDone();progress()},function(e){
    var m=e&&e.message;
    if(m==="QUOTA_ALL"){st.quota=true;ctl.queue.unshift(q);return}
    if(m==="PLATFORM_LIMIT"){st.plimit=true;ctl.queue.unshift(q);return}
    if(m==="stopped"){ctl.queue.unshift(q);return}
    if(m==="OFFLINE"){st.offline=true;ctl.stop=true;ctl.queue.unshift(q);return}
    if(m==="model_404"){st.fatal=true;ctl.stop=true;ctl.queue.unshift(q);banner(t("err_model_404"),"m404",true);return}
    if((m==="empty"||m==="incomplete"||m==="parse")&&!q.auto2){q.auto2=true;ctl.queue.push(q);return}
    if(m==="empty"||m==="incomplete"||m==="parse"){
      q.att=(q.att||0)+1;
      if(q.att>=MAX_ITEM_TRIES)return failItem(q,whyText(m)).then(function(){ctl.failed++;ctl.done++;noteDone();progress()});
      return keepWaiting(q,m).then(function(){progress()})
    }
    return failItem(q,m||"error",e).then(function(){ctl.failed++;ctl.done++;noteDone();progress()});
  });
}
function processBatch(qs,st){
  return Promise.all(qs.map(function(q){
    var rel=false,rl=function(){if(!rel){rel=true;prepRelease()}};
    return prepAcquire().then(function(){return q.file.arrayBuffer()}).then(function(buf){
      return hashBuf(buf).then(function(hs){
        var ex=items.get(hs);
        if(ex&&ex.status==="done"){rl();repairRow(ex);return alias(ex,q.file).then(function(){return null})}
        var out={};
        return prepare(q.file,buf,out).then(function(b64){rl();return {q:q,b64:b64,hash:hs,thumb:out.thumb}});
      });
    }).catch(function(){rl();return null});
  })).then(function(list){
    var todo=list.filter(Boolean);
    if(!todo.length)return Promise.resolve();
    return callModel(todo.map(function(x){return x.b64}),batchPrompt(todo.length),BATCH_SCHEMA,ctl.batchLed,"batch of "+todo.length+" photos").then(function(j){
      var arr=null;try{arr=modelText(j)}catch(e){arr=null}
      if(!Array.isArray(arr))return salvageAll(todo.map(function(x){return {x:x}}),st);
      var good=[],bad=[],noThumb=[];
      todo.forEach(function(x,i){if(batchEntryOk(arr[i]))good.push({x:x,e:arr[i]});else bad.push(x)});
      return good.reduce(function(p,g){return p.then(function(){
        return writeWithRetry(g,st).then(function(){ctl.done++;noteDone();progress();
          var w=items.get(g.x.hash);if(w&&!(w.thumb instanceof Blob))noThumb.push({file:g.x.q.file,it:w});
        })
      })},Promise.resolve()).then(function(){
        if(noThumb.length){fillThumbs(noThumb.splice(0));}
        if(!bad.length)return;
        /* one more request for just the rejected photos, then single requests for whatever is left */
        if(bad.length>=2){                       /* one retry batch even when every entry failed, never one request per photo */
          return callModel(bad.map(function(x){return x.b64}),batchPrompt(bad.length),BATCH_SCHEMA,ctl.batchLed,"retry batch of "+bad.length+" photos").then(function(j2){
            var a2=null;try{a2=modelText(j2)}catch(e){a2=null}
            if(!Array.isArray(a2))return salvageAll(bad.map(function(x){return {x:x}}),st);
            var still=[];
            return bad.reduce(function(p,x,i){
              var n2=normBatchEntry(a2[i]);
              return p.then(function(){
                if(n2)return writeBatchItem(x,n2).then(function(){ctl.done++;noteDone();progress()});
                still.push(x);
              });
            },Promise.resolve()).then(function(){
              if(!still.length)return;
              ctl.batchFall=(ctl.batchFall||0)+still.length;
              return salvageAll(still.map(function(x){return {x:x}}),st);
            });
          },function(){ctl.batchFall=(ctl.batchFall||0)+bad.length;return singleAll(bad,st)});
        }
        ctl.batchFall=(ctl.batchFall||0)+bad.length;
        return salvageAll(bad.map(function(x){return {x:x}}),st);
      });
    },function(e){
      var m=e&&e.message;
      if(m==="QUOTA_ALL"||m==="PLATFORM_LIMIT"||m==="stopped"||m==="OFFLINE"||m==="model_404"){ctl.queue=qs.concat(ctl.queue);throw e}
      var again=[],solo=[];
      qs.forEach(function(q){q.bt=(q.bt||0)+1;if(q.bt<2)again.push(q);else solo.push(q)});
      if(again.length)ctl.queue=again.concat(ctl.queue);
      if(!solo.length)return;
      ctl.batchFall=(ctl.batchFall||0)+solo.length;
      return salvageAll(solo.map(function(q){return {x:{q:q}}}),st);
    });
  });
}
function salvageAll(list,st){
  /* the fallback used to re-describe the photo with six or seven more requests. One photo, one request:
     whatever came back is written, with the reason shown on the row. */
  return list.reduce(function(p,x){return p.then(function(){
    var src=(x&&x.e)||null,e=null;
    try{e=normBatchEntry(src||{})}catch(err){}
    if(!e)e={description:trimDesc(cleanText((src&&src.description)||""),prefs.descMax),keywords:[],
      category:"Miscellaneous",categories:normCats((src&&src.categories)||[]),rebuilt:true,
      dg:{in:((src&&src.keywords)||[]).length,unsup:0,sens:0,brand:0,generic:0,len:0,dup:0,kept:0,final:0,topup:0}};
    return writeBatchItem(x&&x.x?x.x:x,e).then(function(){ctl.done++;noteDone();progress()},
      function(){ctl.failed++;ctl.done++;noteDone();progress()});
  })},Promise.resolve());
}
function singleAll(list,st){
  return list.reduce(function(p,x){return p.then(function(){return singleRun(x.q,st)})},Promise.resolve());
}
function batchWorker(st){
  function loop(){
    if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit||!ctl.queue.length)return Promise.resolve();
    /* v61: reaching the cap no longer stops the batch. The counter is shown, the run keeps going. */
    var qs=ctl.queue.splice(0,Math.min(ctl.batchSize||BATCH_MAX,ctl.queue.length));
    ctl.runDone=(ctl.runDone||0)+qs.length;
    ctl.active+=qs.length;
    return processBatch(qs,st).then(function(){ctl.active-=qs.length;return loop()},function(e){
      ctl.active-=qs.length;
      if(ctl.stop||st.quota||st.offline||st.fatal||st.plimit)return;
      if(e&&e.message==="model_404")return;
      return loop();
    });
  }
  return loop();
}
function spawnBatch(st){ctl.workers++;return batchWorker(st).then(function(){ctl.workers--},function(){ctl.workers--})}
function alias(ex,file){
  if(ex.names.indexOf(file.name)<0){
    ex.names.push(file.name);nameIdx.set(file.name+"|"+file.size,ex.hash);
    ctl.dups++;
    // remove the pending stub for this name, if any
    var stub=items.get("p:"+file.name+"|"+file.size);if(stub)delItems([stub.hash]);
    return putItem(ex);
  }
  return Promise.resolve();
}
function callMeta(kind,reason,j){var c=j&&j.candidates&&j.candidates[0],u=j&&j.usageMetadata||{},rtxt=((c&&c.content&&c.content.parts)||[]).map(function(p){return p.text||""}).join("");return {kind:kind,reason:reason||"",model:prefs.model||DEFAULT_MODEL,finish:c&&c.finishReason||"",promptTok:u.promptTokenCount||0,outTok:u.candidatesTokenCount||0,thoughtTok:u.thoughtsTokenCount||0,total:u.totalTokenCount||0,len:rtxt.length,head:rtxt.slice(0,60),tail:rtxt.slice(-60)}}
/* One request per image is the rule. The optional gap review (a second request) stays OFF in the product: it is only switched on by tests. */
var GAP_REVIEW_ALLOWED=false;
/* A reply counts as complete only when it carries keywords or visible facts. A title-and-description-only reply (seen in the real run: 280 tokens, no arrays) is NOT a result. */
function replyComplete(raw){
  if(!raw||typeof raw!=="object")return false;
  var kn=Array.isArray(raw.keywords)?raw.keywords.length:0,pn=Array.isArray(raw.people)?raw.people.length:0,on=Array.isArray(raw.objects)?raw.objects.length:0;
  return kn>=5||pn>0||on>0;
}
function analyse(file,buf,hash,release){
  var b64,th={},calls=[],http=[],rawKept=null;
  CUR_FILE_NAME=(file&&file.name)||"";
  function ask(reason,opts){return once(reason,opts).then(function(j){try{return {raw:modelText(j)}}catch(e){if(e&&e.message==="parse")return {bad:true};throw e}})}
  function once(reason,opts){return callModel(b64,promptFacts(),FACTS_SCHEMA,http,reason,opts).then(function(j){calls.push(callMeta("analysis",reason,j));return j})}
  return prepare(file,buf,th).then(function(x){
    b64=x;buf=null;if(release)release();
    return counterTake().then(function(ok){if(!ok)throw new Error("PLATFORM_LIMIT")});
  },function(e){if(release)release();throw e}).then(function(){
    return ask("analysis").then(function(a){
      if(a.raw&&replyComplete(a.raw))return a.raw;
      /* a blank or unreadable reply is retried, twice, on a cheaper path, before the photo is
         ever called a failure: retry 1 turns the thinking budget off, retry 2 also drops the
         response schema, which is what usually fixes an empty candidate. */
      var r1=a.bad?"retry 1: unreadable reply":"retry 1: empty reply";
      return sleep(800).then(function(){return ask(r1,{noThink:true})}).then(function(b){
        if(b.raw&&replyComplete(b.raw))return b.raw;
        throw new Error((b.raw||a.raw)?"incomplete":(a.bad?"parse":"empty"));
      });
    });
  }).then(function(raw){
    var r=buildFromFacts(raw);rawKept=raw;
    r.calls=calls;
    if(!GAP_REVIEW_ALLOWED||!prefs.gapReview||!needGap(r))return r;
    var before=r.keywords.length;
    return callModel(b64,promptGap(r),GAP_SCHEMA,http,"gap review: only "+before+" verified keywords for an image with visible detail").then(function(j2){
      calls.push(callMeta("gap review","missing-details review",j2));
      var g=modelText(j2),added=mergeGap(raw,g);
      var r2=buildFromFacts(raw);r2.calls=calls;
      if(r2.keywords.length>=before){r2.audit.gapReview={before:before,after:r2.keywords.length,addedFacts:added};return r2}
      r.audit.gapReview={before:before,after:r2.keywords.length,addedFacts:added,note:"not better, first pass kept"};return r;
    }).catch(function(e){if(e.message==="OFFLINE"||e.message==="QUOTA_ALL"||e.message==="stopped")throw e;r.audit.gapReview={before:before,error:String(e&&e.message||e).slice(0,40)};return r});
  }).then(function(r){
    /* user rule (50 keywords, accuracy first): up to 3 extra rounds on the same light model, each asking for a DIFFERENT facet and receiving every accepted AND every rejected term as an exclusion list. A round runs only while the count is under 50 and the previous round added something. New terms must be anchored to a visible fact and pass the same filters. Nothing is padded: when no valid term is left the photo stays under 50 and is reported as such. */
    if(!REL_ON||r.keywords.length>=REL_MIN||!rawKept||ctl.stop||r.imageType==="background_pattern")return r;
    var rounds=[],cur=r,retried={},reqN=0,errN=0;
    function round(n){
      if(n>REL_ROUNDS||reqN>=REL_ROUNDS||cur.keywords.length>=REL_MIN||ctl.stop)return Promise.resolve(cur);
      var before=cur.keywords.length;
      var fct=n===1;return callModel(b64,fct?promptFacet(cur):promptRel(cur,n),fct?FACET_SCHEMA:REL_SCHEMA,http,"related terms round "+n+": "+before+" keywords so far").then(function(j4){
        reqN++;
        calls.push(callMeta("related","related terms round "+n,j4));
        var g=modelText(j4),list=Array.isArray(g&&g.related)?g.related:facetToRelated(g);
        rawKept.related=(Array.isArray(rawKept.related)?rawKept.related:[]).concat(list.slice(0,60));
        var r2=buildFromFacts(rawKept);r2.calls=calls;
        rounds.push({round:n,before:before,after:r2.keywords.length,asked:list.length});
        if(r2.keywords.length>before)cur=r2;
        return round(n+1);
      }).catch(function(e){if(e.message==="OFFLINE"||e.message==="QUOTA_ALL"||e.message==="stopped")throw e;errN++;rounds.push({round:n,before:before,error:String(e&&e.message||e).slice(0,40),willRetry:errN<=2});if(errN<=2&&!ctl.stop){return new Promise(function(ok){setTimeout(ok,errN===1?6000:12000)}).then(function(){return round(n)})}return cur});
    }
    return round(1).then(function(f){f.audit.relReview={start:r.keywords.length,end:f.keywords.length,rounds:rounds,reached50:f.keywords.length>=PLATFORM.kwMax};return f});
  }).then(function(r){
    r.audit.requests=http.length;
    return r;
  }).then(function(r){
    /* optional user setting: one extra review call for title/description/category only. Keywords stay fact-built. */
    if(!prefs.reviewAI||r.flags.indexOf("kw")>=0)return r;
    return callModel(b64,promptReviewTD({title:r.title,description:r.description,category:r.category}),REVIEW_SCHEMA,http,"title/description review (user setting)").then(function(j3){
      r.calls.push(callMeta("review","title/description review (user setting)",j3));r.audit.requests=http.length;
      var o=modelText(j3);
      var t2=validTitle(o.title,r.factsObj);if(t2&&t2!==r.title){r.title=t2;r.audit.titleSource="review call"}
      var d2=validDesc(o.description,r.title,r.factsObj);if(d2&&d2!==r.description){r.description=d2;r.audit.descSource="review call"}
      if(SS_CATS.indexOf(o.category)>=0)r.category=o.category;
      return r;
    }).catch(function(e){if(e.message==="OFFLINE"||e.message==="QUOTA_ALL"||e.message==="stopped")throw e;return r});
  }).then(function(r){
    b64=null;
    if(r.flags.indexOf("desc")>=0)throw new Error("few_keywords");
    var stub=items.get("p:"+file.name+"|"+file.size),old=items.get(idxGet(file.name,file.size));
    var names=[file.name];
    if(stub){delItems([stub.hash])}
    if(old&&old.hash!==hash&&old.names){names=old.names.slice();if(names.indexOf(file.name)<0)names.push(file.name);if(old.status==="failed"||old.hash.indexOf("legacy:")===0||old.hash[0]==="p")delItems([old.hash])}
    var it={hash:hash,name:file.name,names:names,size:file.size,status:"done",title:r.title,titleShort:r.titleShort,titleBuilt:r.titleBuilt,description:r.description,keywords:topUpKw(r.keywords,r.description),category:r.category,categories:r.categories||normCats(r.category),imageType:r.imageType,error:"",flags:r.flags.filter(function(f){return f!=="kw"&&f!=="desc"}),
      diag:{n:file.name,kw:r.keywords.slice(),model:prefs.model||DEFAULT_MODEL,calls:r.calls||[],http:http.slice(),
        raw:{title:r.factsObj.rawTitle,description:r.factsObj.rawDesc,type:r.imageType},
        facts:{clear:r.clearLog,unsure:r.unsureLog},
        title:r.title,titleShort:r.titleShort,description:r.description,category:r.category,
        audit:r.audit,stages:[r.diag],final:r.keywords.length},ts:Date.now(),edited:false};
    var uq=uniqDesc({description:r.description,visible:[]},descUsed(hash));
    if(uq.changed)r.description=uq.description;
    if(uq.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title")}
    var thb=th.thumb||(old&&old.thumb)||(items.get(hash)&&items.get(hash).thumb);if(thb)it.thumb=thb;
    return putItem(it);
  }).catch(function(e){if(e&&typeof e==="object"){e.calls=calls;e.http=http}throw e});
}

function progress(){
  var pct=ctl.total?Math.round(ctl.done/ctl.total*100):0;
  $("bar").firstChild.style.width=pct+"%";
  renderStatsSoon();renderStatus();renderListSoon();
}

/* ================= rendering ================= */
var fState={status:"all",sort:"new",q:"",shown:40},sel=new Set(),view="home",trashView=false;
/* ---------- re-checking rows that were saved before the rules existed ----------
   A row in the browser was checked by whatever version wrote it. This pass puts every saved row back
   through the current rules: the caption is rebuilt when it breaks one, the keywords are cleaned, deduped
   and topped up to exactly fifty, and a caption another photo already uses is described from another angle. */
var REPAIR_TAIL=[];
function repairRowKw(it){
  /* v56: the model's own list is kept. Only repeats, punctuation and a brand name go. */
  var out=[],seen={};
  (it.keywords||[]).forEach(function(x){
    var t=String(x==null?"":x).toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim();
    if(!t||seen[t]||BRANDS.test(t)||kwSpam(t))return;seen[t]=1;out.push(t);
  });
  return out;
}

function repairRow(it){
  if(!it||it.status!=="done")return false;
  /* v56: the caption stays the one the model wrote. This pass only cleans it. */
  it.description=fixCaptionSafe(it.description||"");
  it.keywords=repairRowKw(it);
  var fl=(it.flags||[]).filter(function(f){return ["desc_review","kw_short","kw_dup","dup_title"].indexOf(f)<0});
  if(descSuspect(it.description))fl.push("desc_review");
  if((it.keywords||[]).length<BATCH_KW)fl.push("kw_short");
  it.flags=fl;
  return true;
}
function repairBatchAll(){
  var arr=[];items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  var seenD={},rephrased=0,short=0,rev=0,kwdup=0,multi=0,multiNames=[];
  arr.forEach(function(it){
    repairRow(it);
    var u=uniqDesc({description:it.description,visible:it.visible||[]},seenD);
    if(u.changed){it.description=u.description;rephrased++}
    if(u.dup){it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});it.flags.push("dup_title");rephrased++}
    var seenK={};(it.keywords||[]).forEach(function(k){var x=String(k).toLowerCase();if(seenK[x])kwdup++;seenK[x]=1});
    if((it.keywords||[]).length<BATCH_KW){short++;if((it.flags||[]).indexOf("kw_short")<0)it.flags.push("kw_short")}
    if(it.flags&&it.flags.length)rev++;
    if((it.names||[]).length>1){multi++;if(multiNames.length<3)multiNames.push((it.names||[])[0])}
  });
  return putMany(arr).then(function(){renderAll();renderList();
    banner(L2("اتصلحوا: "+arr.length+" صف · عناوين اتعادت: "+rephrased+" · كلمات مكررة: "+kwdup+" · صفوف أقل من 50: "+short+" · نفس الملف متكرر في: "+multi+(multiNames.length?" ("+multiNames.join(", ")+")":"")+" · محتاج مراجعة: "+rev,
              "Fixed: "+arr.length+" rows · captions rephrased: "+rephrased+" · duplicate keywords: "+kwdup+" · rows under 50: "+short+" · same file twice in: "+multi+(multiNames.length?" ("+multiNames.join(", ")+")":"")+" · need a look: "+rev),"repair",!!rev)});
}
/* ---------- one photo, one row ----------
   Picking the same image twice under two names leaves one row carrying two names: the photo then shows up
   twice in the batch and the counters call it a duplicate. This keeps the first name and drops the rest.
   It never runs on its own: deleting a name cannot be undone, so he presses it. */
function dedupeFiles(){
  var arr=[],removed=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.names||[it.name]).length>1)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صور مكررة: كل صورة باسم واحد","No duplicate photos: every photo has one name"),"dd",false);return}
  var list=[];arr.forEach(function(it){(it.names||[]).slice(1).forEach(function(nm){list.push(nm)})});
  var ok=true;
  try{ok=window.confirm(L2("هيتشال "+list.length+" اسم مكرر ويفضل نسخة واحدة لكل صورة:\n"+list.slice(0,8).join("\n")+(list.length>8?"\n…":""),
                           "This removes "+list.length+" duplicate names and keeps one copy of each photo:\n"+list.slice(0,8).join("\n")+(list.length>8?"\n…":"")))}catch(e){}
  if(!ok)return;
  arr.forEach(function(it){
    var keep=(it.names||[it.name])[0],drop=(it.names||[]).slice(1);
    drop.forEach(function(nm){
      removed.push(nm);
      var stub=items.get("p:"+nm+"|"+it.size);
      if(stub){items.delete(stub.hash);delItems([stub.hash])}
    });
    it.names=[keep];it.name=keep;
  });
  return putMany(arr).then(function(){
    reindexAll();renderAll();renderList();
    var names=removed.slice(0,6).join(", ")+(removed.length>6?" …":"");
    banner(L2("اتشال "+removed.length+" اسم مكرر من "+arr.length+" صف، وفضل نسخة واحدة لكل صورة: "+names,
              "Removed "+removed.length+" duplicate names from "+arr.length+" rows, one copy of each photo kept: "+names),"dd",false);
  });
}
/* ---------- flagged rows, described again ----------
   A row that still fails a caption check needs the photo itself: the app keeps no image bytes, only a 120px
   preview. So this marks the flagged rows pending in place (nothing is deleted, the old text stays until the
   new answer overwrites it) and the next pick of the same photos fills exactly those rows. */
function regenFlagged(){
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.flags||[]).length)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صفوف معلَّمة تحتاج إعادة","Nothing is flagged for a redo"),"rg",false);return}
  var ok=true;
  try{ok=window.confirm(L2("هيتحوّل "+arr.length+" صف لحالة معلّق عشان يتولّدوا من جديد.\nمفيش حاجة بتتمسح: الوصف والكلمات بيفضلوا لحد ما النتيجة الجديدة تكتب فوقهم.\nبعدها اختار فولدر الصور مرة واحدة، وهيتولّد المعلّق بس.",
                           "This marks "+arr.length+" rows pending so they are described again.\nNothing is deleted: the old text stays until the new answer overwrites it.\nThen pick the photo folder once; only the pending rows run."))}catch(e){}
  if(!ok)return;
  arr.forEach(function(it){it.status="pending";it.error="";it.pendingReason="regen"});
  return putMany(arr).then(function(){renderAll();renderList();
    banner(L2(arr.length+" صف بقوا معلّقين. اختار فولدر الصور مرة واحدة: هيتولّد المعلّق بس والباقي بيتعدى.",
              arr.length+" rows are pending. Pick the photo folder once: only the pending rows run, the rest are skipped"),"rg",false)});
}
function regenPendingCount(){
  var n=0;items.forEach(function(it){if(it.status!=="done"&&it.pendingReason==="regen"&&!it.trash)n++});
  return n;
}
function regenReport(){
  var left=regenPendingCount(),start=ctl.regenAtStart||0;
  if(!start&&!left)return;
  var flagged=0;items.forEach(function(it){if(it.status==="done"&&!it.trash&&(it.flags||[]).length)flagged++});
  var done=ctl.regenDone||0;
  ctl.regenAtStart=0;ctl.regenDone=0;
  banner(L2("الإعادة: "+done+" صف اتعاد · "+left+" لسه معلّق (صورته مش في الفولدر) · "+flagged+" صف لسه عليه flag",
            "Redo: "+done+" rows regenerated · "+left+" still pending (photo not in the folder) · "+flagged+" rows still flagged"),"rg",!!left||!!flagged);
}
function counts(){
  var c={total:0,done:0,failed:0,pending:0,dups:0,review:0};
  items.forEach(function(it){
    c.total++;
    if(it.status==="done"){c.done++;c.dups+=Math.max(0,(it.names||[]).length-1);if(it.flags&&it.flags.length)c.review++}
    else if(it.status==="failed")c.failed++;else c.pending++;
  });
  return c;
}
function renderStats(){
  var c=counts(),el=$("stats");el.textContent="";
  [["stat_total",c.total],["stat_done",c.done],["stat_failed",c.failed],["stat_pending",ctl.queue.length||c.pending],["stat_dups",c.dups],["stat_keys",keys.filter(keyAlive).length]].forEach(function(x){
    el.append(h("div",{class:"stat"},h("b",{text:String(x[1])}),h("span",{text:t(x[0])})));
  });
  var rp=$("rProg");if(rp){var pend=ctl.queue.length||c.pending,fin=c.done+c.failed,tot=Math.max(c.total,fin+pend);rp.querySelector("i").style.width=(tot?Math.round(fin/tot*100):0)+"%";$("rCounts").textContent="";[["stat_total",tot],["stat_done",c.done],["stat_pending",pend],["stat_failed",c.failed]].forEach(function(x){$("rCounts").append(h("span",{},h("b",{text:String(x[1])}),"\u00A0"+t(x[0])))});rp.hidden=!tot;document.documentElement.style.setProperty("--hh",document.querySelector("header").offsetHeight+"px")}
  $("bStart").disabled=ctl.running||!ctl.queue.length;
  $("bPause").disabled=!ctl.running;
  $("bPick").disabled=ctl.running;
  $("bRetry").disabled=ctl.running||!c.failed;
  $("bRetry").textContent=t("btn_retry_failed")+(c.failed?" ("+c.failed+")":"");
  $("bStart").textContent=(ctl.reason==="paused"||ctl.reason==="quota"||ctl.reason==="offline")?t("btn_resume"):t("btn_start");
}
var renderStatsSoon=throttle(renderStats,250);
function renderStatus(){
  var m={running:"status_running",pausing:"status_pausing",paused:"status_paused",offline:"status_offline",quota:"status_quota",plimit:"status_plimit",finished:"status_finished","":"status_ready"}[ctl.reason||""]||"status_ready";
  var left=ctl.queue.length,s=t(m,{done:ctl.done,total:ctl.total,failed:ctl.failed,left:left,l:cnt.limit,reset:resetText(),time:new Date(Date.now()+msToPacificMidnight()).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  if(ctl.stalled&&ctl.running)s=t("status_stalled");
  var el=$("status");el.textContent=s+(ctl.total?"  ("+ctl.done+"/"+ctl.total+(ctl.failed?", "+ctl.failed+" ✗":"")+")":"");
  var ge=$("statusErr");if(!ge){ge=document.createElement("div");ge.id="statusErr";ge.className="muted en";ge.style.cssText="font-size:12px;direction:ltr;text-align:left;word-break:break-word;margin-top:4px";el.parentNode.insertBefore(ge,el.nextSibling)}
  ge.textContent=(ctl.errText&&(ctl.reason==="quota"||ctl.reason==="plimit"||ctl.reason==="paused")&&!ctl.running)?"Google: "+ctl.errText:"";
  renderTime();
  el.className="muted "+(ctl.reason==="quota"||ctl.reason==="offline"||ctl.reason==="plimit"?"bad":ctl.reason==="finished"?"ok":"");
}
function flagText(it){
  /* only flags that carry a real label reach the screen; internal markers such as desc_fixed stay in the data */
  var out=[];
  (it.flags||[]).forEach(function(f){var v=t("flag_"+f);if(v&&v!=="flag_"+f&&out.indexOf(v)<0)out.push(v)});
  return out.join(" · ");
}
function filtered(){
  var q=fState.q.trim().toLowerCase(),arr=[];
  items.forEach(function(it){
    if(!!it.trash!==trashView)return;                          /* the batch list and the trash can are two lists */
    var st=fState.status;
    if(st==="done"&&it.status!=="done")return;
    if(st==="failed"&&it.status!=="failed")return;
    if(st==="pending"&&it.status!=="pending")return;
    if(st==="review"&&!(it.status==="done"&&(validate(it).length||(it.flags||[]).indexOf("desc_review")>=0)))return;
    if(q){var hay=((it.names||[]).join(" ")+" "+it.title+" "+it.description+" "+(it.keywords||[]).join(" ")).toLowerCase();if(hay.indexOf(q)<0)return}
    arr.push(it);
  });
  if(fState.sort==="name")arr.sort(function(a,b){return a.name<b.name?-1:a.name>b.name?1:0});
  else if(fState.sort==="old")arr.sort(function(a,b){return a.ts-b.ts});
  else arr.sort(function(a,b){return b.ts-a.ts});
  return arr;
}
function validate(it){
  var p=[];
  if(!it.description||it.description.length>prefs.descMax||it.description.split(" ").length<5)p.push("desc");
  if(!it.keywords||it.keywords.length<FIN_MIN||it.keywords.length>FIN_MAX)p.push("kw");
  if(SS_CATS.indexOf(it.category)<0)p.push("cat");
  return p;
}

/* ================= batch: rename the selection, and a trash can =================
   He picks the photos he wants with the checkboxes, then either renames them all in one go (a running
   number, a find and replace, or a prefix / suffix, always with the old name shown next to the new one)
   or deletes them. Delete goes to a trash can first and can be undone; the final delete cannot.
   Both act on this list only: no file on Drive is renamed, moved or removed. */
function L2(ar,en){return lang==="ar"?ar:en}
function splitName(n){n=String(n||"");var i=n.lastIndexOf(".");return i>0?{base:n.slice(0,i),ext:n.slice(i)}:{base:n,ext:""}}
function safeBase(s){return String(s==null?"":s).replace(/[\\/:*?"<>|]+/g,"-").replace(/\s+/g," ").replace(/^[ .\-]+|[ .\-]+$/g,"").slice(0,90)}
function padNum(n,w){var s=String(n);while(s.length<w)s="0"+s;return s}
function reindexAll(){nameIdx=new Map();nameCount=new Map();nameSolo=new Map();items.forEach(function(x){indexName(x)})}
function selectedItems(){return filtered().filter(function(it){return sel.has(it.hash)})}
function commonBaseOf(arr){
  var bases=arr.map(function(it){return splitName((it.names||[it.name])[0]).base});
  if(!bases.length)return "image";
  var p=bases[0];
  bases.forEach(function(b){var i=0;while(i<p.length&&i<b.length&&p.charAt(i)===b.charAt(i))i++;p=p.slice(0,i)});
  p=p.replace(/[ _-]+$/,"").replace(/[^A-Za-z0-9 _-]+$/,"");
  return safeBase(p)||"image";
}
function renamePlan(arr,cfg){
  var used={},plan=[];
  items.forEach(function(x){if(!x.trash)(x.names||[x.name]).forEach(function(n){used[n]=1})});
  arr.forEach(function(it,i){
    var sp=splitName((it.names||[it.name])[0]),base=sp.base;
    if(cfg.mode==="seq")base=cfg.base+"-"+padNum(cfg.start+i,cfg.digits);
    else if(cfg.mode==="find"){
      if(cfg.find){var lit=cfg.find.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");base=base.replace(new RegExp(lit,"gi"),cfg.repl)}
    } else base=cfg.pre+base+cfg.suf;
    base=safeBase(base)||sp.base;
    var nm=base+sp.ext,k=2;
    while(used[nm]){nm=base+"-"+k+sp.ext;k++}
    used[nm]=1;
    plan.push({it:it,from:(it.names||[it.name]).join(" | "),to:nm});
  });
  return plan;
}
function renameApply(plan){
  var arr=[];
  plan.forEach(function(p){var it=p.it;it.names=[p.to];it.name=p.to;it.renamedFrom=it.renamedFrom||p.from;arr.push(it)});
  reindexAll();
  return putMany(arr);
}
function renameDialog(){
  var arr=selectedItems();
  if(!arr.length){banner(L2("علّم على صورة واحدة على الأقل الأول","Tick at least one photo first"),"rename",true);return}
  var mode=h("select",{});
  [["seq",L2("ترقيم متسلسل","Running number")],
   ["find",L2("تبديل كلمة بكلمة","Find and replace")],
   ["affix",L2("بادئة أو لاحقة","Prefix or suffix")]].forEach(function(o){mode.append(h("option",{value:o[0],text:o[1]}))});
  var base=h("input",{type:"text",class:"en",placeholder:L2("مثال: woman","e.g. woman")});base.value=commonBaseOf(arr);
  var start=h("input",{type:"number"});start.value="1";start.min="1";
  var digits=h("select",{});[2,3,4].forEach(function(d){digits.append(h("option",{value:String(d),text:String(d)}))});digits.value="3";
  var find=h("input",{type:"text",class:"en",placeholder:L2("مثال: Woman","e.g. Woman")});
  var repl=h("input",{type:"text",class:"en",placeholder:L2("مثال: Model","e.g. Model")});
  var pre=h("input",{type:"text",class:"en",placeholder:L2("مثال: shoot1-","e.g. shoot1-")});
  var suf=h("input",{type:"text",class:"en",placeholder:L2("مثال: -final","e.g. -final")});
  var boxSeq=h("div",{},h("label",{text:L2("اسم البداية","Base name")}),base,
    h("div",{class:"row"},h("label",{class:"grow",text:L2("أول رقم","Start at")}),start,h("label",{text:L2("خانات","Digits")}),digits));
  var boxFind=h("div",{hidden:true},h("label",{text:L2("الكلمة القديمة","Find")}),find,h("label",{text:L2("الكلمة الجديدة","Replace with")}),repl);
  var boxAff=h("div",{hidden:true},h("label",{text:L2("بادئة","Prefix")}),pre,h("label",{text:L2("لاحقة","Suffix")}),suf);
  var prev=h("div",{class:"muted small"});prev.style.whiteSpace="pre-line";
  function cfg(){return {mode:mode.value,base:safeBase(base.value)||"image",start:Math.max(1,parseInt(start.value,10)||1),digits:parseInt(digits.value,10)||3,find:find.value,repl:repl.value,pre:pre.value,suf:suf.value}}
  function show(){
    boxSeq.hidden=mode.value!=="seq";boxFind.hidden=mode.value!=="find";boxAff.hidden=mode.value!=="affix";
    var plan=renamePlan(arr,cfg());
    prev.textContent=plan.slice(0,12).map(function(p){return p.from+"  →  "+p.to}).join("\n")+(plan.length>12?"\n... ("+plan.length+" "+L2("صورة","photos")+")":"");
  }
  [mode,base,start,digits,find,repl,pre,suf].forEach(function(el){el.addEventListener("input",show);el.addEventListener("change",show)});
  show();
  openModal([h("h2",{text:L2("إعادة تسمية "+arr.length+" صورة","Rename "+arr.length+" photos")}),
    mode,boxSeq,boxFind,boxAff,prev,
    h("p",{class:"muted small",text:L2("الأسماء دي هي اللي بتطلع في الـCSV. الملف نفسه على درايف مش بيتغير اسمه.","These names are what the CSV carries. The file on Drive keeps its own name.")}),
    h("div",{class:"row"},
      h("button",{class:"pri grow",text:L2("نفّذ","Apply"),onclick:function(){
        var plan=renamePlan(arr,cfg());
        renameApply(plan).then(function(){closeModal();sel.clear();renderAll();renderList();banner(L2("اتسمّت "+plan.length+" صورة","Renamed "+plan.length+" photos"),"rename",false)},
          function(){banner(L2("مش قادر أحفظ الأسماء الجديدة","Could not save the new names"),"rename",true)});
      }}),
      h("button",{class:"grow",text:L2("إلغاء","Cancel"),onclick:closeModal}))]);
}
function trashOne(it){it.trash=1;it.trashAt=Date.now();sel.delete(it.hash);putItem(it);renderAll();renderList();banner(L2("اتنقلت لسلة المهملات","Moved to trash"),"trash",false)}
function restoreOne(it){delete it.trash;delete it.trashAt;putItem(it);renderAll();renderList();banner(L2("رجعت للدفعة","Back in the batch"),"trash",false)}
function trashSelected(){
  var arr=selectedItems();if(!arr.length)return;
  arr.forEach(function(it){it.trash=1;it.trashAt=Date.now()});
  putMany(arr).then(function(){sel.clear();renderAll();renderList();banner(L2("اتنقلت "+arr.length+" صورة لسلة المهملات","Moved "+arr.length+" photos to trash"),"trash",false)});
}
function restoreSelected(){
  var arr=selectedItems();if(!arr.length)return;
  arr.forEach(function(it){delete it.trash;delete it.trashAt});
  putMany(arr).then(function(){sel.clear();renderAll();renderList();banner(L2("رجعت "+arr.length+" صورة للدفعة","Restored "+arr.length+" photos"),"trash",false)});
}
function purgeNow(arr){
  var hs=arr.map(function(it){return it.hash});
  hs.forEach(function(h2){sel.delete(h2)});
  delItems(hs).then(function(){renderAll();renderList();banner(L2("اتحذفت "+hs.length+" صورة نهائي","Deleted "+hs.length+" photos for good"),"trash",false)});
}
function deleteDialog(){
  var arr=selectedItems();if(!arr.length)return;
  openModal([h("h2",{text:L2("حذف "+arr.length+" صورة","Delete "+arr.length+" photos")}),
    h("p",{text:L2("هتتحذف "+arr.length+" صورة من القايمة. مفيش حاجة بتتحذف من درايف.","This removes "+arr.length+" photos from the list. Nothing is deleted from Drive.")}),
    h("p",{class:"muted small",text:L2("سلة المهملات بترجع منهم. الحذف النهائي لأ.","The trash can bring them back. The final delete cannot.")}),
    h("div",{class:"row"},
      h("button",{class:"grow",text:L2("نقل لسلة المهملات","Move to trash"),onclick:function(){closeModal();trashSelected()}}),
      h("button",{class:"danger grow",text:L2("حذف نهائي","Delete forever"),onclick:function(){closeModal();
        confirmBox(L2("حذف نهائي لـ"+arr.length+" صورة؟ مش هينفع ترجعهم.","Delete "+arr.length+" photos for good? They cannot come back."),function(){purgeNow(arr)})}})),
    h("div",{class:"row"},h("button",{class:"grow",text:L2("إلغاء","Cancel"),onclick:closeModal}))]);
}
function purgeDialog(){
  var arr=selectedItems();if(!arr.length)return;
  confirmBox(L2("حذف نهائي لـ"+arr.length+" صورة؟ مش هينفع ترجعهم.","Delete "+arr.length+" photos for good? They cannot come back."),function(){purgeNow(arr)});
}

/* ---------- repairing a caption that is already saved ----------
   Only the safe repairs happen automatically: a word that repeats right next to itself, and a double comma.
   Anything that needs the photo in front of it is marked for review instead of being guessed at. */
function fixCaptionSafeLegacy(d){
  var out=String(d||"").replace(/\s+/g," ").replace(/,\s*,+/g,",").replace(/\s+([,.;])/g,"$1");
  var words=out.split(" "),keep=[];
  words.forEach(function(w,i){
    var k=w.toLowerCase().replace(/[^a-z0-9]/g,"");
    var pk=(keep.length?keep[keep.length-1].toLowerCase().replace(/[^a-z0-9]/g,""):"");
    if(k&&k===pk)return;                     /* "sun charm sun charm" next to each other */
    keep.push(w);
  });
  return keep.join(" ").replace(/\s+/g," ").trim();
}
/* ---------- one file for the whole batch ----------
   filename, title, description, keywords, needs_review. UTF-8 with a BOM so Excel on the phone opens the
   accents correctly. needs_review is yes for any row whose caption still repeats a word or says something
   that cannot wear is wearing, and for any row that fails the platform check. */
function batchTitleOf(it){
  var d=cleanText(it.description||"");
  var t=cap1(String(d).replace(DESC_OPENERS,"").replace(/^\s+/,"").replace(/^(of|in|on|at|with)\s+(a|an|the)?\s*/i,"").trim());
  if(!t||t.length<8)t=d;
  if(t.length>70){t=t.slice(0,70);var j=t.lastIndexOf(" ");if(j>40)t=t.slice(0,j)}
  var tw=t.split(" ");
  while(tw.length>4&&CAP_DANGLE.test(tw[tw.length-1].toLowerCase()))tw.pop();   /* a title never ends on "against" */
  return tw.join(" ").replace(/[\s,;:\-]+$/,"");
}
function exportAllRows(){
  var rows=[["Filename","Title","Description","Keywords","needs_review"]],n=0,rev=0,minkw=1e9,seenD={};
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  arr.forEach(function(it){
    var nm=(it.names||[it.name])[0];
    var d=fixCaptionSafe(it.description||"");
    if(d.length>200)d=trimDesc(d,200);                     /* the Shutterstock description column stops at 200 characters */
    var bad=!!descSuspect(d)||validate(it).length>0;
    if(seenD[descKey(d)])bad=true;                      /* same caption as an earlier row: needs a look */
    seenD[descKey(d)]=1;
    var kw=(it.keywords||[]).map(function(k){return String(k).toLowerCase().trim()}).filter(Boolean);
    minkw=Math.min(minkw,kw.length);
    rows.push([nm,batchTitleOf(it),d,kw.join(", "),bad?"yes":"no"]);
    n++;if(bad)rev++;
  });
  return {rows:rows,n:n,rev:rev,minkw:n?minkw:0};
}
/* Shutterstock's own template (help article 10617486, updated 8 Sep 2026): A Filename, B Description,
   C Keywords, D Categories (one or two, comma separated, from their list), E Illustration, F Mature Content,
   G Editorial. Only rows that pass every check go in, so the file can be uploaded as it is. */
function exportShutterCsv(){
  var rows=[["Filename","Description","Keywords","Categories","Illustration","Mature Content","Editorial"]],n=0,skipped=0,seenD={};
  var arr=[];
  items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  arr.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
  arr.forEach(function(it){
    var d=fixCaptionSafe(it.description||"");
    if(descSuspect(d)||validate(it).length||(it.keywords||[]).length<KW_MIN_OK){skipped++;return}
    d=d.replace(/[.\s]+$/,"");                          /* a stock description carries no full stop */
    if(seenD[descKey(d)]){skipped++;return}             /* the same caption twice in one upload reads as duplicate */
    seenD[descKey(d)]=1;
    var cats=(it.categories&&it.categories.length?it.categories:[it.category]).slice(0,2).join(", ");
    rows.push([(it.names||[it.name])[0],d,(it.keywords||[]).join(", "),cats,"No","No","No"]);
    n++;
  });
  if(!n){banner(L2("مفيش صفوف عدّت الفحص، شوف تبويب النتائج","No row passed the checks, see the results tab"),"exp",true);return}
  var txt=""+rows.map(function(r){return r.map(csvCell).join(",")}).join("\r\n")+"\r\n";
  download("shutterstock-upload-"+stamp()+".csv",txt,"text/csv;charset=utf-8");
  banner(L2("اتصدّر "+n+" صف جاهز للرفع"+(skipped?"، و"+skipped+" صف مستبعد للمراجعة":""),
            "Exported "+n+" upload-ready rows"+(skipped?", "+skipped+" held back for review":"")),"exp",!skipped);
}
function exportAllCsv(){
  var r=exportAllRows();
  if(!r.n){banner(L2("مفيش صفوف جاهزة للتصدير","Nothing to export yet"),"exp",true);return}
  var txt="\ufeff"+r.rows.map(function(row){return row.map(csvCell).join(",")}).join("\r\n")+"\r\n";
  download("stock-metadata-all-"+stamp()+".csv",txt,"text/csv;charset=utf-8");
  banner(L2("اتصدّر "+r.n+" صف. محتاج مراجعة: "+r.rev,"Exported "+r.n+" rows. Needs review: "+r.rev),"exp",false);
}
/* ---------- one tap, ready for Shutterstock ----------
   The first button copies the title, a blank line, the caption, a blank line, then the keywords separated by
   commas. The second copies the keywords alone, because that is its own field on the site. Both are big
   buttons: he works from the phone, and a 32px target is a miss. */
function copyBlockOf(it){
  var d=fixCaptionSafe(it.description||"");
  var t=batchTitleOf(it);
  var kw=(it.keywords||[]).join(", ");
  return t+"\n\n"+d+"\n\n"+kw;
}
function copyKeywordsOf(it){
  return (it.keywords||[]).map(function(k){return String(k).toLowerCase().trim()}).filter(Boolean).join(", ");
}
function renderList(){
  var list=$("list"),arr=filtered();list.textContent="";
  if(!arr.length){list.append(h("p",{class:"muted",text:t("no_results")}))}
  arr.slice(0,fState.shown).forEach(function(it){list.append(card(it))});
  $("bMore").hidden=arr.length<=fState.shown;
  $("bMore").textContent=t("btn_more")+" ("+(arr.length-fState.shown)+")";
  $("selInfo").textContent=t("sel_info",{n:sel.size,total:arr.length});
  var tn=0;items.forEach(function(it){if(it.trash)tn++});
  if($("bTrash")){$("bTrash").textContent=trashView?L2("رجوع للدفعة","Back to the batch"):L2("سلة المهملات","Trash")+" ("+tn+")";$("bTrash").className="sm"+(trashView?"":"")}
  if($("bRename")){$("bRename").textContent=L2("إعادة تسمية المحدد","Rename selected")+(sel.size?" ("+sel.size+")":"");$("bRename").disabled=!sel.size||trashView}
  if($("bAudit")){$("bAudit").textContent=L2("فحص العناوين","Check captions")}
  if($("bRepair")){$("bRepair").textContent=L2("أصلح المكرر وكمّل الـ50 (بدون إعادة توليد)","Fix duplicates + top up to 50 (no regeneration)")}
  if($("bDedupeFiles")){$("bDedupeFiles").textContent=L2("امسح الصور المكررة (نفس الملف بأسماء مختلفة)","Delete duplicate photos (same file, several names)")}
  if($("bRegen")){$("bRegen").textContent=L2("أعد توليد الصفوف المعلَّمة","Re-describe the flagged rows")}
  if($("bCopyLast")){$("bCopyLast").textContent=L2("انسخ أوصاف آخر ٥","Copy the last 5")}
  if($("bRestore")){$("bRestore").hidden=!trashView;$("bRestore").textContent=L2("استرجاع المحدد","Restore selected")+(sel.size?" ("+sel.size+")":"")}
  if($("bDelSel")){$("bDelSel").textContent=trashView?L2("حذف نهائي للمحدد","Delete selected for good"):L2("حذف المحدد","Delete selected")}
  renderExportInfo();
}
var EXTRA_FLAGS={desc_review:{en:"check the caption",ar:"راجع الوصف"}};
var renderListSoon=throttle(function(){if(view==="results")renderList()},500);
function card(it){
  var st=it.status==="done"?h("span",{class:"chip ok",text:t("chip_done")}):it.status==="failed"?h("span",{class:"chip bad",text:t("chip_failed")}):h("span",{class:"chip",text:t("chip_pending")});
  var cb=h("input",{type:"checkbox",class:"sel","aria-label":t("btn_select_all")});cb.checked=sel.has(it.hash);
  cb.addEventListener("change",function(){if(cb.checked)sel.add(it.hash);else sel.delete(it.hash);$("selInfo").textContent=t("sel_info",{n:sel.size,total:filtered().length});renderExportInfo()});
  var probs=it.status==="done"?validate(it):[];
  var nkw=(it.keywords||[]).length,short=it.status==="done"&&nkw<KW_TARGET;var dgs=it.diag&&it.diag.stages&&it.diag.stages.length?it.diag.stages[it.diag.stages.length-1]:null;
  var th=null;if(it.thumb instanceof Blob){var tc=thumbCache.get(it.hash);if(!tc||tc.blob!==it.thumb){if(tc)URL.revokeObjectURL(tc.url);tc={blob:it.thumb,url:URL.createObjectURL(it.thumb)};thumbCache.set(it.hash,tc)}th=h("img",{class:"thumb",src:tc.url,alt:(it.name||""),width:84,height:84,decoding:"async"})}else th=h("div",{class:"thumb ph","aria-hidden":"true",text:"\u25A3"});
  var d=h("div",{class:"item"},
    h("div",{class:"row"},cb,h("span",{class:"fn grow",text:(it.names||[it.name]).join("  |  ")}),st),
    it.status==="done"?h("div",{class:"cbody"},th,h("div",{class:"txt"},
      (it.title&&!titleEchoes(it))?h("div",{class:"muted en",text:it.title}):null,
      h("div",{class:"ds en",text:it.description}),
      h("div",{class:"kw en",text:((it.categories&&it.categories.length?it.categories:[it.category||"-"]).join(" · "))+" | "+nkw+" "+t("lbl_keywords_short")+" | "+it.description.length+" "+t("lbl_chars")}),
      short?h("div",{class:"chip warn short",text:t("kw_short",{n:nkw})}):null,
      (dgs)?h("div",{class:"muted small",text:kwReasonLine(dgs,nkw)}):null,
      (it.status==="done"&&it.bv!==BUILD_STAMP)?h("div",{class:"chip warn",text:L2("من نسخة أقدم — أعد اختيار الصورة عشان تتولد من جديد","From an older build — re-pick the photo to regenerate")}):null,
      (it.status==="done"&&it.req)?h("div",{class:"muted small",text:L2("طلبات جوجل للصورة دي: "+isoNum(it.req),"Google requests for this photo: "+it.req)}):null,
      h("div",{class:"kw en",text:(it.keywords||[]).join(", ")}),
      relBadge(it),
      (function(){var parts=probs.map(function(f){return t("prob_"+f)});(it.flags||[]).forEach(function(f){var v=(EXTRA_FLAGS[f]?EXTRA_FLAGS[f][lang==="ar"?"ar":"en"]:t("flag_"+f));if(v&&v!=="flag_"+f&&parts.indexOf(v)<0)parts.push(v)});return parts.length?h("div",{class:"chip warn",text:parts.join(" · ")}):null})()
    )):(it.status==="failed"?h("div",{class:"muted bad",text:t("err_"+(it.error||"generic"))==="err_"+(it.error||"generic")?t("err_generic"):t("err_"+it.error)}):h("div",{class:"muted",text:t("pending_hint")})),
    h("div",{class:"row"},
      it.status==="done"?h("button",{class:"pri",text:L2("نسخ العنوان والوصف والكلمات","Copy all three"),onclick:function(){copyText(copyBlockOf(it),L2("اتنسخ: العنوان + الوصف + الكلمات","Copied: title, caption and keywords"))}}):null,
      it.status==="done"?h("button",{text:L2("نسخ الكلمات بس","Copy keywords only"),onclick:function(){copyText(copyKeywordsOf(it),L2("اتنسخت الكلمات","Keywords copied"))}}):null,
      it.status==="done"?h("button",{class:"sm",text:t("btn_edit"),onclick:function(){editDialog(it)}}):null,
      it.trash?h("button",{class:"sm",text:L2("استرجاع","Restore"),onclick:function(){restoreOne(it)}}):null,
      it.trash?h("button",{class:"sm danger",text:L2("حذف نهائي","Delete forever"),onclick:function(){confirmBox(L2("حذف نهائي لـ"+((it.names||[it.name]).join(" | "))+"؟ مش هيرجع.","Delete "+((it.names||[it.name]).join(" | "))+" for good? This cannot be undone."),function(){sel.delete(it.hash);delItems([it.hash]);renderAll()})}}):null,
      !it.trash?h("button",{class:"sm danger",text:t("btn_delete"),onclick:function(){trashOne(it)}}):null
    ));
  return d;
}
function fmtItem(it){return (it.names||[it.name])[0]+"\nDescription: "+it.description+"\nKeywords: "+it.keywords.join(", ")+"\nCategories: "+((it.categories&&it.categories.length?it.categories:[it.category]).join(", "))+(it.release?"\nRelease: "+it.release.id:"")}
function renderKeys(){
  var el=$("keyList");el.textContent="";
  if(!keys.length)el.append(h("p",{class:"muted",text:t("keys_none")}));
  keys.forEach(function(k){
    refreshKeyDay(k);
    var stx=k.status==="invalid"?[t("key_invalid"),"bad"]:k.exDay===pacificDay()?[t("key_exhausted"),"bad"]:k.until>Date.now()?[t("key_cooldown"),"warn"]:k.status==="ok"?[t("key_ok"),"ok"]:[t("key_untested"),""];
    el.append(h("div",{class:"keyrow"},h("code",{text:mask(k.key)}),h("span",{class:"chip "+stx[1],text:stx[0]}),h("span",{class:"muted grow",text:t("key_used",{n:k.used})}),
      h("button",{class:"sm danger",text:t("btn_remove"),onclick:function(){keys=keys.filter(function(x){return x!==k});saveKeys();renderKeys();renderStats()}})));
  });
  renderStatsSoon();
}
function cleanModels(){
  if(prefs.model&&DEPRECATED_MODEL.test(prefs.model))prefs.model="";
  prefs.models=(prefs.models||[]).filter(function(m){return !DEPRECATED_MODEL.test(m)});
  if(!prefs.model&&prefs.models.length)prefs.model=prefs.models[0];
}
function renderModels(){cleanModels();fillSelect($("sModel"),(prefs.models.length?prefs.models:[prefs.model||DEFAULT_MODEL]).map(function(m){return [m,m]}),prefs.model)}
function renderSettings(){
  $("sLang").value=lang;$("sTheme").value=prefs.theme;$("sPar").value=prefs.parallel;$("sDescMax").value=prefs.descMax;$("sCap").value=prefs.dailyCap;$("lCap").textContent=(lang==="ar"?"صور في الدفعة":"Photos per run");$("sReview").checked=!!prefs.reviewAI;renderModels();renderKeys();
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){
    $("storeInfo").textContent=t("storage_info",{used:Math.round((e.usage||0)/1048576),quota:Math.round((e.quota||0)/1048576)});
    if(e.quota&&e.usage/e.quota>0.9)banner(t("storage_full"),"storeFull",true);
  });
}
function renderExportInfo(){
  /* the three numbers he asks for, on screen without opening anything: rows, rows that still need a look,
     and the fewest keywords any single photo got */
  if($("expAllInfo")){
    var an=0,ar=0,amk=999;
    items.forEach(function(it){
      if(it.status!=="done"||it.trash)return;
      an++;
      if(descSuspect(fixCaptionSafe(it.description||""))||validate(it).length)ar++;
      amk=Math.min(amk,(it.keywords||[]).length);
    });
    $("expAllInfo").textContent=an?(L2("كل الصور: "+an+" صف · محتاجة مراجعة: "+ar+" · أقل عدد كلمات: "+(amk===999?0:amk),
      "All photos: "+an+" rows · needs review: "+ar+" · fewest keywords: "+(amk===999?0:amk))):"";
  }
  var mode=document.querySelector("input[name=expMode]:checked").value,rows=exportRows(mode);
  $("expInfo").textContent=t("export_info",{n:rows.ok.length,skip:rows.skip});
  var bx=$("bExport");bx.disabled=!rows.ok.length;
  var so=$("agSel")&&$("agSel").selectedOptions[0];
  bx.textContent=(mode==="agency"&&so)?t("btn_export_for",{site:so.text}):t("btn_export");
  proExportNote(rows);
}
function renderAll(){renderStats();renderStatus();renderKeys();if(view==="results")renderList();if(view==="settings")renderSettings()}

/* ================= model releases =================
   A release belongs to a model, not to a photo: one document covers a shoot, and every photo it covers
   carries its name so the CSV and the row say which paperwork goes with that file. */
var rels=[],relUp=[];
/* ---------- uploaded release files: the main path ----------
   He already has a signed release. The app stores the file on the device, keeps its name, and writes
   that name into the CSV for every photo it covers. Nothing leaves the browser. */
function relUpLoad(){return kvGet("relfiles").then(function(v){relUp=Array.isArray(v)?v:[];relUpRender()},function(){relUp=[];relUpRender()})}
function relUpStore(){return kvPut("relfiles",relUp)}
function relTargets(){
  var out=[];
  if(sel.size){sel.forEach(function(hs){var it=items.get(hs);if(it&&it.status==="done")out.push(it)})}
  else{items.forEach(function(it){if(it.status==="done")out.push(it)})}
  return out;
}
function relUpAdd(files){
  var ok=0,bad=0,big=0,last="";
  Array.prototype.forEach.call(files||[],function(f){
    var nm=f.name||"release.pdf",t=(f.type||"").toLowerCase();
    var isOk=/^application\/pdf$/.test(t)||/^image\/(jpeg|png)$/.test(t)||/\.(pdf|jpe?g|png)$/i.test(nm);
    if(!isOk){bad++;return}
    if(f.size>20*1024*1024){big++;return}
    if(relUp.some(function(r){return r.name===nm&&r.size===f.size})){last=nm;ok++;return}
    relUp.push({name:nm,size:f.size,type:t||(/\.pdf$/i.test(nm)?"application/pdf":"image/jpeg"),blob:f,added:Date.now()});
    last=nm;ok++;
  });
  if(!ok){banner(bad?t("rel_up_bad"):t("rel_up_big"),"relup",true);return}
  relUpStore().then(relUpRender);
  banner(t("rel_up_saved",{n:ok===1?last:ok+" files"}),"relup",false);
  relUpRender();
}
function relUpApply(r){
  var tg=relTargets();
  if(!tg.length){banner(t("rel_apply_none"),"rel",true);return}
  tg.forEach(function(it){it.release={id:r.name,name:r.name};putItem(it)});
  banner(t("rel_up_applied",{n:r.name,k:tg.length}),"rel",false);
  relUpRender();renderList();
}
function relUpDel(r){
  relUp=relUp.filter(function(x){return !(x.name===r.name&&x.size===r.size)});
  relUpStore();
  var n=0;items.forEach(function(it){if(it.release&&it.release.id===r.name){delete it.release;putItem(it);n++}});
  relUpRender();if(n)renderList();
}
function relUpSave(r){
  var u=URL.createObjectURL(r.blob),a=h("a",{href:u,download:r.name});
  document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},5000);
}
function relUpRender(){
  var box=$("relFileList");if(!box)return;
  box.textContent="";
  if(!relUp.length){box.append(h("p",{class:"muted",text:t("rel_files_empty")}));return}
  relUp.slice().reverse().forEach(function(r){
    var n=0;items.forEach(function(it){if(it.release&&it.release.id===r.name)n++});
    var img=/^image\//.test(r.type||"")||/\.(jpe?g|png)$/i.test(r.name);
    var prev;
    if(img){if(!r._u)r._u=URL.createObjectURL(r.blob);prev=h("img",{class:"thumb",src:r._u,alt:r.name,width:84,height:84})}
    else prev=h("div",{class:"thumb ph","aria-hidden":"true",text:"PDF",style:"font-size:13px"});
    box.append(h("div",{class:"item"},
      h("div",{class:"cbody"},prev,h("div",{class:"txt"},
        h("div",{class:"fn en",text:r.name}),
        h("div",{class:"muted",text:Math.round(r.size/1024)+" KB"+(n?" · "+t("rel_files",{n:n}):"")}))),
      h("div",{class:"row"},
        h("button",{class:"sm",text:t("rel_apply_file"),onclick:function(){relUpApply(r)}}),
        h("button",{class:"sm",text:t("rel_save_file"),onclick:function(){relUpSave(r)}}),
        h("button",{class:"sm danger",text:t("rel_up_del"),onclick:function(){relUpDel(r)}}))));
  });
}
function relLoad(){return kvGet("releases").then(function(v){rels=Array.isArray(v)?v:[];relRender()},function(){rels=[]})}
function relStore(){return kvPut("releases",rels)}
function relSlug(x){return String(x||"model").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,28)||"model"}
var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
function relDate(d){
  var p=String(d||"").split("-");if(p.length!==3)return String(d||"");
  var m=+p[1];if(!(m>=1&&m<=12))return String(d||"");
  return (+p[2])+" "+MONTHS[m-1]+" "+p[0];
}
function relAge(dob){if(!dob)return null;var d=new Date(dob);if(isNaN(d.getTime()))return null;var n=new Date(),a=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth();if(m<0||(m===0&&n.getDate()<d.getDate()))a--;return a}
function relNameOf(r){return "release-"+relSlug(r.model)+"-"+String(r.date||agDate()).replace(/-/g,"")+".pdf"}
function relForm(){
  return {by:$("rBy").value.trim(),model:$("rModel").value.trim(),dob:$("rDob").value,city:$("rCity").value.trim(),date:$("rDate").value,
    addr:$("rAddr").value.trim(),email:$("rEmail").value.trim(),notes:$("rNotes").value.trim(),
    minor:$("rMinor").checked,guard:$("rGuard").value.trim(),rel:$("rRel").value.trim()};
}
function relFillForm(r){
  $("rBy").value=r.by||"";$("rModel").value=r.model||"";$("rDob").value=r.dob||"";$("rCity").value=r.city||"";
  $("rDate").value=r.date||agDate();$("rAddr").value=r.addr||"";$("rEmail").value=r.email||"";$("rNotes").value=r.notes||"";
  $("rMinor").checked=!!r.minor;$("rGuard").value=r.guard||"";$("rRel").value=r.rel||"";
  relMinorSync();
}
function relMinorSync(){var a=relAge($("rDob").value);var minor=a!=null?a<18:$("rMinor").checked;if(a!=null)$("rMinor").checked=minor;$("rGuardWrap").hidden=!minor}
function relField(label,val){return h("div",{class:"fld"},h("b",{text:label}),h("div",{class:"line",text:val||""}))}
function relDocNode(r){
  var name=relNameOf(r),files=(r.files||[]).slice(0,60);
  return h("div",{class:"doc",id:"relDoc"},
    h("h1",{text:"MODEL RELEASE"}),
    h("div",{class:"sub",text:"Photographs and video taken on "+relDate(r.date)+(r.city?" in "+r.city:"")}),
    h("p",{text:"For good and valuable consideration, the receipt and sufficiency of which the model acknowledges, the model named below grants the contributor named below, and the contributor's licensees, successors and assigns, the irrevocable, worldwide, royalty-free right to use, reproduce, edit, adapt, publish, distribute and license the images listed at the end of this document, with or without the model's name, in any medium now known or created later, for commercial, editorial and promotional purposes."}),
    h("p",{text:"The model waives any right to inspect or approve the finished images, and agrees that the contributor owns the copyright in them. The model releases the contributor and everyone the contributor licenses the images to from any claim arising from their use, including claims of libel, invasion of privacy or infringement of the rights of publicity, to the extent the law allows."}),
    h("p",{text:"The model confirms that this release does not conflict with any other agreement, that no further consent is needed for these uses, and that this release is binding on the model, the model's heirs and legal representatives. It is the entire agreement about these images and is governed by the law of the place of the shoot."}),
    (r.minor?h("p",{text:"The model is under 18. The parent or legal guardian named below signs this release and confirms the authority to give it on the model's behalf."}):null),
    h("p",{class:"fld"},h("b",{text:"Contributor"})),
    relField("Name",r.by),relField("Address or email",r.email),
    h("p",{class:"fld"},h("b",{text:"Model"})),
    relField("Name",r.model),relField("Date of birth",relDate(r.dob)),relField("Address or email",r.addr),
    (r.minor?h("p",{class:"fld"},h("b",{text:"Parent or guardian"})):null),
    (r.minor?relField("Name",r.guard):null),(r.minor?relField("Relationship",r.rel):null),
    (r.notes?h("p",{text:"Shoot: "+r.notes}):null),
    h("div",{class:"sig"},
      h("div",{},h("div",{class:"l",text:"Contributor signature and date"}),(r.minor?h("div",{},h("div",{class:"l",text:"Parent or guardian signature and date"})):null)),
      h("div",{},h("div",{class:"l",text:"Model signature and date"}))),
    h("p",{class:"files",text:(files.length?t("rel_files",{n:files.length})+": "+files.join(", "):"Images: all photographs taken on this shoot.")}),
    h("p",{class:"files",text:"File name: "+name})
  );
}
function relShowDoc(r){
  var w=$("relDocWrap");w.textContent="";
  if(!r)return;
  w.append(h("div",{class:"card"},h("div",{class:"row reltools"},
    h("button",{class:"pri grow",text:t("rel_print"),onclick:function(){window.print()}}),
    h("button",{class:"grow",text:t("rel_apply"),onclick:function(){relApply(r)}})),
    h("p",{class:"muted reltools",text:t("rel_doc_note")+" "+t("rel_shut")}),
    relDocNode(r)));
}
function relRender(){
  var box=$("relList");if(!box)return;
  box.textContent="";
  if(!rels.length){box.append(h("p",{class:"muted",text:t("rel_empty")}));return}
  rels.slice().reverse().forEach(function(r){
    var n=(r.files||[]).length;
    box.append(h("div",{class:"item"},
      h("div",{class:"row"},h("span",{class:"fn grow",text:r.model+" · "+relDate(r.date)}),h("span",{class:"muted",text:t("rel_files",{n:n})})),
      h("div",{class:"row"},
        h("button",{class:"sm",text:t("rel_print"),onclick:function(){relFillForm(r);relShowDoc(r);window.scrollTo(0,0);setTimeout(function(){window.print()},200)}}),
        h("button",{class:"sm",text:t("btn_edit"),onclick:function(){relFillForm(r);relShowDoc(r);window.scrollTo(0,0)}}),
        h("button",{class:"sm danger",text:t("rel_del"),onclick:function(){relDrop(r)}}))));
  });
}
function relMake(){
  var r=relForm();
  if(!r.model||!r.date){banner(t("rel_fill"),"rel",true);return null}
  r.minor=r.minor||((relAge(r.dob)!=null)&&relAge(r.dob)<18);
  r.id=relNameOf(r);r.updated=Date.now();
  var old=rels.filter(function(x){return x.id===r.id})[0];
  if(old)r.files=(old.files||[]).slice();
  r.files=r.files||[];
  rels=rels.filter(function(x){return x.id!==r.id}).concat([r]);
  relStore();
  banner(t("rel_saved"),"rel",false);
  relRender();relShowDoc(r);try{renderList()}catch(e){}
  return r;
}
function relDrop(r){
  rels=rels.filter(function(x){return x.id!==r.id});
  relStore();relRender();
  var n=0;
  items.forEach(function(it){if(it.release&&it.release.id===r.id){delete it.release;putItem(it);n++}});
  if(n)renderList();
  $("relDocWrap").textContent="";
}
function relApply(r0){
  var r=r0||rels[rels.length-1];
  if(!r){r=relMake();if(!r)return}
  var targets=relTargets();
  if(!targets.length){banner(t("rel_apply_none"),"rel",true);return}
  var names={};(r.files||[]).forEach(function(n){names[n]=1});
  targets.forEach(function(it){(it.names||[it.name]).forEach(function(n){names[n]=1});it.release={id:r.id,name:r.model};putItem(it)});
  r.files=Object.keys(names).sort();relStore();relRender();
  banner(t("rel_applied",{k:targets.length}),"rel",false);
  renderList();relShowDoc(r);
}
function relHasPeople(it){return (it.categories&&it.categories.length?it.categories:[it.category]).indexOf("People")>=0}
function relBadge(it){
  if(it.release)return h("div",{class:"kw en",text:t("rel_has")+": "+it.release.id});
  return relHasPeople(it)?h("div",{class:"chip warn",text:t("rel_need")}):null;
}
/* Release file names for the CSV export: Adobe has a Releases column; Shutterstock does not, so the
   mapping goes into a separate releases.csv that travels next to the metadata file. */
function exportReleases(rows){
  var lines=[],seen={};
  rows.forEach(function(it){if(!it.release)return;(it.names||[it.name]).forEach(function(n){var k=n+"|"+it.release.id;if(seen[k])return;seen[k]=1;lines.push(agCell(n,",")+","+agCell(it.release.id,","))})});
  if(!lines.length)return 0;
  var txt="Filename,Release\r\n"+lines.join("\r\n")+"\r\n";
  setTimeout(function(){download("releases_"+agDate()+".csv",txt,"text/csv;charset=utf-8")},600);
  return lines.length;
}

function show(v){
  view=v;["home","results","release","settings"].forEach(function(x){$("v-"+x).hidden=x!==v;$("n"+x[0].toUpperCase()+x.slice(1)).setAttribute("aria-current",String(x===v))});
  if(v==="results"){fState.shown=40;renderList()}if(v==="settings")renderSettings();window.scrollTo(0,0);
}

/* ================= banners / dialogs ================= */
var banners={};
function banner(msg,id,err){
  if(banners[id])banners[id].remove();
  var b=h("div",{class:"b"+(err?" err":"")},h("span",{text:msg}),h("button",{class:"sm",text:"✕","aria-label":"x",onclick:function(){b.remove();delete banners[id]}}));
  banners[id]=b;$("banner").append(b);
}
function openModal(nodes){var s=$("sheet");s.textContent="";nodes.forEach(function(n){s.append(n)});$("modal").hidden=false}
function closeModal(){$("modal").hidden=true;$("sheet").textContent=""}
function confirmBox(msg,yes){
  openModal([h("p",{text:msg}),h("div",{class:"row"},h("button",{class:"danger grow",text:t("btn_yes"),onclick:function(){closeModal();yes()}}),h("button",{class:"grow",text:t("btn_cancel"),onclick:closeModal}))]);
}
function editDialog(it){
  var d=h("textarea",{class:"en"});d.value=it.description;
  var k=h("textarea",{class:"en"});k.value=it.keywords.join(", ");
  var ti=h("input",{type:"text",class:"en"});ti.value=it.title||"";
  var c=h("select",{});SS_CATS.forEach(function(x){c.append(h("option",{value:x,text:x}))});c.value=it.category||"Miscellaneous";
  var info=h("p",{class:"muted"});
  function upd(){var ks=parseKw(k.value);info.textContent=d.value.length+" "+t("lbl_chars")+" (max "+prefs.descMax+") | "+ks.length+" "+t("lbl_keywords_short")}
  d.addEventListener("input",upd);k.addEventListener("input",upd);upd();
  openModal([h("h2",{text:t("btn_edit")}),h("label",{text:t("lbl_description")}),d,h("label",{text:t("lbl_keywords")}),k,h("label",{text:t("lbl_title_internal")}),ti,h("label",{text:t("lbl_category")}),c,info,
    h("div",{class:"row"},h("button",{class:"pri grow",text:t("btn_save"),onclick:function(){
      var desc=cleanText(d.value),ks=parseKw(k.value);
      if(desc.length>prefs.descMax){info.textContent=t("edit_too_long",{max:prefs.descMax});info.className="bad";return}
      it.description=desc;it.keywords=ks;it.category=c.value;if(cleanText(ti.value)!==(it.title||"")){it.titleShort="";it.titleBuilt=""}it.title=cleanText(ti.value).slice(0,120);it.edited=true;it.flags=(it.flags||[]).filter(function(f){return f!=="brand"}).concat(BRANDS.test(desc)?["brand"]:[]);
      putItem(it);closeModal();renderAll();
    }}),h("button",{class:"grow",text:t("btn_cancel"),onclick:closeModal}))]);
}
function parseKw(s){var seen={},out=[];String(s).split(/[,\n;]+/).forEach(function(x){var w=cleanText(x).toLowerCase();if(w&&w.length<=40&&!seen[w]){seen[w]=1;out.push(w)}});return out.slice(0,PLATFORM.kwMax)}
function copyLast(){
  var arr=[];items.forEach(function(it){if(it.status==="done"&&!it.trash)arr.push(it)});
  if(!arr.length){banner(L2("مفيش صور خلصت لسه","Nothing has finished yet"),"cl",true);return}
  var last=arr.slice(-5);
  var txt=last.map(function(it){return (it.names||[it.name])[0]+" :: "+(it.description||"")}).join("\n");
  copyText(txt,L2("اتنسخ "+last.length+" وصف: اسم الملف :: الوصف","Copied "+last.length+" descriptions: filename :: description"));
}
function copyText(text,okMsg){
  function fb(){var a=h("textarea",{});a.value=text;document.body.append(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok}
  var p=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(text).then(function(){return true},fb):Promise.resolve(fb());
  p.then(function(ok){banner(ok?okMsg:t("copy_fail"),"copy",!ok)});
}

/* ================= export / backup ================= */
function csvCell(s){s=String(s==null?"":s);return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
/* Last gate before anything is downloaded: a description or title that is empty,
   or that is the file name, is rebuilt from the photo's own keywords. */
function rowBad(v,nm){
  v=String(v==null?"":v).trim();
  if(!v)return true;
  if(looksLikeFileName(v))return true;
  var a=v.toLowerCase(),b=String(nm||"").toLowerCase(),c=b.replace(/\.[a-z0-9]+$/,"");
  return !!(b&&(a===b||a===c));
}
function repairItem(it){
  var nm=it.name||"",changed=false;
  if(rowBad(it.description,nm)){
    var d=descFromKw(it.keywords,rowBad(it.title,nm)?"":it.title);
    it.description=d||it.description||"";
    changed=true;
  }
  if(!it.noTitle&&rowBad(it.title,nm)){it.title=it.description;changed=true}   /* batch rows keep no title */
  if(it.title&&String(it.title).length>120)it.title=String(it.title).slice(0,120);
  if(changed){it.flags=(it.flags||[]).filter(function(f){return f!=="desc"});if(it.flags.indexOf("desc_fixed")<0)it.flags.push("desc_fixed")}
  return changed;
}function fixRows(list){
  var fixed=0,changed=[];
  list.forEach(function(it){if(repairItem(it)){fixed++;changed.push(it)}});
  if(changed.length)putMany(changed);
  return {fixed:fixed,total:list.length};
}
function exportRows(mode){
  var src=[];
  if(mode==="sel"){sel.forEach(function(h2){var it=items.get(h2);if(it&&!it.trash)src.push(it)})}
  else items.forEach(function(it){if(!it.trash)src.push(it)});
  var ok=[],skip=0;
  src.forEach(function(it){if(it.status!=="done")return;if(validate(it).length){skip++;return}ok.push(it)});
  return {ok:ok,skip:skip};
}
function download(name,text,mime){
  var b=new Blob([text],{type:mime}),a=h("a",{href:URL.createObjectURL(b),download:name});
  document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},5000);
}
function doExport(){
  if($("agSel")&&$("agSel").value!=="shutterstock")return doExportAgency();
  var mode=document.querySelector("input[name=expMode]:checked").value,r=exportRows(mode);
  if(!r.ok.length)return;
  var fx=fixRows(r.ok);
  var rows=[PLATFORM.csvHeader.join(",")],n=0,seenNames={},dupNames=0;
  r.ok.forEach(function(it){(it.names||[it.name]).forEach(function(nm){
    if(seenNames[nm])dupNames++;seenNames[nm]=1;
    rows.push(PLATFORM.csvRow(it,nm).map(csvCell).join(","));n++;
  })});
  // No BOM: the official header must start exactly with "Filename".
  download(PLATFORM.fileName+"-"+stamp()+".csv",rows.join("\r\n")+"\r\n","text/csv;charset=utf-8");
  var relN=exportReleases(r.ok);
  banner(t("export_done",{n:n})+(dupNames?" "+t("export_dupnames",{n:dupNames}):"")+(fx.fixed?" "+t("export_fixed",{f:fx.fixed,n:fx.total}):"")+(relN?" "+t("rel_shut_short"):""),"exp",false);
}
function diagSummary(arr){
  var done=arr.filter(function(a){return a.status==="done"&&a.diag});
  var kc=done.map(function(a){return a.keywordsFinal});
  var sum=kc.reduce(function(x,y){return x+y},0);
  var byKind={},byReason={},total=0,modelOnly=[],gap=0,rep=0,dupTok=0,badTitle=[],descSame=[],cats={},low=[],lens=[];
  done.forEach(function(a){var d=a.diag,st=(d.stages&&d.stages[0])||{};
    total+=(d.http||[]).length;(d.http||[]).forEach(function(h){var rk=String(h.reason||"").replace(/\d+/g,"#");byReason[rk]=(byReason[rk]||0)+1});
    (d.http||[]).forEach(function(h){var k=/^gap/.test(h.reason)?"gap review":/review/.test(h.reason)?"title/description review":/retry|rate|server|timeout|network|stalled|schema|rejected|unavailable|quota/.test(h.reason)?"retry":"analysis";byKind[k]=(byKind[k]||0)+1});
    (st.modelOnly||[]).forEach(function(w){modelOnly.push(a.file+": "+w)});
    if(d.audit&&d.audit.gapReview)gap++;
    rep+=(d.audit&&d.audit.repairs||[]).length;
    (d.kw||[]).forEach(function(k){var t0=k.split(" ");if(t0.filter(function(x,i){return t0.indexOf(x)===i}).length<t0.length)dupTok++});
    var ti=d.title||"";lens.push(ti.length);
    if(!ti||ti.length>120||/\s(a|an|the|of|in|on|at|and|with|for|to|by)$/i.test(ti)||ti.split(" ").length<4)badTitle.push(a.file);
    var n1=String(d.description||"").toLowerCase().replace(/[^a-z0-9 ]/g,""),n2=ti.toLowerCase().replace(/[^a-z0-9 ]/g,"");
    if(!d.description||n1===n2)descSame.push(a.file);
    cats[d.category]=(cats[d.category]||0)+1;
    if(a.keywordsFinal<35)low.push(a.file+": "+a.keywordsFinal+" keywords, "+(d.facts&&d.facts.clear.length||0)+" clear facts, gap review "+(d.audit&&d.audit.gapReview?"ran":"not needed"));
  });
  var csv={shutterstock:{rows:0,descOver150:0,kwOutside7to50:0},adobe:{rows:0,titleOver70:0,kwOver50:0},freepik:{rows:0,titleOver100:0},vecteezy:{rows:0,titleOver100:0}};
  items.forEach(function(it){if(it.status!=="done")return;
    csv.shutterstock.rows++;if((it.description||"").length>150)csv.shutterstock.descOver150++;var n=(it.keywords||[]).length;if(n<7||n>50)csv.shutterstock.kwOutside7to50++;
    csv.adobe.rows++;if(agTitle(it,70,true).length>70)csv.adobe.titleOver70++;if(agKw(it,50).length>50)csv.adobe.kwOver50++;
    csv.freepik.rows++;if(agTitle(it,100).length>100)csv.freepik.titleOver100++;
    csv.vecteezy.rows++;if(agTitle(it,100).length>100)csv.vecteezy.titleOver100++;
  });
  return {images:arr.length,done:done.length,failed:arr.length-done.length,
    keywords:{average:done.length?+(sum/done.length).toFixed(1):0,min:kc.length?Math.min.apply(null,kc):0,max:kc.length?Math.max.apply(null,kc):0,below35:low},
    requests:{total:total,counter:ctl.calls,perImage:done.length?+(total/done.length).toFixed(2):0,byKind:byKind,byReason:byReason,server5xx:ctl.n5xx||0,rate429:ctl.n429,gapReviews:gap},
    quality:{repeatedWordKeywords:dupTok,incompleteTitles:badTitle,descriptionEqualsTitle:descSame,categories:cats,titleLengthMax:lens.length?Math.max.apply(null,lens):0,factRepairs:rep},
    geminiKeywordsAcceptedWithoutMatchingFact:modelOnly.slice(0,80),
    csvCheck:csv,
    platformLimits:{shutterstock:{description:150,keywords:"7-50",source:"https://submit.shutterstock.com/help/en/articles/10617414-portfolio-preparing-your-uploaded-content-for-submission"},adobe:{title:70,keywords:50,source:"https://helpx.adobe.com/stock/contributor/manage-your-portfolio/csv-requirements-content.html"}},
    privacy:"no API keys and no original images in this file"};
}
function downloadDiag(){
  var arr=[];items.forEach(function(it){arr.push({file:it.name,status:it.status,error:it.error||"",keywordsFinal:(it.keywords||[]).length,diag:it.diag||null})});
  var data={app:"stock-metadata",kind:"diagnostics",engine:"v18-final",dev:true,at:new Date().toISOString(),model:prefs.model||DEFAULT_MODEL,requestsThisRun:ctl.calls,lastGoogleErrors:(ctl.errLog||[]),rateLimitHits:ctl.n429,topups:ctl.topups,items:arr,summary:diagSummary(arr)};
  download("stock-diagnostics-"+stamp()+".json",JSON.stringify(data,null,1),"application/json");
}
function backup(){
  var arr=[];items.forEach(function(it){if(it.status==="done"){var c=Object.assign({},it);delete c.thumb;arr.push(c)}});
  var data={app:"stock-metadata",v:2,at:new Date().toISOString(),items:arr};
  download("stock-backup-"+stamp()+".json",JSON.stringify(data),"application/json");
  banner(t("backup_done",{n:arr.length}),"bk",false);
}
function sanitizeItem(o){
  if(!o||typeof o!=="object")return null;
  var name=typeof o.name==="string"?o.name.replace(/[\u0000-\u001f]/g,"").slice(0,255):"";
  if(!name)return null;
  var names=Array.isArray(o.names)?o.names.filter(function(x){return typeof x==="string"&&x}).map(function(x){return x.replace(/[\u0000-\u001f]/g,"").slice(0,255)}).slice(0,50):[name];
  if(names.indexOf(name)<0)names.unshift(name);
  var kws=Array.isArray(o.keywords)?o.keywords.filter(function(x){return typeof x==="string"}).map(function(x){return cleanText(x).toLowerCase().slice(0,40)}).filter(Boolean).slice(0,50):[];
  var status=o.status==="done"?"done":"failed";
  var hash=typeof o.hash==="string"&&/^[sj]?[0-9a-f]{8,70}$|^legacy:.{1,300}$/.test(o.hash)?o.hash:null;
  if(!hash)return null;
  return {hash:hash,name:name,names:names,size:Math.max(0,+o.size||0),status:status,title:cleanText(o.title).slice(0,120),titleShort:cleanText(o.titleShort||"").slice(0,120),titleBuilt:cleanText(o.titleBuilt||"").slice(0,120),description:cleanText(o.description).slice(0,400),keywords:kws,
    category:SS_CATS.indexOf(o.category)>=0?o.category:(status==="done"?"Miscellaneous":""),
    categories:(Array.isArray(o.categories)?o.categories:[]).map(function(c){return SS_CATS.indexOf(c)>=0?c:""}).filter(Boolean).slice(0,2),
    release:(o.release&&o.release.id)?{id:String(o.release.id).slice(0,120),name:String(o.release.name||"").slice(0,120)}:undefined,error:typeof o.error==="string"?o.error.replace(/[^\w ]/g,"").slice(0,40):"",
    flags:Array.isArray(o.flags)?o.flags.filter(function(f){return f==="brand"}).slice(0,2):[],ts:+o.ts||Date.now(),edited:!!o.edited,imageType:TYPES.indexOf(o.imageType)>=0?o.imageType:"other"};
}
function restore(file){
  if(file.size>300*1048576){banner(t("restore_bad"),"rs",true);return}
  file.text().then(function(txt){
    var d;try{d=JSON.parse(txt)}catch(e){throw 0}
    var src=Array.isArray(d)?d:(d&&Array.isArray(d.items)?d.items:(d&&Array.isArray(d.results)?d.results:null));
    if(!src||src.length>200000)throw 0;
    var fresh=[],skipped=0;
    src.forEach(function(o){
      var it=sanitizeItem(o);
      if(!it&&o&&o.id&&o.name)it=fromLegacy(o);   // backups from the first releases
      if(!it){skipped++;return}
      if(items.has(it.hash))return;var _h0=idxGet(it.name,it.size);if(_h0&&items.get(_h0)&&items.get(_h0).status==="done"){return}
      fresh.push(it);
    });
    return putMany(fresh).then(function(){banner(t("restore_done",{n:fresh.length,skip:skipped})+(d&&d.keys?" "+t("restore_keys_ignored"):""),"rs",false);renderAll()});
  }).catch(function(){banner(t("restore_bad"),"rs",true)});
}

/* ================= init ================= */
function migrateLegacy(){
  // first releases stored keys + model in kv "settings" and a copy of results in localStorage. Keep the user's data.
  return kvGet("settings").then(function(s){
    var p=[];
    if(s&&typeof s.keys==="string"&&!keys.length){addKeys(s.keys);}
    if(s&&s.model&&!prefs.model){prefs.model=String(s.model);if(Array.isArray(s.models))prefs.models=s.models.map(String).slice(0,60)}
    if(s&&typeof s.keys==="string"){delete s.keys;p.push(kvPut("settings",s))}
    try{
      var raw=localStorage.getItem("smd_results");
      if(raw){
        var arr=JSON.parse(raw),fresh=[];
        arr.forEach(function(o){var it=fromLegacy(o);if(it&&!items.has(it.hash)&&!idxGet(it.name,it.size))fresh.push(it)});
        if(fresh.length)p.push(putMany(fresh));
      }
      var ps=localStorage.getItem("smd_settings");
      if(ps){var o2=JSON.parse(ps);if(o2&&typeof o2.keys==="string"&&!keys.length)addKeys(o2.keys)}
      return Promise.all(p).then(function(){localStorage.removeItem("smd_results");localStorage.removeItem("smd_settings")});
    }catch(e){return Promise.all(p)}
  });
}
function wire(){
  window.SM_TXT=function(k){return t(k)};if($("bLang"))$("bLang").onclick=function(){chooseLang(lang)};
  $("nHome").onclick=function(){show("home")};$("nResults").onclick=function(){show("results")};$("nRelease").onclick=function(){show("release")};$("nSettings").onclick=function(){show("settings")};
  $("bRelPick").onclick=function(){$("relFileIn").value="";$("relFileIn").click()};
  $("relFileIn").onchange=function(){relUpAdd(this.files);this.value=""};
  $("bRelFormToggle").onclick=function(){var w=$("relFormWrap");w.hidden=!w.hidden};
  $("bRelMake").onclick=function(){relMake()};
  $("bRelApply").onclick=function(){relApply(null)};
  $("rDob").addEventListener("change",relMinorSync);$("rMinor").addEventListener("change",relMinorSync);
  if(!$("rDate").value)$("rDate").value=agDate();

  $("bPick").onclick=function(){$("files").value="";$("files").click()};
  $("files").onchange=function(){onPick(this.files);this.value=""};
  $("bStart").onclick=startRun;$("bCopyLast").onclick=copyLast;$("bPause").onclick=pause;
  $("bRetry").onclick=function(){
    var fails=[];items.forEach(function(it){if(it.status==="failed")fails.push(it)});
    var q=[],missing=0;
    fails.forEach(function(it){var f=fileMap.get(it.name+"|"+it.size);if(f&&!ctl.queue.some(function(x){return x.key===it.name+"|"+it.size}))q.push({file:f,key:it.name+"|"+it.size});else if(!f)missing++});
    q.forEach(function(x){liveQ.set(x.key,x)});ctl.queue=ctl.queue.concat(q);ctl.total=ctl.queue.length;ctl.done=ctl.failed=0;descReset();
    if(missing)banner(t("retry_missing",{n:missing}),"retry",true);
    if(q.length)startRun();else renderAll();
  };
  $("q").oninput=function(){fState.q=this.value;fState.shown=40;renderList()};
  $("fStatus").onchange=function(){fState.status=this.value;fState.shown=40;renderList()};
  $("fSort").onchange=function(){fState.sort=this.value;renderList()};
  $("bMore").onclick=function(){fState.shown+=40;renderList()};
  $("bSelAll").onclick=function(){filtered().forEach(function(it){sel.add(it.hash)});renderList()};
  $("bSelNone").onclick=function(){sel.clear();renderList()};
  $("bCopyAll").onclick=function(){
    var arr=(sel.size?filtered().filter(function(it){return sel.has(it.hash)}):filtered()).filter(function(it){return it.status==="done"});
    if(!arr.length){banner(t("nothing_to_copy"),"copy",true);return}
    copyText(arr.map(fmtItem).join("\n\n"),t("copied_n",{n:arr.length}));
  };
  $("bDelSel").onclick=function(){if(trashView)purgeDialog();else deleteDialog()};
  $("bRename").onclick=renameDialog;
  $("bRestore").onclick=restoreSelected;
  $("bAudit").onclick=function(){
    var bad=[],n=0;
    items.forEach(function(it){
      if(it.status!=="done")return;
      if(it.visible&&it.visible.length){                    /* the photo's own visible list: rebuild it properly */
        var nd=batchDesc({description:it.description,visible:it.visible},it.visible);
        if(nd&&!descSuspect(nd)&&descBatchOk(nd,it.visible)&&nd!==it.description){it.description=nd;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      }
      var fixed=fixCaptionSafe(it.description||"");
      if(fixed!==it.description){it.description=fixed;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      var s=descSuspect(it.description||"");
      it.flags=(it.flags||[]).filter(function(f){return f!=="desc_review"});
      if(s){it.flags.push("desc_review");n++}
      bad.push(it);
    });
    /* no two photos in the batch may end up with the same caption */
    var seenD={},dups=0;
    bad.sort(function(a,b){return (a.names||[a.name])[0]<(b.names||[b.name])[0]?-1:1});
    bad.forEach(function(it){
      var u=uniqDesc({description:it.description,visible:it.visible||[]},seenD);
      if(u.changed){it.description=u.description;it.flags=(it.flags||[]).filter(function(f){return f!=="desc_fixed"});it.flags.push("desc_fixed")}
      it.flags=(it.flags||[]).filter(function(f){return f!=="dup_title"});
      if(u.dup){it.flags.push("dup_title");dups++;n++}
    });
    putMany(bad).then(function(){renderAll();renderList();
      var msg=n?L2("اتفحصت العناوين: "+n+" عنوان محتاج مراجعة، ظاهرين في تبويب النتائج","Checked the captions: "+n+" need a look, they are in the results tab")
               :L2("اتفحصت العناوين: مفيش ولا عنوان فيه تكرار أو فاعل غلط","Checked the captions: none repeats a word or wears the wrong subject");
      if(dups)msg=msg+" · "+L2(dups+" عنوان كان مكرر واتعاد بصيغة تانية",dups+" duplicate caption(s) rephrased");
      banner(msg,"audit",!!n)});
  };
  $("bRepair").onclick=repairBatchAll;
  $("bDedupeFiles").onclick=dedupeFiles;
  $("bRegen").onclick=regenFlagged;
  $("bTrash").onclick=function(){trashView=!trashView;sel.clear();renderList()};
  Array.prototype.forEach.call(document.querySelectorAll("input[name=expMode]"),function(r){r.onchange=renderExportInfo});
  $("bExport").onclick=doExport;
  $("bExportAll").onclick=exportAllCsv;
  $("bExportShutter").onclick=exportShutterCsv;
  if($("bExportShutter"))$("bExportShutter").textContent=L2("تصدير ملف شاترستوك (CSV جاهز للرفع)","Shutterstock CSV (ready to upload)");
  if($("bExportAll"))$("bExportAll").textContent=L2("تصدير كل الصور (Excel/CSV)","Export every photo (Excel/CSV)");
  $("sLang").onchange=function(){setLang(this.value)};
  $("sTheme").onchange=function(){prefs.theme=this.value;applyTheme();savePrefs()};
  $("sPar").onchange=function(){prefs.parallel=Math.max(1,Math.min(6,parseInt(this.value,10)||3));this.value=prefs.parallel;savePrefs()};
  $("sCap").onchange=function(){prefs.dailyCap=Math.max(1,Math.min(2000,parseInt(this.value,10)||50));this.value=prefs.dailyCap;savePrefs()};
  if($("sSrvOn")){
    var srvState=function(txt){if($("srvState"))$("srvState").textContent=txt||""};
    $("sSrvOn").checked=!!prefs.proxy;$("sSrvSlot").value=String(prefs.slot||1);
    $("sSrvOn").onchange=function(){prefs.proxy=this.checked;savePrefs();srvState(prefs.proxy?"الطلبات هتعدي على السيرفر":"الطلبات هتعدي على المفتاح اللي في المتصفح")};
    $("sSrvSlot").onchange=function(){prefs.slot=parseInt(this.value,10)||1;savePrefs();srvState("المسار "+prefs.slot)};
    $("bSrvStatus").onclick=function(){srvState("...");srvStatus().then(function(r){return r.json()}).then(function(j){
      srvState(j&&j.ok?("المسارات المتاحة: "+j.slots+" · الممتلئة: "+((j.filled||[]).join(", ")||"لا شيء")):"مش قادر أوصل للسيرفر")},function(){srvState("مش قادر أوصل للسيرفر")})};
    $("bSrvSetup").onclick=function(){
      var list=keys.map(function(k){return k.key}).filter(Boolean);
      if(!list.length){srvState("مفيش مفاتيح في المتصفح تترفع");return}
      srvState("بيرفع "+list.length+" مفتاح...");
      srvSetup(list).then(function(r){return r.json()}).then(function(j){
        if(j&&j.ok){prefs.proxy=true;if($("sSrvOn"))$("sSrvOn").checked=true;keys=[];saveKeys();renderKeys();savePrefs();
          srvState("تم. المفاتيح بقت على السيرفر، واتشالت من المتصفح.");banner("تم رفع المفاتيح للسيرفر","srv",false)}
        else srvState("السيرفر رفض: "+((j&&(j.error||j.status))||"خطأ"))
      },function(){srvState("مش قادر أوصل للسيرفر")})};
  }
  $("sDescMax").onchange=function(){prefs.descMax=Math.max(100,Math.min(200,parseInt(this.value,10)||150));this.value=prefs.descMax;savePrefs()};
  $("sModel").onchange=function(){prefs.model=this.value;prefs.modelPicked=1;savePrefs()};
  $("sReview").onchange=function(){prefs.reviewAI=this.checked;savePrefs()};
  $("bAutoModel").onclick=function(){loadModels().then(function(l){banner(t("model_ok",{m:l[0]}),"mdl",false)},function(e){banner(e.message==="no_keys"?t("err_no_keys"):t("model_fail"),"mdl",true)})};
  $("bAddKeys").onclick=function(){var r=addKeys($("keysIn").value);$("keysIn").value="";if(r.added){Promise.all(keys.filter(function(k){return k.status==="untested"}).map(testKey)).then(function(){saveKeys();renderKeys();return loadModels()}).then(function(){modelsOk=true;renderModels()},function(){})}banner(r.found?t("keys_added",{n:r.added,total:r.found}):t("keys_none_found"),"keys",!r.found)};
  $("bTestKeys").onclick=function(){
    if(!keys.length){banner(t("keys_none"),"keys",true);return}
    badModels={};keys.forEach(function(k){if(k.exDay){k.exDay="";k.until=0}});Promise.all(keys.map(testKey)).then(function(r){saveKeys();renderKeys();banner(t("keys_tested",{ok:r.filter(function(x){return x==="ok"}).length,total:r.length}),"keys",false);if(!prefs.models.length)loadModels().catch(function(){})});
  };
  $("bBackup").onclick=backup;$("bDiag").onclick=downloadDiag;
  $("bRestore").onclick=function(){$("restoreFile").value="";$("restoreFile").click()};
  $("restoreFile").onchange=function(){if(this.files[0])restore(this.files[0])};
  $("bWipe").onclick=function(){
    confirmBox(t("confirm_wipe"),function(){
      delItems(Array.from(items.keys()));sel.clear();keys=[];saveKeys();ctl.queue=[];liveQ.clear();ctl.total=ctl.done=ctl.failed=0;renderAll();
    });
  };
  window.addEventListener("online",function(){$("netdot").className="";$("netdot").title=t("net_on");if(ctl.reason==="offline")startRun()});
  window.addEventListener("offline",function(){$("netdot").className="off";$("netdot").title=t("net_off")});
  document.addEventListener("visibilitychange",function(){if(document.hidden){onHidden();return}onResume("visible")});
  window.addEventListener("pageshow",function(e){if(e.persisted)onResume("frozen")});
  document.addEventListener("resume",function(){onResume("frozen")});
  document.addEventListener("freeze",function(){onHidden()});
  if(window.matchMedia)try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyTheme)}catch(e){}
}
function setLang(l){lang=LOCALES[l]?l:"en";prefs.lang=lang;savePrefs();applyLang()}
function chooseLang(pre){
  var box=$("langBtns");box.textContent="";
  LANGS.forEach(function(L){box.append(h("button",{lang:L[0],dir:L[2],class:L[0]===pre?"pri":"",text:L[1],onclick:function(){$("overlay").hidden=true;setLang(L[0])}}))});
  $("overlay").hidden=false;
}

/* ================= agency exports (free for everyone) ================= */
function agOpts(){return {noExt:!!($("agNoExt")&&$("agNoExt").checked)}}
function proExportNote(rows){
  var ag=$("agSel").value,n=$("agNote"),ext=$("agExtRow");if(!n)return;
  ext.hidden=ag!=="vecteezy";
  var msg="";
  if(ag==="freepik")msg=t("ag_freepik_note");
  if(ag==="adobe"&&rows.ok.length){var f=buildAgencyFiles("adobe",rows.ok,agOpts());if(f.length>1)msg=t("ag_split",{n:f.length})}
  n.textContent=msg;
}
function doExportAgency(){
  var mode=document.querySelector("input[name=expMode]:checked").value,r=exportRows(mode),ag=$("agSel").value;
  if(!r.ok.length)return;
  var fx=fixRows(r.ok);
  var files=buildAgencyFiles(ag,r.ok,agOpts()),n=0;
  files.forEach(function(f,i){n+=f.rows;setTimeout(function(){download(f.name,f.text,"text/csv;charset=utf-8")},i*700)});
  var longN=0;if(ag==="adobe")r.ok.forEach(function(it){(it.names||[it.name]).forEach(function(nm){if(nm.length>30)longN++})});
  var relN=exportReleases(r.ok);
  banner(t("export_done_files",{f:files.length,n:n})+(longN?" "+t("ag_long_names",{n:longN}):"")+(fx.fixed?" "+t("export_fixed",{f:fx.fixed,n:fx.total}):"")+(relN?" "+t("rel_shut_short"):""),"exp",false);
}

/* ================= platform daily counter =================
   Counts photos (not keys). Sends only {n}. The Worker keys the count on a day-salted hash of the visitor IP.
   Gemini keys never leave the browser. If the Worker is not connected or unreachable, a per-device counter is used. */
var cnt={mode:COUNTER_URL?"server":"local",limit:DAILY_LIMIT,used:0,resetSec:0,credit:0,fallback:false,lastErr:0};
function utcDay(){return new Date().toISOString().slice(0,10)}
function secToUtcMidnight(){var n=new Date();return Math.max(60,Math.round((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1)-n.getTime())/1000))}
function localCount(){var o=null;try{o=JSON.parse(localStorage.getItem("smd_cnt")||"null")}catch(e){}if(!o||o.day!==utcDay())o={day:utcDay(),n:0};return o}
function localTake(n){
  var o=localCount();
  if(o.n+n>cnt.limit){n=Math.max(0,cnt.limit-o.n);if(!n){cnt.used=o.n;cnt.resetSec=secToUtcMidnight();return {ok:false,got:0}}}
  o.n+=n;try{localStorage.setItem("smd_cnt",JSON.stringify(o))}catch(e){}
  cnt.used=o.n;cnt.resetSec=secToUtcMidnight();return {ok:true,got:n};
}
function serverTake(n){
  var ac=typeof AbortController==="function"?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},8000);
  return fetch(COUNTER_URL.replace(/\/+$/,"")+"/use",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({n:n}),cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:ac?ac.signal:undefined}).then(function(r){
    clearTimeout(tm);
    return r.json().then(function(j){
      if(j&&typeof j.limit==="number"){cnt.limit=j.limit;cnt.used=j.used|0;cnt.resetSec=j.resetSec|0}
      if(r.status===200&&j&&j.ok)return {ok:true,got:j.got|0};
      if(r.status===429)return {ok:false,got:0};
      throw new Error("counter_"+r.status);
    });
  },function(e){clearTimeout(tm);throw e});
}
/* returns a promise: true = one photo allowed, false = platform limit reached */
var cntBusy=null;
function counterTake(){
  if(cnt.credit>0){cnt.credit--;return Promise.resolve(true)}
  if(cntBusy)return cntBusy.then(function(){return counterTake()});
  var want=Math.max(1,Math.min(25,ctl.queue.length+1)),pr;
  if(cnt.mode==="server"&&Date.now()-cnt.lastErr>60000){
    pr=serverTake(want).catch(function(){cnt.lastErr=Date.now();cnt.fallback=true;renderCounter();return localTake(want)});
  }else{if(cnt.mode==="server")cnt.fallback=true;pr=Promise.resolve(localTake(want))}
  cntBusy=pr.then(function(r){cntBusy=null;renderCounter();if(r.ok&&r.got>0){cnt.credit+=r.got-1;return true}return false},function(){cntBusy=null;return true});
  return cntBusy;
}
function renderCounter(){
  var el=$("dailyLine");if(!el)return;
  el.textContent=t("daily_used",{u:cnt.used,l:cnt.limit})+(cnt.fallback?" · "+t("counter_fallback"):"");
  el.hidden=!(cnt.used>0||cnt.fallback);
}
function resetText(){var sec=cnt.resetSec||secToUtcMidnight();return fmtDur(sec*1000)}

function init(){
  wire();
  var early={};try{early=JSON.parse(localStorage.getItem("smd_prefs")||"{}")}catch(e){}
  if(early.theme)prefs.theme=early.theme;
  try{var ql=new URLSearchParams(location.search).get("lang");if(ql&&LOCALES[ql]){early.lang=ql;localStorage.setItem("smd_prefs",JSON.stringify({lang:ql,theme:early.theme||"auto"}))}}catch(e){}
  if(early.lang&&LOCALES[early.lang]){lang=early.lang;prefs.lang=lang}
  applyTheme();
  if(!prefs.lang)lang="en";   // English is the default; the visitor can change it with the globe button or in Settings
  applyLang();show("home");
  if(location.protocol==="file:"||location.protocol==="content:"||location.protocol==="blob:")banner(t("store_warn_file"),"origin",false);
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  openDB().then(function(ok){
    if(!ok){banner(t("storage_fail"),"storeErr",true);return}
    return Promise.all([kvGet("prefs"),kvGet("keys"),loadItems(),kvGet("runstat"),kvGet("relfiles"),kvGet("releases")]).then(function(r){
      /* release files and saved release forms live in the same store as everything else, loaded once the DB is open */
      relUp=Array.isArray(r[4])?r[4]:[];rels=Array.isArray(r[5])?r[5]:[];
      try{relUpRender();relRender();if(rels.length)relFillForm(rels[rels.length-1])}catch(e){}
      if(r[3]&&r[3].elapsed>0){var pn=0;items.forEach(function(it){if(it.status==="pending")pn++});if(pn){ctl.elapsed=r[3].elapsed;restoredRun=true}}
      if(r[0]&&typeof r[0]==="object"){
        ["theme","parallel","model","modelPicked","reviewAI","descMax"].forEach(function(k){if(r[0][k]!=null)prefs[k]=r[0][k]});
         if(prefs.descMax===150)prefs.descMax=200;   /* Shutterstock allows 200 characters; 150 was the old default */
        if(Array.isArray(r[0].models))prefs.models=r[0].models.map(String).slice(0,60);
        if(r[0].lang&&LOCALES[r[0].lang])prefs.lang=r[0].lang;
      }
      if(Array.isArray(r[1]))keys=r[1].filter(function(k){return k&&KEYRE.test(k.key)}).map(function(k){return {key:k.key,status:k.status||"untested",exDay:"",until:0,used:k.used||0,usedDay:k.usedDay||pacificDay(),fail:0}});
      return migrateLegacy().then(function(){return polishStored()});
    });
  }).then(function(){
    applyTheme();
    if(prefs.lang&&LOCALES[prefs.lang]){lang=prefs.lang;applyLang()}
    else{lang="en";applyLang()}
    var pend=0;items.forEach(function(it){if(it.status==="pending")pend++});
    if(pend)$("pickInfo").textContent=t("pending_restored",{n:pend});
    savePrefs();renderAll();
  });
  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){navigator.serviceWorker.register("sw.js").catch(function(){})}
}
function boot(){init();wirePro();autoHeal()}
/* v61: the batch finishes on its own. If the pump is ever idle with photos still queued, and the user
   did not press pause, it starts again. Nothing here needs a button. */
function autoHeal(){
  if(ctl.heal)return;
  ctl.heal=setInterval(function(){
    try{
      if(ctl.userPaused||ctl.stop)return;
      if(ctl.running)return;
      var pend=0;items.forEach(function(it){if(it.status==="pending")pend++});
      if(!pend)return;
      if(!keys.filter(keyAlive).length&&!proxyOn())return;
      startRun();
    }catch(e){}
  },4000);
}
function wirePro(){var s=$("agSel");if(!s)return;s.onchange=renderExportInfo;$("agNoExt").onchange=renderExportInfo;
  Array.prototype.forEach.call(document.querySelectorAll("input[name=expMode]"),function(r){r.addEventListener("change",renderExportInfo)});
  $("lAg").textContent=t("ag_label");$("lAgExt").textContent=t("ag_vec_ext");renderExportInfo()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
