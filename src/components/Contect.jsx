function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
      date: new Date().toLocaleString(),
    };

    const messages =
      JSON.parse(
        localStorage.getItem("messages")
      ) || [];

    messages.push(formData);

    localStorage.setItem(
      "messages",
      JSON.stringify(messages)
    );

    alert("Message Submitted Successfully!");

    e.target.reset();
  };

  return (
    <div className="contactSection">
      <h2>📧 Contact Us</h2>

      <form onSubmit={handleSubmit}>

        <div className="contactGroup">
          <label>👤 Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="contactGroup">
          <label>📩 Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="contactGroup">
          <label>💬 Message</label>

          <textarea
            rows="4"
            name="message"
            placeholder="Write your message"
            required
          />
        </div>

        <button
          type="submit"
          className="contactBtn"
        >
          🚀 Send Message
        </button>

      </form>
    </div>
  );
}

export default ContactForm;