// Ikon garis sederhana (24x24, stroke 1.6) tanpa dependensi eksternal.
import type {ReactNode} from 'react';

type Props={size?:number;className?:string};
const make=(paths:ReactNode)=>function Icon({size=18,className}:Props){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{paths}</svg>;
};

export const Mail=make(<><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></>);
export const Calendar=make(<><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>);
export const Card=make(<><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h4"/></>);
export const ArrowRight=make(<path d="M5 12h14M13 6l6 6-6 6"/>);
export const ArrowUpRight=make(<path d="M7 17 17 7M9 7h8v8"/>);
export const Check=make(<path d="m5 12.5 4.5 4.5L19 7.5"/>);
export const Download=make(<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>);
export const Search=make(<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>);
export const Close=make(<path d="M6 6l12 12M18 6 6 18"/>);
export const Loader=make(<path d="M12 3a9 9 0 1 0 9 9"/>);
export const Undo=make(<path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4"/>);
export const Info=make(<><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>);
export const Shield=make(<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/>);
export const Phone=make(<><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/></>);
export const Offline=make(<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4-2.4M19 13a10 10 0 0 0-2-1.5M2 9.5a15 15 0 0 1 4.5-2.8M22 9.5A15 15 0 0 0 11 6M12 20h.01"/>);
export const Plus=make(<path d="M12 5v14M5 12h14"/>);
export const File=make(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></>);
export const Chevron=make(<path d="m9 6 6 6-6 6"/>);
export const Sliders=make(<path d="M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4"/>);
export const Chat=make(<path d="M5 18.5V6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5ZM9 9h6M9 12.5h4"/>);
export const Lock=make(<><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></>);
export const Eye=make(<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></>);
export const Layers=make(<path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4ZM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>);
export const External=make(<path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>);
