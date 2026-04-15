const Header = ({ title }) => {
  return (
    <div className="header">
      <h1>{title}</h1>
      <p style={{color: '#555', fontSize: '12px'}}>ACADEMIC TERMINAL V2.0 - SECURE SESSION</p>
    </div>
  );
};
export default Header;