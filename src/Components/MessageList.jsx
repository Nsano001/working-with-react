function MessageList() {
  const messages = [];

  if (messages.length === 0) {
    return <p>No new messages</p>;
  }

  return (
    <ul>
      {messages.map((msg, index) => (
        <li key={index}>{msg}</li>
      ))}
    </ul>
  );
}

export default MessageList;