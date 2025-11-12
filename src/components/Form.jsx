import '../styles/Form.css'

function Form({ onChange }) {
    return (
        <form>
            <div>Ryan's Resume Generator</div>
            <label>
                Name:{" "}
                <input type="text" name="fullName" onChange={onChange}
                />
            </label>
            <label>
                Email:{" "}
                <input type="email" name="emailAddress" onChange={onChange}
                />
            </label>
            <label>
                Phone Number:{" "}
                <input type="text" name="phoneNumber" onChange={onChange}
                />
            </label>
            <button type="submit">Submit</button>
        </form>
    );
}

export default Form