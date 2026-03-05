const Header = () => {
  return (
    <header className="flex flex-row justify-between my-[1%] mx-[10%]">
      <h1 className="text-[#1FAEBA] font-black text-4xl drop-shadow-sm drop-shadow-[#1FAEBA] cursor-pointer">
        DevClub Store
      </h1>
      <nav>
        <ul className="flex flex-row gap-10">
          <li>Home</li>
          <li>Produtos</li>
          <li>Contatos</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
