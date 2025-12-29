import { useNavigate } from "react-router-dom";

const Home = () => {

const navigate = useNavigate();

const categories = [
  { name: "Haircut", img: "https://media.gettyimages.com/id/626538915/photo/rear-view-of-young-man-in-barbershop-having-haircut.jpg?s=612x612&w=gi&k=20&c=SyxunKAntWbDyct-LIAShMVZZHgLqTlOUaH4RBWuvr4=" },
  { name: "Hair Colour", img: "https://thumbs.dreamstime.com/b/hairdresser-combing-hair-her-client-saloon-lady-getting-professional-washed-blow-dried-424534035.jpg" },
  { name: "Hair Spa", img: "https://thumbs.dreamstime.com/b/hairdresser-combing-hair-her-client-saloon-lady-getting-professional-washed-blow-dried-424534035.jpg" },
  { name: "Facial", img: "https://media.gettyimages.com/id/626538915/photo/rear-view-of-young-man-in-barbershop-having-haircut.jpg?s=612x612&w=gi&k=20&c=SyxunKAntWbDyct-LIAShMVZZHgLqTlOUaH4RBWuvr4=" },
  { name: "Nails", img: "https://thumbs.dreamstime.com/b/hairdresser-combing-hair-her-client-saloon-lady-getting-professional-washed-blow-dried-424534035.jpg" },
];    
  return (
    <div className="w-full overflow-x-hidden">

     {/* HERO SECTION */}
<section
  className="relative h-[95vh] bg-cover bg-center"
  style={{ backgroundImage: "url('https://gracegoldstudio.com.au/wp-content/uploads/2021/05/Depositphotos_14839545_s-2019.jpg')" }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* NAVBAR */}
  <nav className="relative z-10 flex items-center justify-between px-12 py-6">
    {/* Logo */}
    <img src="/src/images/Mask group.png" alt="Go n Glow" className="h-12" />

    {/* Center pill menu */}
    <div className="hidden md:flex items-center gap-10 px-10 py-4 rounded-full bg-white/20 backdrop-blur-md text-white text-sm">
      <span>SALONS</span>
      <span className="opacity-40">|</span>
      <span>OFFERS</span>
      <span className="opacity-40">|</span>
      <span>BE A PARTNER</span>
      <span className="opacity-40">|</span>
      <span onClick={() => navigate("/contact")}>CONTACT US</span>
    </div>

    {/* Right actions */}
    <div className="flex items-center gap-6 text-white text-sm">
      <button onClick={() => navigate("/signin")}>
    Sign in
  </button>
      <button
    onClick={() => navigate("/signup")}
    className="bg-yellow-400 text-black px-6 py-2 rounded-full font-medium"
  >
    Sign up
  </button>
      <span className="opacity-70">ENG / AR</span>
    </div>
  </nav>

  {/* SEARCH BAR */}
  <div className="relative z-10 flex items-center justify-center h-full">
    <div className="flex items-center w-[90%] md:w-[65%] rounded-full bg-white/20 backdrop-blur-md px-4 py-3 text-white">

      {/* Location */}
      <div className="flex items-center gap-2 px-4">
        <span className="text-yellow-400">📍</span>
        <span className="text-sm">Duhail, Doha</span>
      </div>

      {/* Divider */}
      <div className="h-6 w-px bg-white/30" />

      {/* Search input */}
      <input
        className="flex-1 bg-transparent px-4 outline-none placeholder-white/70 text-sm"
        placeholder="Search for salons or services..."
      />

      {/* Search icon */}
      <button className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-400 text-black mr-3">
        🔍
      </button>

      {/* Advanced search */}
      <button className="bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-medium">
        Advanced Search
      </button>
    </div>
  </div>
</section>


      {/* WHICH WOULD YOU PREFER */}
      <section
  className="relative w-full py-24 px-6 md:px-16"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Fsb258ZW58MHx8MHx8fDA%3D&w=1000&q=80')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-10">
    
    {/* Left text */}
    <h2 className="text-white text-3xl md:text-4xl font-semibold max-w-sm">
      Which would you prefer?
    </h2>

    {/* Cards */}
    <div className="grid md:grid-cols-2 gap-6 ml-auto">
      {["At Salon", "At Home"].map((item) => (
        <div
          key={item}
          className="w-[320px] p-6 rounded-2xl 
                     bg-white/10 backdrop-blur-lg 
                     border border-white/10
                     text-white"
        >
          <h3 className="text-lg font-semibold mb-3">{item}</h3>
          <p className="text-sm text-gray-300 mb-5 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          </p>
          <button className="text-yellow-400 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View <span>→</span>
          </button>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* WHAT ARE YOU LOOKING FOR */}
  <section className="py-20 px-6 md:px-16 bg-white">
  {/* Header */}
  <div className="flex justify-between items-center mb-14">
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold text-black">
        What Are You Looking For?
      </h2>
      {/* small underline */}
      <div className="w-10 h-3px bg-[#1f2f44] mt-3"></div>
    </div>

    <button className="bg-[#f7b81b] hover:bg-[#e6a914] transition-colors
                       px-8 py-3 rounded-full text-sm font-medium">
      View All
    </button>
  </div>

  {/* Categories */}
  <div className="flex justify-center gap-14 flex-wrap">
    {categories.map((item) => (
      <div
        key={item.name}
        className="flex flex-col items-center gap-4 cursor-pointer"
      >
        <div className="w-36 h-36 rounded-full overflow-hidden">
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-base font-medium text-black">
          {item.name}
        </p>
      </div>
    ))}
  </div>
</section>

      {/* LIMITED TIME OFFERS */}
 

<section className="py-20 px-6 md:px-16 bg-[#f5f5f5]">
  <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">

    {/* LEFT COLUMN */}
    <div className="flex flex-col gap-6 md:col-span-2">

      {/* Top Left Card */}
      <div
        className="relative h-64 rounded-2xl overflow-hidden text-white"
        style={{
          backgroundImage: `url("https://media.timeout.com/images/106081186/750/562/image.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <img
          src={'https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/hair-salon.png'}
          className="absolute top-6 left-6 w-40"
          alt="Limited Time Offer"
        />

        <span className="absolute top-6 right-6 text-xs opacity-80">
          T&C Apply
        </span>

        <div className="relative z-10 p-6 max-w-md">
          <p className="text-sm mt-24 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>

          <button className="mt-6 bg-[#f7b81b] text-black px-8 py-3 rounded-full text-sm font-medium">
            Book Appointment
          </button>
        </div>
      </div>

      {/* Bottom Left Card */}
      <div
        className="relative h-64 rounded-2xl overflow-hidden text-white"
        style={{
          backgroundImage: `url("https://media.timeout.com/images/106081186/750/562/image.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <img
          src={'https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/hair-salon.png'}
          className="absolute top-6 left-6 w-40"
          alt="Limited Time Offer"
        />

        <span className="absolute top-6 right-6 text-xs opacity-80">
          T&C Apply
        </span>

        <div className="relative z-10 p-6 max-w-md">
          <p className="text-sm mt-24 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>

          <button className="mt-6 bg-[#f7b81b] text-black px-8 py-3 rounded-full text-sm font-medium">
            Book Appointment
          </button>
        </div>
      </div>
    </div>

    {/* RIGHT BIG CARD */}
    <div
      className="relative rounded-2xl overflow-hidden text-white min-h-540px"
      style={{
        backgroundImage: "url()",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <img
        src={'https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/spa.png'}
        className="absolute top-8 left-8 w-48"
        alt="Limited Time Offer"
      />

      <span className="absolute bottom-6 right-6 text-xs underline opacity-80">
        T&C Apply
      </span>

      <div className="relative z-10 p-8 max-w-md mt-40">
        <h3 className="text-2xl font-semibold mb-4 leading-snug">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do
        </h3>

        <p className="text-sm text-gray-200 leading-relaxed mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua
        </p>

        <button className="bg-[#f7b81b] text-black px-8 py-3 rounded-full text-sm font-medium">
          Book Appointment
        </button>
      </div>
    </div>

  </div>
</section>


      {/* RECENTLY VIEWED */}
      <section className="py-16 px-6">
        <h2 className="text-2xl font-semibold mb-8">Recently Viewed</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border rounded-xl overflow-hidden"
            >
                <img src="https://c8.alamy.com/comp/DBFHM8/woman-having-hair-cut-in-salon-DBFHM8.jpg" alt="" />
              <div   />
              <div className="p-4">
                <h3 className="font-medium text-sm">Lorem ipsum salon</h3>
                <p className="text-xs text-gray-500">Doha, Qatar</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOWNLOAD APP */}
      <section className="bg-black text-white py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Download the Glow & Go app
        </h2>
        <p className="text-gray-300 max-w-xl mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="flex gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-lg">
            App Store
          </button>
          <button className="bg-white text-black px-6 py-3 rounded-lg">
            Play Store
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#173042] text-white py-16 px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-lg font-bold mb-4">Go n Glow</h3>
            <p className="text-sm text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>Home</li>
              <li>Salons</li>
              <li>Offers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Services</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>Hair</li>
              <li>Facial</li>
              <li>Nails</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Subscribe</h4>
            <input
              className="w-full px-4 py-2 rounded-md text-black"
              placeholder="Email address"
            />
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-10">
          © 2024 Go n Glow. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
