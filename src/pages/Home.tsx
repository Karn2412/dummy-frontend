import { motion } from "framer-motion";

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

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    hover: { scale: 1.02 },
  };

  return (
    <div className="w-full overflow-x-hidden">

     {/* HERO SECTION */}
<motion.section
initial={{ opacity: 0, scale: 0.98, y: 30 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
transition={{ duration: 0.9, ease: "easeOut" }}
  className="relative h-[90vh] md:h-[95vh] bg-cover bg-center"

  style={{ backgroundImage: "url('https://t4.ftcdn.net/jpg/07/50/11/23/360_F_750112313_fLR93mVjpCHqRiZJZyVfsNTIC3lRoakZ.jpg')" }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* NAVBAR */}
 <nav className="relative z-10 flex items-center justify-between px-4 md:px-12 py-4 md:py-6">
    {/* Logo */}
    <img src="/src/images/Mask group.png" alt="Go n Glow" className="h-12" />
    <button className="md:hidden text-white text-2xl">
  ☰
</button>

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
   <div className="hidden md:flex items-center gap-6 text-white text-sm">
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
  <div className="relative z-10 flex items-center justify-center h-[85%] md:h-full">
    <motion.div
     initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    className="flex flex-col md:flex-row items-stretch md:items-center
                w-[95%] md:w-[65%]
                gap-3
                rounded-2xl md:rounded-full
                bg-white/20 backdrop-blur-md
                px-4 py-4 md:py-3 text-white">

      {/* Location */}
      <div className="flex items-center gap-2 px-4">
        <span className="text-yellow-400">📍</span>
        <span className="text-sm">Duhail, Doha</span>
      </div>

      {/* Divider */}
      <div className="h-6 w-px bg-white/30" />

      {/* Search input */}
      <input
  className="w-full md:flex-1 bg-transparent px-4 py-2
             outline-none placeholder-white/70
             text-sm md:text-base"

        placeholder="Search for salons or services..."
      />

      {/* Search icon */}
      <button className="w-full md:w-10 h-12 md:h-10
                   flex items-center justify-center
                   rounded-full bg-yellow-400 text-black">
        🔍
      </button>

      {/* Advanced search */}
      <button className="hidden lg:block bg-yellow-400 text-black px-6 py-3 rounded-full text-sm font-medium">


        Advanced Search
      </button>
    </motion.div>
  </div>
</motion.section>


      {/* WHICH WOULD YOU PREFER */}
      <section
  className="relative w-full py-20 md:py-24 px-4 sm:px-6 md:px-16"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Fsb258ZW58MHx8MHx8fDA%3D&w=1000&q=80')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
    
    {/* Left text */}
    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold max-w-full md:max-w-sm">
      Which would you prefer?
    </h2>

    {/* Cards */}
    <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-6 ml-auto" variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
      {["At Salon", "At Home"].map((item) => (
        <motion.div key={item} variants={fadeUp} whileHover="hover" className="w-full sm:max-w-xs p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 text-white">
          <h3 className="text-lg font-semibold mb-3">{item}</h3>
          <p className="text-sm text-gray-300 mb-5 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <button className="text-yellow-400 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View <span>→</span></button>
        </motion.div>
      ))}
    </motion.div>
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
  <motion.div className="flex justify-center gap-6 flex-wrap" variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
    {categories.map((item) => (
      <motion.div key={item.name} variants={fadeUp} whileHover={{ scale: 1.04 }} className="flex flex-col items-center gap-3 cursor-pointer w-28 sm:w-32 md:w-36">
        <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full overflow-hidden">
          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <p className="text-sm sm:text-base font-medium text-black text-center">{item.name}</p>
      </motion.div>
    ))}
  </motion.div>
</section>

      {/* LIMITED TIME OFFERS */}
 

{/* LIMITED TIME OFFERS */}
<section className="py-16 sm:py-20 px-4 sm:px-6 md:px-16 bg-white">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

    {/* LEFT COLUMN */}
    <div className="flex flex-col gap-4 sm:gap-5 md:col-span-2">

      {/* Top Left Card */}
      <motion.div
        className="relative min-h-220px h-56 md:h-64 rounded-xl overflow-hidden text-white"
        style={{
          backgroundImage:
            `url("https://media.timeout.com/images/106081186/750/562/image.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <img
          src="https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/hair-salon.png"
          className="absolute top-4 sm:top-6 left-4 sm:left-6 w-32 sm:w-40"
          alt="Limited Time Offer"
        />

        <span className="absolute top-4 sm:top-6 right-4 sm:right-6 text-xs opacity-80">
          T&C Apply
        </span>

        <div className="relative z-10 p-4 sm:p-6 max-w-md">
          <p className="text-sm mt-16 sm:mt-20 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>

          <button className="mt-5 sm:mt-6 bg-[#f7b81b] text-black px-6 sm:px-8 py-2.5 rounded-full text-sm font-medium w-fit">
            Book Appointment
          </button>
        </div>
      </motion.div>

      {/* Bottom Left Card */}
      <motion.div
        className="relative min-h-220px h-56 md:h-64 rounded-xl overflow-hidden text-white"
        style={{
          backgroundImage:
            `url("https://media.timeout.com/images/106081186/750/562/image.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <img
          src="https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/hair-salon.png"
          className="absolute top-4 sm:top-6 left-4 sm:left-6 w-32 sm:w-40"
          alt="Limited Time Offer"
        />

        <span className="absolute top-4 sm:top-6 right-4 sm:right-6 text-xs opacity-80">
          T&C Apply
        </span>

        <div className="relative z-10 p-4 sm:p-6 max-w-md">
          <p className="text-sm mt-16 sm:mt-20 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>

          <button className="mt-5 sm:mt-6 bg-[#f7b81b] text-black px-6 sm:px-8 py-2.5 rounded-full text-sm font-medium w-fit">
            Book Appointment
          </button>
        </div>
      </motion.div>
    </div>

    {/* RIGHT BIG CARD */}
    <motion.div
      className="relative rounded-xl overflow-hidden text-white
                 min-h-260px md:min-h-540px"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
      style={{
        backgroundImage:
          `url("https://media.timeout.com/images/106081186/750/562/image.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <img
        src="https://www.timeoutdubai.com/cloud/timeoutdubai/2024/09/17/spa.png"
        className="absolute top-6 sm:top-8 left-4 sm:left-6 w-36 sm:w-48"
        alt="Limited Time Offer"
      />

      <span className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 text-xs underline opacity-80">
        T&C Apply
      </span>

      <div className="relative z-10 p-6 sm:p-8 max-w-md mt-24 sm:mt-28 md:mt-40">
        <h3 className="text-xl md:text-2xl font-semibold mb-3 sm:mb-4 leading-snug">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do
        </h3>

        <p className="text-sm text-gray-200 leading-relaxed mb-4 sm:mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
        </p>

        <button className="bg-[#f7b81b] text-black px-6 md:px-8 py-2.5 rounded-full text-sm font-medium w-fit">
          Book Appointment
        </button>
      </div>
    </motion.div>

  </div>
</section>



      {/* RECENTLY VIEWED */}
<section className="py-16 px-6 md:px-16 bg-[#fafafa]">
  {/* Header */}
  <div className="mb-10">
    <h2 className="text-2xl font-semibold text-black">
      Recently Viewed
    </h2>
    <div className="w-10 h-3px bg-[#1f2f44] mt-3"></div>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
  {[1, 2, 3, 4].map((i) => (
    <motion.div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}>
      {/* Image */}
      <div className="relative">
        <img
          src="https://c8.alamy.com/comp/DBFHM8/woman-having-hair-cut-in-salon-DBFHM8.jpg"
          alt=""
          className="h-44 sm:h-52 w-full object-cover"
        />

        {/* Offer banner */}
   <div
  className="absolute bottom-0 left-0 w-full
             bg-linear-to-r
             from-[#f7b81b]/95
             via-[#f7b81b]/70
             to-transparent
             text-white px-6 py-3
             text-base font-semibold
             flex items-center gap-3"
>
  <span className="bg-white text-[#f7b81b] rounded-full p-2 text-sm">
    %
  </span>
  Flat 20% OFF
</div>

      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title + rating */}
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-base leading-snug">
            Lorem ipsum is dolor...
          </h3>

          <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            4.4 ★
          </span>
        </div>

        {/* Service + distance */}
        <div className="flex justify-between text-sm text-gray-600">
          <p>• At Home • At Salon</p>
          <p className="text-black">9.9 km</p>
        </div>

        {/* Location */}
        <p className="text-sm text-gray-500">
          Duhail, Doha
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {["Hair Salon", "Hair Salon", "Hair Salon"].map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-gray-100 px-3 py-1 rounded-lg text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-sm pt-3">
          <span className="flex items-center justify-center w-6 h-6 rounded-full border">
            ⏱
          </span>
          <span className="text-red-500 font-medium">Closed</span>
          <span className="text-gray-600">
            opens at 11:00 AM
          </span>
        </div>
      </div>
    </motion.div>
  ))}
</div>

</section>


     {/* DOWNLOAD APP */}
<section className="relative w-full min-h-360px md:min-h-420px flex items-center py-12 md:py-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1920')", backgroundSize: "cover", backgroundPosition: "center" }}>
  <div className="absolute inset-0 bg-black/60"></div>

  <motion.div className="relative z-10 px-6 md:px-16 max-w-2xl text-white" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 md:mb-6">Download the <br />Glow & Go app</h2>

    <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-4 md:mb-6 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea</p>

    <p className="text-sm text-gray-300 mb-4">Available On</p>

    <div className="flex gap-3 sm:gap-4">
      <button className="flex items-center gap-3 bg-black text-white px-4 sm:px-5 py-2.5 rounded-xl hover:scale-105 transition">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-9 sm:h-10" />
      </button>
      <button className="flex items-center gap-3 bg-black text-white px-4 sm:px-5 py-2.5 rounded-xl hover:scale-105 transition">
        <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-9 sm:h-10" />
      </button>
    </div>
  </motion.div>
</section>


{/* POPULAR BRANDS */}
<section className="py-16 px-6 md:px-16 bg-white">
  {/* Header */}
  <div className="mb-10">
    <h2 className="text-2xl font-semibold text-black">
      Popular Brands
    </h2>
    <div className="w-10 h-3px bg-[#1f2f44] mt-3"></div>
  </div>

  {/* Cards wrapper */}
    <div className="relative">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {[1, 2, 3, 4].map((i) => (
        <motion.div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}>
          {/* Image */}
          <div className="relative">
            <img src="https://c8.alamy.com/comp/DBFHM8/woman-having-hair-cut-in-salon-DBFHM8.jpg" alt="" className={`h-44 sm:h-48 w-full object-cover ${i === 4 ? "grayscale opacity-70" : ""}`} />

            {/* Offer badge (only first card) */}
           {i === 1 && (
  <div
    className="absolute bottom-0 left-0 w-full
               bg-linear-to-r
               from-blue-600/95
               via-blue-500/70
               to-transparent
               text-white px-6 py-3
               text-base font-semibold
               flex items-center gap-3"
  >
    <span className="bg-white text-blue-600 rounded-full p-2 text-sm font-bold">
      %
    </span>
    Flat 20% OFF
  </div>
)}

          </div>

          {/* Content */}
          <div className="p-4 space-y-2">
            {/* Title + rating */}
            <div className="flex justify-between items-start gap-2">
              <h3 className="font-medium text-sm leading-snug">
                Lorem ipsum is dolor...
              </h3>

              <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
                4.4 ★
              </span>
            </div>

            {/* Service + distance */}
            <div className="flex justify-between text-xs text-gray-600">
              <p>• At Home • At Salon</p>
              <p className="text-black">9.9 km</p>
            </div>

            {/* Location */}
            <p className="text-xs text-gray-500">
              Duhail, Doha
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Hair Salon", "Hair Salon", "Hair Salon"].map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Status */}
            <div className="flex items-center gap-2 text-xs pt-3">
              <span className="w-5 h-5 rounded-full border flex items-center justify-center">
                ⏱
              </span>
              <span className="text-red-500 font-medium">
                Closed
              </span>
              <span className="text-gray-600">
                opens at 11:00 AM
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Right arrow */}
    {/* <button
      className="hidden md:flex absolute right-20px top-1/2 -translate-y-1/2
                 w-12 h-12 rounded-full bg-white shadow-md
                 items-center justify-center hover:scale-105 transition"
    >
      →
    </button> */}
  </div>
</section>


{/* FIND YOUR SALONS */}
<section className="py-16 px-6 md:px-16 bg-white">
  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
    {/* Title */}
    <div>
      <h2 className="text-2xl font-semibold text-black">
        Find Your Salons in Qatar
      </h2>
      <div className="w-10 h-3px bg-[#1f2f44] mt-3"></div>
    </div>

    {/* Toggle */}
    <div className="flex gap-3 mt-4 md:mt-0">
      <button className="px-8 py-2 rounded-full bg-[#f7b81b] text-white font-medium">
        Male
      </button>
      <button className="px-8 py-2 rounded-full bg-gray-100 text-gray-700 font-medium">
        Female
      </button>
    </div>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
    {[...Array(8)].map((_, i) => (
      <motion.div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}>
        {/* Image */}
        <div className="relative">
          <img
            src="https://c8.alamy.com/comp/DBFHM8/woman-having-hair-cut-in-salon-DBFHM8.jpg"
            alt=""
            className="h-44 sm:h-48 w-full object-cover"
          />

          {/* Offer strip (only some cards) */}
          {i % 4 === 0 && (
            <div
              className="absolute bottom-0 left-0 w-full
                         bg-linear-to-r
                         from-blue-600/95
                         via-blue-500/70
                         to-transparent
                         text-white px-6 py-3
                         text-sm font-semibold
                         flex items-center gap-3"
            >
              <span className="bg-white text-blue-600 rounded-full p-2 text-xs font-bold">
                %
              </span>
              Flat 20% OFF
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          {/* Title + rating */}
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-medium text-sm leading-snug">
              Lorem ipsum is dolor...
            </h3>

            <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
              4.4 ★
            </span>
          </div>

          {/* Service + distance */}
          <div className="flex justify-between text-xs text-gray-600">
            <p>• At Home • At Salon</p>
            <p className="text-black">9.9 km</p>
          </div>

          {/* Location */}
          <p className="text-xs text-gray-500">
            Duhail, Doha
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {["Hair Salon", "Hair Salon", "Hair Salon"].map((tag, idx) => (
              <span
                key={idx}
                className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 text-xs pt-3">
            <span className="w-5 h-5 rounded-full border flex items-center justify-center">
              ⏱
            </span>
            <span className="text-red-500 font-medium">
              Closed
            </span>
            <span className="text-gray-600">
              opens at 11:00 AM
            </span>
          </div>
        </div>
      </motion.div>
    ))}
    <div className="w-screen flex justify-center items-center">
       <button className="px-8 py-2 rounded-full bg-[#f7b81b] text-white font-medium">
        View More
      </button>
    </div>
  </div>
</section>


      {/* FOOTER */}
     <footer className="bg-[#223f54] text-white">
  {/* Top section */}
  <div className="px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
    {/* Logo & description */}
    <div className="md:col-span-1 space-y-4">
      <h2 className="text-3xl font-bold text-[#7de0e6]">
        Go n Glow
      </h2>

      <p className="text-sm text-gray-300 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Ut enim ad minim veniam
      </p>

      {/* Social icons */}
      <div className="flex gap-4 pt-2 text-gray-300">
        <span className="cursor-pointer">f</span>
        <span className="cursor-pointer">X</span>
        <span className="cursor-pointer">in</span>
        <span className="cursor-pointer">◎</span>
      </div>
    </div>

    {/* Navigation */}
    <div>
      <h4 className="font-semibold mb-4">Navigation</h4>
      <ul className="text-sm text-gray-300 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i}>Lorem Ipsum</li>
        ))}
      </ul>
    </div>

    {/* Services */}
    <div>
      <h4 className="font-semibold mb-4">Services</h4>
      <ul className="text-sm text-gray-300 space-y-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <li key={i}>Lorem Ipsum</li>
        ))}
      </ul>
    </div>

    {/* Services duplicate */}
    <div>
      <h4 className="font-semibold mb-4">Services</h4>
      <ul className="text-sm text-gray-300 space-y-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <li key={i}>Lorem Ipsum</li>
        ))}
      </ul>
    </div>

    {/* Contact + newsletter */}
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-4">Contact Us</h4>
        <p className="text-sm text-gray-300 leading-relaxed">
          Address: Building No:44, Zone 81, Street 253, 5th Floor,
          Lorem Ipsum, Doha - Qatar
        </p>

        <p className="text-sm text-gray-300 mt-3">
          Phone Number: +974 1234 5678, +974 8765 4321
        </p>

        <p className="text-sm text-gray-300 mt-2">
          Email: salon@gmail.com
        </p>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="font-semibold mb-3">
          Subscribe Our Newsletter
        </h4>

        <div className="flex bg-white rounded-full overflow-hidden">
          <input
            className="flex-1 px-4 py-2 text-sm text-black outline-none"
            placeholder="Enter email address"
          />
          <button className="bg-[#7de0e6] text-[#173042]  text-sm font-semibold">
            SEND
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="border-t border-white/10 px-6 md:px-16 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300">
    <p>
      Copyright © 2024 Go N Glow. All Rights Reserved.
      Developed by Ginger Technologies
    </p>

    <div className="flex gap-6 mt-3 md:mt-0">
      <span className="cursor-pointer">Terms & Conditions</span>
      <span className="cursor-pointer">Privacy Policy</span>
      <span className="font-semibold cursor-pointer text-white">
        BACK TO TOP
      </span>
    </div>
  </div>
</footer>

    </div>
  );
};

export default Home;
