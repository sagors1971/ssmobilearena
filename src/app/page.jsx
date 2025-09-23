import React from "react";

const Homepage = () => {
  return (
    <div className="flex items-center justify-between mt-6">
      <div className="px-6 flex w-full  gap-3 h-[25vh] ">
        {/* Left */}
        <div className="flex flex-col w-2/3 gap-3">
          <h2 className="font-bold text-2xl uppercase text-center">
            lets find a Device
          </h2>

          <form action="" className="flex flex-col w-full border-1  py-6 px-2  gap-3">
            <div className="flex items-center justify-between gap-6">
              <div className="w-2/3 ">
                <div className="flex justify-between items-end w-full text-md font-bold">
                  <div className="flex justify-between items-end gap-3 ">
                    <label htmlFor="min-amout">TK.</label>
                    <input
                      className="bg-transparent  ring-1 ring-gray-300  outline-none rounded-md px-2 py-1 "
                      type="text"
                      id="min-amout"
                      name="min-amout"
                      placeholder="750"
                    />
                  </div>

                  <div className="flex justify-between items-end gap-3">
                    <label htmlFor="max-amout">TK.</label>
                    <input
                      className="bg-transparent ring-1 ring-gray-300 outline-none rounded-md px-2 py-1 "
                      type="text"
                      id="max-amout"
                      name="max-amout"
                      placeholder="175750"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col w-1/3 gap-2 outline-none ">
                <select
                  name="categories"
                  id="categories"
                  className="p-2 rounded-lg bg-gray-200"
                >
                  <option value="smartphone">Smartphone</option>
                  <option value="tablet">Tablet</option>
                </select>
                <select
                  name="brands"
                  id="brands"
                  className="p-2 rounded-lg bg-gray-200"
                >
                  <option value="oneplus">Oneplus</option>
                  <option value="mi">MI</option>
                </select>
              </div>
              
            </div>
            <button
                type="submit"
                className="bg-blue-600 w-full p-1 rounded-2xl cursor-pointer"
              >
                Find Device
              </button>
          </form>
        </div>
        {/* right */}
        <div className="w-1/3 bg-amber-300 h-full"></div>
      </div>
    </div>
  );
};

export default Homepage;
