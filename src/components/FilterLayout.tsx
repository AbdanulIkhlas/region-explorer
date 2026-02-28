import React, { useState } from "react";
import { useLoaderData, useSearchParams, Form } from "react-router-dom";
import {
  Globe,
  Building2,
  MapPin,
  RotateCcw,
  ChevronDown,
  ArrowDown,
  Menu,
  X,
  MapMinus
} from "lucide-react";
import type { RegionData } from "../types/region";

const FilterLayout = () => {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const selectedProvince = data.provinces.find(
    (p) => p.id === Number(provinceId),
  );
  const selectedRegency = data.regencies.find(
    (r) => r.id === Number(regencyId),
  );
  const selectedDistrict = data.districts.find(
    (d) => d.id === Number(districtId),
  );

  const availableRegencies = data.regencies.filter(
    (r) => r.province_id === Number(provinceId),
  );
  const availableDistricts = data.districts.filter(
    (d) => d.regency_id === Number(regencyId),
  );

  const handleReset = () => {
    setSearchParams({});
    setIsSidebarOpen(false);
  };

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (!val) {
      setSearchParams({});
      return;
    }
    setSearchParams({ province: val });
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (!val) {
      newParams.delete("regency");
      newParams.delete("district");
    } else {
      newParams.set("regency", val);
      newParams.delete("district");
    }
    setSearchParams(newParams);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (!val) {
      newParams.delete("district");
    } else {
      newParams.set("district", val);
    }
    setSearchParams(newParams);
    // Close sidebar on mobile after final selection for better UX
    setTimeout(() => setIsSidebarOpen(false), 300);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen bg-slate-50 font-sans text-slate-800 transition-colors duration-300">
      {/* Mobile Top Header (Visible only on mobile) */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 min-w-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm">
            <Globe className="w-5 h-5" />
          </div>
          <span className="font-bold text-[17px] text-slate-800 tracking-tight">
            Frontend Assessment
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors active:scale-95"
        >
          {isSidebarOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-20 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Wrapper */}
      <aside
        className={`
        fixed md:static inset-y-0 left-0 z-30
        w-[280px] sm:w-[320px] md:w-[320px] 
        bg-white/95 backdrop-blur-md md:bg-white border-r border-slate-200 
        flex flex-col shrink-0  
        transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        {/* Desktop Header */}
        <div className="hidden md:flex p-6 h-[80px] border-b border-slate-100 items-center gap-3 group">
          <div className="w-10 h-10 min-w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Globe className="w-5 h-5" />
          </div>
          <span className="font-bold text-[18px] text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 tracking-tight">
            Frontend Assessment
          </span>
        </div>

        {/* Filter Section */}
        <div className=" p-6 flex flex-col gap-8 overflow-y-auto ">
          <div className="flex items-center gap-2">
            <h2 className="text-[12px] font-bold text-slate-400 tracking-[0.2em] flex-1">
              FILTER WILAYAH
            </h2>
            <div className="h-[1px] bg-slate-200 flex-1"></div>
          </div>

          <Form className="flex flex-col gap-6">
            {/* Province Combo */}
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="province"
                className="text-[11px] font-bold text-slate-500 uppercase tracking-wide flex items-center group-hover:text-blue-500 transition-colors"
                title="Pilih Provinsi Anda"
              >
                Provinsi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <MapMinus className="w-4 h-4" />
                </div>
                <select
                  id="province"
                  name="province"
                  value={provinceId || ""}
                  onChange={handleProvinceChange}
                  className="w-full pl-11 pr-10 py-[11px] bg-white border border-slate-300 rounded-xl text-[14px] text-slate-700 font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow cursor-pointer"
                >
                  <option value="" disabled hidden>
                    Pilih Provinsi
                  </option>
                  {data.provinces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-slate-400 z-10 group-focus-within:text-blue-500 transition-colors group-hover:translate-y-[1px]">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Regency Combo */}
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="regency"
                className="text-[11px] font-bold text-slate-500 uppercase tracking-wide flex items-center group-hover:text-blue-500 transition-colors"
              >
                Kota/Kabupaten
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Building2 className="w-4 h-4" />
                </div>
                <select
                  id="regency"
                  name="regency"
                  value={regencyId || ""}
                  onChange={handleRegencyChange}
                  disabled={!provinceId}
                  className="w-full pl-11 pr-10 py-[11px] bg-white border border-slate-300 rounded-xl text-[14px] text-slate-700 font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-200 disabled:shadow-none disabled:hover:shadow-none cursor-pointer disabled:cursor-not-allowed"
                >
                  <option value="" disabled hidden>
                    Pilih Kota/Kabupaten
                  </option>
                  {availableRegencies.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-slate-400 z-10 group-focus-within:text-blue-500 transition-colors group-hover:translate-y-[1px]">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* District Combo */}
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="district"
                className="text-[11px] font-bold text-slate-500 uppercase tracking-wide flex items-center group-hover:text-blue-500 transition-colors"
              >
                Kecamatan
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <select
                  id="district"
                  name="district"
                  value={districtId || ""}
                  onChange={handleDistrictChange}
                  disabled={!regencyId}
                  className="w-full pl-11 pr-10 py-[11px] bg-white border border-slate-300 rounded-xl text-[14px] text-slate-700 font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-200 disabled:shadow-none disabled:hover:shadow-none cursor-pointer disabled:cursor-not-allowed"
                >
                  <option value="" disabled hidden>
                    Pilih Kecamatan
                  </option>
                  {availableDistricts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-slate-400 z-10 group-focus-within:text-blue-500 transition-colors group-hover:translate-y-[1px]">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Form>
        </div>

        {/* Action Button */}
        <div className="px-6 py-6  md:border-t-0 border-t border-slate-100">
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 py-3.5 border border-blue-200 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-xl text-[13px] font-bold tracking-wide transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group"
          >
            <RotateCcw
              className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-500"
              strokeWidth={2.5}
            />
            RESET FILTER
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden relative min-h-[calc(100vh-68px)] md:min-h-screen">
        {/* Breadcrumb Header */}
        <div className="relative z-10 breadcrumb px-4 md:px-8 py-4 min-h-[60px] md:h-[80px] border-b border-slate-100 flex flex-wrap items-center gap-2 text-[13px] md:text-[14px] bg-white/80 backdrop-blur-md">
          <span className="text-slate-500 font-medium hover:text-slate-800 transition-colors cursor-default">
            Indonesia
          </span>

          {selectedProvince && (
            <React.Fragment>
              <span className="text-slate-300 text-xs mt-0.5">›</span>
              <span
                className={`font-medium transition-colors ${!selectedRegency ? "text-blue-600" : "text-slate-500 hover:text-slate-800 cursor-default"}`}
              >
                {selectedProvince.name}
              </span>
            </React.Fragment>
          )}

          {selectedRegency && (
            <React.Fragment>
              <span className="text-slate-300 text-xs mt-0.5">›</span>
              <span
                className={`font-medium transition-colors ${!selectedDistrict ? "text-blue-600" : "text-slate-500 hover:text-slate-800 cursor-default"}`}
              >
                {selectedRegency.name}
              </span>
            </React.Fragment>
          )}

          {selectedDistrict && (
            <React.Fragment>
              <span className="text-slate-300 text-xs mt-0.5">›</span>
              <span className="font-semibold text-blue-600 drop-shadow-sm">
                {selectedDistrict.name}
              </span>
            </React.Fragment>
          )}
        </div>

        {/* Dynamic Display */}
        <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 sm:px-6 overflow-y-auto relative z-10">
          {!selectedProvince ? (
            <div className="text-slate-400 flex flex-col items-center gap-6 p-8 rounded-3xl bg-slate-50 border border-slate-100/50 shadow-sm max-w-md w-full text-center transition-all duration-500 opacity-80 hover:opacity-100">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <Globe
                  className="w-24 h-24 text-slate-300 relative z-10"
                  strokeWidth={1}
                />
              </div>
              <p className="text-[16px] md:text-[18px] font-medium text-slate-500">
                Silakan pilih wilayah pada filter untuk memulai.
              </p>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden mt-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm shadow-md hover:bg-blue-700 active:scale-95 transition-all w-full flex justify-center items-center gap-2"
              >
                <Building2 className="w-4 h-4" />
                Buka Filter Regiones
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center w-full max-w-3xl text-center flex-1 pb-16">
              {/* PROVINSI */}
              <div className="flex flex-col items-center w-full fade-in slide-in-from-bottom transition-all duration-700">
                <h3 className="text-[10px] md:text-[11px] md:mb-4  font-bold text-blue-300 tracking-[0.2em] uppercase">
                  Provinsi
                </h3>
                <h1 className="text-[40px] sm:text-[52px] md:text-[64px] font-bold text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-800 to-slate-600 tracking-tight leading-none mb-4 drop-shadow-sm">
                  {selectedProvince.name}
                </h1>
              </div>

              {selectedRegency && (
                <React.Fragment>
                  <ArrowDown className="w-5 h-5 md:w-[22px] md:h-[27px] text-slate-300 my-6 md:my-12 animate-bounce delay-100" />
                  <div className="flex flex-col items-center w-full fade-in slide-in-from-top transition-all duration-700 delay-150">
                    <h3 className="text-[10px] md:text-[11px] md:mb-4  font-bold text-blue-300 tracking-[0.2em] uppercase">
                      Kota / Kabupaten
                    </h3>
                    <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold text-slate-800 tracking-tight leading-none mb-4">
                      {selectedRegency.name}
                    </h2>
                  </div>
                </React.Fragment>
              )}

              {selectedDistrict && (
                <React.Fragment>
                  <ArrowDown className="w-5 h-5 md:w-[22px] md:h-[27px] md:mb-10 text-slate-300 my-6 md:my-12 animate-bounce delay-200" />
                  <div className="flex flex-col items-center w-full fade-in slide-in-from-top transition-all duration-700 delay-300 mt-2">
                    <h3 className="text-[10px] md:text-[11px] md:mb-4  font-bold text-blue-300 tracking-[0.2em] uppercase">
                      Kecamatan
                    </h3>
                    <h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-bold text-slate-700 tracking-tight leading-none">
                      {selectedDistrict.name}
                    </h2>
                  </div>
                </React.Fragment>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FilterLayout;
