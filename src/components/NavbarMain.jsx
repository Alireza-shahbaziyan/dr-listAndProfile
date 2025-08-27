import HelifaLogo from '/helifaNavbar.svg'
import Fingerprint from "../assets/Fingerprint.svg"
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';

function Navbar({ border = true }) {
    return (
        <div dir='ltr' className={`flex justify-between items-center bg-primary h-20 px-16 ${border && 'border-b border-border'}`}>
            <div className="flex items-center font-medium gap-4 text-text-primary border py-2 px-4 rounded-2xl">
                <span>ورود یا ثبت‌نام</span>
                <img src={Fingerprint} alt="Fingerprint" className="w-5 h-5" />
            </div>
            <div className="flex justify-between items-center gap-6 flex-row-reverse pl-16">
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">مشاوره آنلاین</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">نوبت‌دهی مطب</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">بررسی علائم</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">پزشک هوشمند</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">مجله سلامت</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200">مراکز درمانی</a>
                <a className="text-text-primary  hover:text-accent-blue transition-colors duration-200 flex gap-2 items-center">
                    <ChevronDown size={16} />
                    <span>دنیای سلامت</span>
                </a>
            </div>
            <div className="flex items-center gap-2">
                <h1 className="text-text-primary text-2xl font-bold">Healifa</h1>
                <img src={HelifaLogo} alt="HelifaNavbar" className="w-7 h-7" />
            </div>
        </div>
    )
}
Navbar.propTypes = {
    border: PropTypes.bool
}
export default Navbar;