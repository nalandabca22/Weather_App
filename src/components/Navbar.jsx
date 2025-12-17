import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Navbar = (props) => {
    const inputRef = useRef(null);

    const [icon, setIcon] = useState(false)

    useEffect(() => {
        if (icon) {
            inputRef.current?.focus();
        }
    }, [icon]);

    return (

        <div className='navbar flex w-full justify-end'>
            {icon ? <input
                type="text"
                value={props.city}
                placeholder="Enter city name"
                ref={inputRef}
                className='py-1 px-2 text-2xl max-md:w-10/10 w-10/10 bg-transparent rounded-lg border-2 outline-none'
                onChange={(e) => props.setCity(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        props.onSearch();
                        inputRef.current.blur();
                        setIcon(false);
                    }
                }}
            /> : (
                <Search
                    size={42}
                    className="active:scale-95 cursor-pointer"
                    onClick={() => setIcon(true)}
                />
            )}
        </div>
    );
};

export default Navbar;
