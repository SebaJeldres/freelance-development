import '../styles/section.css'

function Section({ title, description, children }) {
    return (
        <section className="section">

            <header className="section-header">
                <h2 className="section-title">
                    {title}
                </h2>

                {description && (
                    <p className="section-description">
                        {description}
                    </p>
                )}
            </header>

            <div className="section-content">
                {children}
            </div>

        </section>
    )
}

export default Section