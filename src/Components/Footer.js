function Footer(props) {
  return (
    <div className="footer">
      <h2>Cinema haqqında feedbacklər</h2>

      {props.cinema.feedbacks.map((feedback) => {
        return (
          <div className="feedback">
            <h4>{feedback.user}</h4>
            <p>{feedback.message}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Footer;