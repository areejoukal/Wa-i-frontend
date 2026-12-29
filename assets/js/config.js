// إعدادات وعي المركزية: عنوان API ودوال تعقيم HTML.
// محليا (localhost أو فتح الصفحات كملفات) يتصل الفرونت بباك إند Laravel على المنفذ 8000.
// عند النشر على نفس النطاق يستخدم مسارا نسبيا /api دون أي تعديل.
// إذا فصلت النطاقات عند النشر (فرونت على نطاق وباك إند على نطاق آخر)،
// غيّري قيمة apiBase في فرع النشر أدناه إلى عنوان الباك إند الكامل،
// مثال: 'https://api.example.com/api' وapiOrigin إلى 'https://api.example.com'.
(function () {
    var host = window.location.hostname;
    var isLocal = window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1';

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    window.WAEI_CONFIG = {
        apiBase: isLocal ? 'http://localhost:8000/api' : '/api',
        apiOrigin: isLocal ? 'http://localhost:8000' : '',
        escapeHtml: escapeHtml,
        escapeAttribute: escapeHtml
    };
    window.escapeHtml = escapeHtml;
    window.escapeAttribute = escapeHtml;
})();
