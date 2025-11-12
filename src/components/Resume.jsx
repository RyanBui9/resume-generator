import '../styles/Resume.css'

function Resume({ fullName, email, number }) {
    return (
        <div className="resume">
            <div className="full-name">
                {fullName}
            </div>
            <div className="contact-details">
                <div>
                    {email}
                </div>
                <div>
                    {number}
                </div>
            </div>
        </div>
    )
}

export default Resume