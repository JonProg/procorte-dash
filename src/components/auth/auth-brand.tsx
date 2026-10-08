import Image from "next/image";

export function AuthBrand() {
    return (
        <div className="absolute left-8 top-8 z-20 flex items-center sm:left-16 sm:top-16">
            <Image
                src="/logo.png"
                alt="ProCorte"
                width={180}
                height={48}
                priority
                className="h-9 w-auto object-contain"
            />
        </div>
    );
}
