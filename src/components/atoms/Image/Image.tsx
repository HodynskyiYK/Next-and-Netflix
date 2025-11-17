import NextImage from "next/image";

const Image = () => {
    return <NextImage
        className="image"
        src="/public/next.svg"
        alt="Next.js Logo"
        width={180}
        height={37}
    />;
};

export default Image;
