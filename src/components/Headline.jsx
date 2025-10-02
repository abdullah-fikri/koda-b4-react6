import React from "react";

export const Headline = () => {
  return (
    <>
      <img
        className="h-[150px] w-full object-cover"
        src="https://miro.medium.com/v2/resize:fit:0/1*eJC832pG155t4XhGMw_l1Q.png"
        alt="background"
      />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-5 md:px-20 py-5 gap-5 md:gap-0">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
          <img
            className="w-[60px] md:w-[80px]"
            src="/img/image.png"
            alt="logo"
          />
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-semibold">fazztrack</h1>
            <span className="font-light text-gray-700 text-sm md:text-base max-w-md md:max-w-lg">
              Belajar menjadi software engineer secara online/remote selama 3–6
              bulan sampai diterima kerja, tanpa bayar di depan (ISA).
            </span>
          </div>
        </div>
        <button className="text-white bg-black px-5 py-2 rounded-full w-full md:w-auto text-sm md:text-base">
          Follow
        </button>
      </div>

      <div className="flex flex-wrap md:flex-row px-5 md:px-20 border-b py-5 border-gray-300 gap-3 md:gap-10">
        <ul className="flex flex-wrap items-center gap-5 md:gap-10">
          <li className="text-sm md:text-base cursor-pointer text-gray-500 hover:text-black">
            Tutorial
          </li>
          <li className="text-sm md:text-base cursor-pointer">
            Daftar Sekarang
          </li>
        </ul>
      </div>
    </>
  );
};
