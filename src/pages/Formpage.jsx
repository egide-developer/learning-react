import React from "react";
import "./Formpage.css"; // ✅ import external CSS

const Formpage = () => {
    return (
        <div className="form-container">
            <h2 className="form-title">Form Page</h2>

            <form>
                <div className="form-group">
                    <label htmlFor="name" className="form-label">Name:</label>
                    <input type="text" id="name" name="name" className="form-input" />
                </div>

                <div className="form-group">
                    <label htmlFor="email" className="form-label">Email:</label>
                    <input type="email" id="email" name="email" className="form-input" />
                </div>

                <div className="form-group">
                    <label htmlFor="message" className="form-label">Message:</label>
                    <textarea id="message" name="message" className="form-textarea"></textarea>
                </div>

                <button type="submit" className="form-button">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default Formpage;
