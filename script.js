/* =========================================================
 * roman-numeral-converter - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * Có validation đầu vào 2 chiều
 * ========================================================= */

const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Chuyển đổi số La Mã",
    heading: "Chuyển đổi số La Mã",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_arabic: "Số tự nhiên (Ả Rập):",
    label_roman: "Số La Mã:",
    placeholder_arabic: "Nhập số Ả Rập",
    placeholder_roman: "Nhập số La Mã",
    button_clear: "Xóa",
    error_invalid_roman: "Số La Mã không hợp lệ.",
    error_invalid_arabic: "Số phải là số nguyên dương."
  },
  en: {
    page_title: "Roman Numeral Converter",
    heading: "Roman Numeral Converter",
    lang_label: "Language",
    button_home: "Back to Home",
    label_arabic: "Arabic number:",
    label_roman: "Roman numeral:",
    placeholder_arabic: "Enter an Arabic number",
    placeholder_roman: "Enter a Roman numeral",
    button_clear: "Clear",
    error_invalid_roman: "Invalid Roman numeral.",
    error_invalid_arabic: "Please enter a positive integer."
  },
  ja: {
    page_title: "ローマ数字変換",
    heading: "ローマ数字変換",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_arabic: "アラビア数字:",
    label_roman: "ローマ数字:",
    placeholder_arabic: "アラビア数字を入力",
    placeholder_roman: "ローマ数字を入力",
    button_clear: "クリア",
    error_invalid_roman: "無効なローマ数字です。",
    error_invalid_arabic: "正の整数を入力してください。"
  }
};

let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

/* ====================== i18n ====================== */

function t(key) {
    if (!translations[currentLang]) return key;
    const val = translations[currentLang][key];
    return val != null ? val : key;
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    // Nếu đang hiển thị lỗi, cập nhật lại text lỗi theo ngôn ngữ mới
    refreshErrors();
}

/* ====================== ERROR UI ====================== */

function showFieldError(inputEl, msg) {
    const field = inputEl.closest('.field');
    const errEl = field.querySelector('.field-error');
    field.classList.add('has-error');
    if (errEl) errEl.textContent = msg;
}

function clearFieldError(inputEl) {
    const field = inputEl.closest('.field');
    const errEl = field.querySelector('.field-error');
    field.classList.remove('has-error');
    if (errEl) errEl.textContent = '';
}

function refreshErrors() {
    document.querySelectorAll('.field.has-error').forEach(field => {
        const input = field.querySelector('input');
        if (!input) return;
        const key = input.id === 'romanNumber' ? 'error_invalid_roman' : 'error_invalid_arabic';
        const errEl = field.querySelector('.field-error');
        if (errEl) errEl.textContent = t(key);
    });
}

/* ====================== VALIDATION ====================== */

const ROMAN_OVERLINE = '\u0305';

function isValidRoman(input) {
    if (!input || typeof input !== 'string') return false;
    const str = input.trim().toUpperCase();
    if (!str) return false;

    const num = romanToArabic(str);
    if (!Number.isFinite(num) || num < 1) return false;

    // Round-trip: input phải trùng với dạng chuẩn mà tool sinh ra
    return arabicToRoman(num) === str;
}

/* ====================== LOGIC ====================== */

function convertToRoman() {
    const arabicEl = document.getElementById('arabicNumber');
    const romanEl  = document.getElementById('romanNumber');
    const raw = arabicEl.value.trim();

    if (raw === '') {
        romanEl.value = '';
        clearFieldError(arabicEl);
        return;
    }

    const num = parseInt(raw, 10);
    if (!Number.isFinite(num) || num < 1) {
        romanEl.value = '';
        showFieldError(arabicEl, t('error_invalid_arabic'));
        return;
    }

    clearFieldError(arabicEl);
    romanEl.value = arabicToRoman(num);
}

function convertToArabic() {
    const arabicEl = document.getElementById('arabicNumber');
    const romanEl  = document.getElementById('romanNumber');
    const raw = romanEl.value.trim();

    if (raw === '') {
        arabicEl.value = '';
        clearFieldError(romanEl);
        return;
    }

    const upper = raw.toUpperCase();
    if (!isValidRoman(upper)) {
        arabicEl.value = '';
        showFieldError(romanEl, t('error_invalid_roman'));
        return;
    }

    clearFieldError(romanEl);
    arabicEl.value = romanToArabic(upper);
}

function arabicToRoman(num) {
    if (num <= 3999) {
        return convertBasicToRoman(num);
    }
    const thousands = Math.floor(num / 1000);
    const remainder = num % 1000;

    let result = convertBasicToRoman(thousands) + ROMAN_OVERLINE;
    if (remainder > 0) {
        result += convertBasicToRoman(remainder);
    }
    return result;
}

function convertBasicToRoman(num) {
    const romanNumerals = [
        ["M", 1000], ["CM", 900], ["D", 500], ["CD", 400],
        ["C", 100], ["XC", 90], ["L", 50], ["XL", 40],
        ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]
    ];
    let result = '';
    for (const [roman, value] of romanNumerals) {
        while (num >= value) {
            result += roman;
            num -= value;
        }
    }
    return result;
}

function parseStandardRoman(s) {
    const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let result = 0;
    for (let i = 0; i < s.length; i++) {
        const cur = V[s[i]] || 0;
        const nxt = V[s[i + 1]] || 0;
        if (cur < nxt) result -= cur;
        else result += cur;
    }
    return result;
}

function romanToArabic(roman) {
    const str = roman.toUpperCase();

    // Tách thành các nhóm bởi overline: mỗi overline nhân nhóm phía trước với 1000
    const groups = [];
    let current = '';
    for (const ch of str) {
        if (ch === ROMAN_OVERLINE) {
            groups.push({ chars: current, mult: 1000 });
            current = '';
        } else {
            current += ch;
        }
    }
    if (current) groups.push({ chars: current, mult: 1 });

    let total = 0;
    for (const g of groups) {
        total += parseStandardRoman(g.chars) * g.mult;
    }
    return total;
}

function clearFields() {
    document.getElementById('arabicNumber').value = '';
    document.getElementById('romanNumber').value = '';

    const arabicEl = document.getElementById('arabicNumber');
    const romanEl  = document.getElementById('romanNumber');
    clearFieldError(arabicEl);
    clearFieldError(romanEl);

    arabicEl.focus();
}

/* ====================== INIT ====================== */

function init() {
    loadLang();

    document.getElementById('arabicNumber').addEventListener('input', convertToRoman);
    document.getElementById('romanNumber').addEventListener('input', convertToArabic);
    document.getElementById('clearButton').addEventListener('click', clearFields);
    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
}

init();