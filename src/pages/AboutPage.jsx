function AboutPage() {
    return (
        <section className="about-page">
            <h2 className="section-title">Про застосунок</h2>
            <p>
                Цей web-застосунок є прикладом Single Page Application, створеного за
                допомогою React.
            </p>
            <p>
                У проєкті реалізовано список товарів, кошик, підрахунок загальної суми
                та клієнтський роутинг без перезавантаження сторінки.
            </p>
            <p>
                Для переходів між сторінками використовується бібліотека
                react-router-dom.
            </p>
        </section>
    );
}

export default AboutPage;