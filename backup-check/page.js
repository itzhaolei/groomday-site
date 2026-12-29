(function () {
  'use strict';
  const copy = {
    en: { language:'Language',version:'For saved backups from GroomDay 1.8',title:"What's in your saved backup?",lead:'See the record counts and check whether photo bytes are present before changing phones.',privacyTitle:'Your file stays in this tab.',privacy:'No upload, account or Pro purchase. This page does a read-only structural check; it does not restore your book or guarantee that every image will open.',backupPrivacy:'Saved backups may include owner contact details, visit notes and photos. The file is not password protected. Keep it where only people allowed to see those details can access it.',choose:'Choose a saved .gdbak or .json file',sample:'Try a sample',clear:'Clear file and result',sampleHint:'The sample deliberately contains one padded photo entry so you can see the warning without choosing your own file.',limits:'Photo checks read at most the first 16 bytes of each entry. Images are not decoded and the full customer data model is not validated.',print:'Print this count summary',nextTitle:'The safe next step in 1.8',step1:'In GroomDay, use Settings → Save a backup file, then keep the file somewhere you can find again.',step2:'On the new device, choose Restore from a backup. Review the counts and any missing-photo warning before confirming. Restoring replaces the book currently on that device.',step3:'Open a known pet, a future appointment and a before/after photo on the new device. Keep the old device and file until you have checked them.',purchase:'Restoring a backup and restoring Pro are separate. Use the purchasing Apple Account for Restore Purchase; another payment is not required just to request a restore.',footer:'GroomDay is an offline day book for solo pet groomers. Keep 8 client records free; Pro is one purchase for unlimited clients, CSV export and weekly service totals. Local pricing and availability appear in the App Store.',store:'View GroomDay',support:'Support',sampleMode:'Sample data — not your records',fileMode:'Selected file — local check',reading:'Reading the selected file…',checked:'Structure checked. Verify the restore in GroomDay.',warning:'Check complete, with warnings.',failed:'This file could not be inspected.',clients:'Client records',visits:'Appointments',refs:'Photo references',entries:'Photo entries',padded:'Padded entries',probes:'Photo starts checked',legacy:'This JSON file contains photo names, not picture bytes. Keep the original photos.',missing:'Referenced photos absent or padded',padding:'Photo entries start with zero padding and cannot be treated as usable images',duplicates:'Duplicate photo names need review in the app',trailing:'Trailing bytes were not checked',limit:'More than 2,000 photo entries: only the header and file bounds were checked.',exported:'Export date',unknownDate:'Export date is not recorded.',error:'Choose an unmodified GroomDay backup. A large or newer format may need the app’s restore preview.',truncated:'The file ends before its declared header or photo data. Keep the old copy and export again if possible.' },
    ja: { language:'言語',version:'GroomDay 1.8の保存済みバックアップ用',title:'保存したバックアップの中身は？',lead:'機種変更の前に、記録数と写真のデータが含まれるかを確認できます。',privacyTitle:'ファイルはこのタブ内に留まります。',privacy:'アップロード、アカウント、Pro購入は不要です。読み取り専用の構造確認であり、予約帳の復元や全画像の表示を保証するものではありません。',backupPrivacy:'バックアップには飼い主の連絡先、施術メモ、写真が含まれる場合があります。ファイルはパスワードで保護されていません。情報を扱う権限のある人だけが見られる場所に保管してください。',choose:'保存した .gdbak または .json を選ぶ',sample:'サンプルで試す',clear:'ファイルと結果を消去',sampleHint:'サンプルは写真1件をゼロ埋めにしてあります。自分のファイルを選ばず警告を確認できます。',limits:'写真は各項目の先頭16バイトまで確認します。画像のデコードや顧客データ全項目の検証は行いません。',print:'件数の概要を印刷',nextTitle:'1.8での次の確認',step1:'GroomDayの設定からバックアップを保存し、取り出せる場所に保管します。',step2:'新しい端末でバックアップから復元を選び、件数と写真の不足警告を確認してから確定します。その端末の現在の予約帳は置き換わります。',step3:'知っているペット、今後の予約、施術前後の写真を新端末で開きます。確認が済むまで旧端末とファイルを残してください。',purchase:'予約帳とProの復元は別です。Proは購入時のApple Accountで購入を復元します。復元のリクエストのために再購入する必要はありません。',footer:'GroomDayは個人のペット美容師向けオフライン予約帳です。顧客8件まで無料。Proは顧客数無制限、CSV、週次の施術金額を利用できる買い切りです。価格と提供地域はApp Storeに表示されます。',store:'GroomDayを見る',support:'サポート',sampleMode:'サンプルデータ — 実際の記録ではありません',fileMode:'選択したファイル — 端末内で確認',reading:'ファイルを確認中…',checked:'構造を確認しました。復元結果はGroomDayで確認してください。',warning:'確認が終わりました。注意点があります。',failed:'このファイルを確認できませんでした。',clients:'顧客の記録',visits:'予約',refs:'参照する写真',entries:'写真の項目',padded:'ゼロ埋め項目',probes:'先頭を確認した写真',legacy:'このJSONは写真名だけを保存し、画像データを含みません。元の写真を残してください。',missing:'参照写真が未収録またはゼロ埋め',padding:'先頭がゼロ埋めの写真は有効な画像と見なせません',duplicates:'重複する写真名をアプリで確認してください',trailing:'末尾の追加データは未確認です',limit:'写真が2,000件を超えるため、ヘッダーとファイル範囲のみ確認しました。',exported:'書き出し日時',unknownDate:'書き出し日時の記録はありません。',error:'変更していないGroomDayバックアップを選んでください。大きいファイルや新形式はアプリの復元プレビューで確認してください。',truncated:'宣言されたヘッダーまたは写真データの途中でファイルが終わっています。旧コピーを残し、可能なら再度書き出してください。' },
    'zh-Hant': { language:'語言',version:'適用於 GroomDay 1.8 已儲存的備份',title:'儲存的備份裡有什麼？',lead:'換機前先核對記錄數量，以及檔案是否含有照片資料。',privacyTitle:'檔案只留在這個分頁。',privacy:'不會上傳，無需帳號或購買 Pro。這是唯讀的結構檢查，不會還原預約本，也不保證每張圖片都能開啟。',backupPrivacy:'備份可能包含飼主聯絡資料、美容備註與照片，檔案沒有密碼保護。請放在只有獲授權人士可存取的位置。',choose:'選擇已儲存的 .gdbak 或 .json 檔案',sample:'試用範例',clear:'清除檔案與結果',sampleHint:'範例刻意包含一筆填零照片。無需選擇自己的檔案，也能看到警告。',limits:'照片最多檢查每筆開頭16位元組，不會解碼圖片或完整驗證客戶資料模型。',print:'列印這份數量摘要',nextTitle:'在1.8安全完成下一步',step1:'在GroomDay的設定儲存備份，放在日後找得到的位置。',step2:'在新裝置選擇從備份還原，確認數量及照片缺失警告後再繼續。還原會取代該裝置現有的預約本。',step3:'在新裝置開啟熟悉的寵物、一筆未來預約與美容前後照片。確認前請保留舊裝置與檔案。',purchase:'還原預約本與回復Pro購買是兩件事。請使用購買時的Apple帳號回復購買，要求回復不需要再次付費。',footer:'GroomDay是為單人寵物美容師設計的離線預約本。免費保存8位客戶；Pro一次購買，提供不限客戶數、CSV與每週服務金額。價格和供應地區以App Store為準。',store:'查看GroomDay',support:'支援',sampleMode:'範例資料 — 並非你的記錄',fileMode:'所選檔案 — 只在本機檢查',reading:'正在讀取所選檔案…',checked:'結構檢查完成，請到GroomDay核對還原結果。',warning:'檢查完成，有需要注意的項目。',failed:'無法檢查這個檔案。',clients:'客戶記錄',visits:'預約',refs:'引用的照片',entries:'照片項目',padded:'填零項目',probes:'已檢查照片開頭',legacy:'這份JSON包含照片名稱，不含圖片資料。請保留原始照片。',missing:'引用的照片未收錄或已填零',padding:'照片項目開頭為填零，不能當作可用圖片',duplicates:'照片名稱重複，請在App內核對',trailing:'檔案末尾的額外資料未檢查',limit:'照片超過2,000筆，僅檢查標頭與檔案範圍。',exported:'匯出日期',unknownDate:'沒有記錄匯出日期。',error:'請選擇未經修改的GroomDay備份。大型或更新格式請在App還原預覽核對。',truncated:'檔案在宣告的標頭或照片資料結束前已截斷。請保留舊副本，並在可行時重新匯出。' }
  };
  const language = document.getElementById('language');
  const fileInput = document.getElementById('backup');
  const result = document.getElementById('result');
  let current = null, controller = null, sampleMode = false, lastError = null, revision = 0;
  function strings() { return copy[language.value] || copy.en; }
  function element(tag, text, className) { const item = document.createElement(tag); item.textContent = text; if (className) item.className = className; return item; }
  function render() {
    const t = strings(); document.documentElement.lang = language.value;
    document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = t[node.dataset.copy]; });
    if (!current && !lastError) return;
    result.hidden = false; document.getElementById('counts').replaceChildren(); document.getElementById('warnings').replaceChildren();
    document.getElementById('mode').textContent = sampleMode ? t.sampleMode : t.fileMode;
    document.getElementById('print').hidden = !current;
    if (lastError) {
      document.getElementById('status').textContent = t.failed;
      document.getElementById('warnings').append(element('li', lastError.startsWith('truncated') ? t.truncated : t.error));
      document.getElementById('exported').textContent = ''; return;
    }
    const fields = [['clients',current.clients],['visits',current.appointments],['refs',current.referencedPhotos],['entries',current.photoEntries],['padded',current.paddedPhotos],['probes',current.checkedPhotos]];
    for (const [key, value] of fields) { const card = element('div', '', 'count'); card.append(element('strong', String(value)), element('span', t[key])); document.getElementById('counts').append(card); }
    const warnings = [];
    if (current.format === 'json' && current.referencedPhotos) warnings.push(t.legacy);
    if (current.missingReferences) warnings.push(`${t.missing}: ${current.missingReferences}`);
    if (current.paddedPhotos) warnings.push(`${t.padding}: ${current.paddedPhotos}`);
    if (current.duplicatePhotoNames) warnings.push(t.duplicates);
    if (current.trailingBytes) warnings.push(t.trailing);
    if (!current.allPhotoStartsChecked) warnings.push(t.limit);
    for (const warning of warnings) document.getElementById('warnings').append(element('li', warning));
    document.getElementById('status').textContent = warnings.length ? t.warning : t.checked;
    document.getElementById('exported').textContent = current.exportedAt ? `${t.exported}: ${new Date(current.exportedAt).toLocaleString(language.value)}` : t.unknownDate;
  }
  async function check(file, isSample) {
    if (controller) controller.abort(); controller = new AbortController(); const id = ++revision;
    current = null; lastError = null; sampleMode = isSample; result.hidden = false;
    document.getElementById('status').textContent = strings().reading; document.getElementById('counts').replaceChildren(); document.getElementById('warnings').replaceChildren();
    document.getElementById('print').hidden = true;
    try { const report = await GroomDayBackupCheck.inspect(file, { signal: controller.signal }); if (id !== revision) return; current = report; }
    catch (error) { if (id !== revision || error.code === 'cancelled') return; lastError = error.code || 'unsupported'; }
    render();
  }
  language.addEventListener('change', render);
  fileInput.addEventListener('change', () => { if (fileInput.files[0]) check(fileInput.files[0], false); });
  document.getElementById('sample').addEventListener('click', () => check(GroomDayBackupCheck.sample(), true));
  document.getElementById('clear').addEventListener('click', () => { revision++; if (controller) controller.abort(); current = null; lastError = null; fileInput.value = ''; result.hidden = true; });
  document.getElementById('print').addEventListener('click', () => window.print());
  const locale = navigator.language || 'en'; language.value = locale.startsWith('ja') ? 'ja' : locale.startsWith('zh') ? 'zh-Hant' : 'en'; render();
})();
