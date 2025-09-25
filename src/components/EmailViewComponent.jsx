function EmailView(props)
{
    return (
        <main className="email-view">
            <article className="email-content">
                <div className="title">
                    <h1>{props.openEmail.title}</h1>
                </div>
                <header className="email-content--header">
                    <div className="email-info">
                        <div className="sender-info">
                            <h2>{props.openEmail.sender}</h2>
                        </div>
                    </div>
                </header>
                <section className="email-body">
                </section>
                <section className="email-actions">
                    <button onClick={props.goBack}>Back</button>
                </section>
            </article>
        </main>
    )
}
export default EmailView;