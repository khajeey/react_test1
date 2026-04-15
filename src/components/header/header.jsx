export function Header() {
  return (
    <header>
      <div className="container">
        <div className="nav">
          <img src="/imgs/logo.svg" alt="" />

          <div style={{ display: "flex", gap: "20px" }}>
            <button id="btn-1">Вход</button>
            <button id="btn-2">Регистрация</button>
          </div>
        </div>

        <div className="head-bottom">
          <div className="left">
            <h1>команды мечты создаются здесь</h1>
            <p>
              помощник в поиске работы и сотрудников в сфере образования
            </p>
            <button id="btn-1">Начать</button>
          </div>

          <div className="right">
            <img src="/imgs/puzzle.svg" alt="" />
          </div>
        </div>
      </div>
    </header>
  );
}