import '../styles/global.css';

function Button() {
  const handleClick = () => {
    window.open('https://facebook.com/pearly.ae', '_blank');
  };

  return (
    <button className="cmp-button" onClick={handleClick}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
        alt="Facebook"
        style={{ width: '28px', height: '28px', display: 'block' }}
      />
    </button>
  );
}

export default Button;