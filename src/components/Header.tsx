export default function Header() {
  return (
    <header className="main-header" dir="rtl">
      <a href="#home" className="brand" aria-label="درب الرئيسية"><span>△</span> دَرْب</a>
      <nav aria-label="التنقل الرئيسي">
        <a href="#routes">الهايكنق</a>
        <a href="#guide">دليل الرحلة</a>
      </nav>
      <a href="#guide" className="header-cta">استعد للمغامرة</a>
    </header>
  );
}
