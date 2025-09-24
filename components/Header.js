export default function Header() {
  return (
    <header style={{ padding: '20px', textAlign: 'center', background: '#f1f1f1' }}>
      <h2>LIBdentalClinic</h2>
      <nav>
        <a href="#services" style={{ margin: '0 10px' }}>Послуги</a>
        <a href="#doctors" style={{ margin: '0 10px' }}>Лікарі</a>
        <a href="#contact" style={{ margin: '0 10px' }}>Контакти</a>
      </nav>
    </header>
  )
}