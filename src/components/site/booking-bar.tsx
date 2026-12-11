import { hotel } from "@/lib/hotel";

export function BookingBar() {
  return (
    <div className="bg-white shadow-2xl">
      <div className="mx-auto max-w-[680px] px-4 py-7 sm:px-8">
        <h2 className="mb-2.5 font-serif text-[22px] font-normal text-[#3d5a73]">
          Reserva tu estancia
        </h2>
        <p className="mb-6.5 border-b border-[#999] pb-3.5 text-[15px] text-[#555] whitespace-nowrap overflow-hidden text-ellipsis">
          Hotel & Suites Virreynal Teziutlán...
        </p>

        <div className="mb-6.5 grid grid-cols-2 gap-4 sm:gap-8">
          <div>
            <label htmlFor="llegada" className="mb-3 block text-[17px] text-[#5b7d99]">
              LLEGADA
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <input
                id="llegada"
                name="llegada"
                type="text"
                placeholder="DD/MM/AAAA"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                required
                className="w-full border-0 bg-transparent text-[17px] text-[#444] outline-none"
              />
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">▦</span>
            </div>
          </div>

          <div>
            <label htmlFor="salida" className="mb-3 block text-[17px] text-[#5b7d99]">
              SALIDA
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <input
                id="salida"
                name="salida"
                type="text"
                placeholder="DD/MM/AAAA"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                required
                className="w-full border-0 bg-transparent text-[17px] text-[#444] outline-none"
              />
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">▦</span>
            </div>
          </div>
        </div>

        <div className="mb-6.5 grid grid-cols-2 gap-4 sm:gap-8">
          <div>
            <label htmlFor="adultos" className="mb-3 block text-[17px] text-[#5b7d99]">
              ADULTOS
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <select
                id="adultos"
                name="adultos"
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-[17px] text-[#444] outline-none"
              >
                <option value="1">01</option>
                <option value="2" selected>
                  02
                </option>
                <option value="3">03</option>
                <option value="4">04</option>
                <option value="5">05</option>
                <option value="6">06</option>
              </select>
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">⌄</span>
            </div>
          </div>

          <div>
            <label htmlFor="ninos" className="mb-3 block text-[17px] text-[#5b7d99]">
              NIÑOS*
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <select
                id="ninos"
                name="ninos"
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-[17px] text-[#444] outline-none"
              >
                <option value="0" selected>
                  00
                </option>
                <option value="1">01</option>
                <option value="2">02</option>
                <option value="3">03</option>
                <option value="4">04</option>
              </select>
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">⌄</span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mx-auto mt-1.5 block w-[68%] bg-[#55748f] px-5 py-4 text-[18px] tracking-[3px] text-white transition-colors hover:bg-[#46647c]"
        >
          RESERVAR
        </button>
      </div>
    </div>
  );
}
