export function Main() {
  return (
    <main>
      <section>
        <div className="section-one">
          <div className="box">
            <img src="/imgs/target.svg" alt="" />
            <h1>67</h1>
            <p style={{ textAlign: "center" }}>
              предложений о <br />
              работе
            </p>
          </div>

          <div className="box">
            <img src="/imgs/data.svg" alt="" />
            <h1>180</h1>
            <p style={{ textAlign: "center" }}>
              размещенных <br />
              резюме
            </p>
          </div>

          <div className="box">
            <img src="/imgs/magnet.svg" alt="" />
            <h1>113</h1>
            <p style={{ textAlign: "center" }}>
              приглашений на <br />
              собеседование
            </p>
          </div>
        </div>

        <div className="section-two">
          <div className="box">
            <div
              style={{
                alignSelf: "center",
                width: "300px",
                marginRight: "90px",
              }}
            >
              <h2>Для работодателей</h2>
              <p>
                Доступ к банку резюме предоставляется администрациям школ города
                Москвы. Если вы являетесь директором московской школы, вы можете
                войти в банк резюме, используя единую учетную запись ЕКИС.
              </p>
              <button id="btn-1">Вход</button>
            </div>
            <div>
              <img src="/imgs/boy.svg" alt="" />
            </div>
          </div>

          <div className="box">
            <div
              style={{
                alignSelf: "center",
                width: "300px",
                marginRight: "90px",
              }}
            >
              <h2>Для соискателей</h2>
              <p>
                Ваш помощник в поиске работы в московских школах. Бесплатная
                публикация резюме
              </p>
              <button id="btn-2">Зарегистрироваться</button>
              <button style={{ marginLeft: "10px" }} id="btn-1">
                Вход
              </button>
            </div>
            <div>
              <img src="/imgs/girl.svg" alt="" />
            </div>
          </div>
        </div>

        <div className="section-three">
          <div className="boxes">
            <div className="box">
              <div>
                <h2>1</h2>
              </div>
              <h1>Запишитесь</h1>
              <p>на консультацию</p>
            </div>

            <div
              className="box"
              style={{ backgroundColor: "#65b2d6" }}
            >
              <div>
                <h2 style={{ color: "#65b2d6" }}>2</h2>
              </div>
              <h1>Запишитесь</h1>
              <p>на консультацию</p>
            </div>
          </div>

          <div className="right">
            <h1>welcome-курс</h1>
            <p>
              Запишитесь, чтобы пройти бесплатный <br />
              welcome-курс.
            </p>
            <button style={{ width: "130px" }} id="btn-1">
              Записаться
            </button>
          </div>
        </div>

        <div className="section-four">
          <div className="top">
            <h1>
              пройдите <br /> диагностику
            </h1>
            <div>
              <p>
                Вы можете пройти профессиональную <br /> диагностику на нашем сайте
                и получить <br /> результаты сразу после ее прохождения.
              </p>
              <button
                style={{ width: "200px", marginTop: "20px" }}
                id="btn-1"
              >
                Пройти диагностику
              </button>
            </div>
            <p>В любое время и бесплатно</p>
          </div>

          <div className="bottom">
            <div id="box-one">
              <img src="/imgs/clock.svg" alt="" />
              <h1>
                в любое <br /> время
              </h1>
            </div>
            <div id="box-one">
              <img src="/imgs/gps.svg" alt="" />
              <h1>прямо на сайте</h1>
            </div>
            <div id="box-one">
              <img src="/imgs/rocket.svg" alt="" />
              <h1>бесплатно</h1>
            </div>
            <div id="box-one">
              <img src="/imgs/counter.svg" alt="" />
              <h1>результаты – сразу же</h1>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}