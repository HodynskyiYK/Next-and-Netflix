import { Button } from "@/components/atoms/Button";
import { Logo } from "@/components/atoms/Logo";


export const Header = () => {
    return (
        <header className="header w-full flex justify-between items-center bg-neutral-900 py-6 px-8">
            <Logo />
            <Button variant="primary">
                + ADD MOVIE
            </Button>
        </header>
    );
};

