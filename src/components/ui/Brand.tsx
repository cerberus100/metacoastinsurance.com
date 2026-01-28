import Image from "next/image";
import Link from "next/link";

export function Brand() {
    return (
        <Link href="/" className="flex items-center gap-3">
            <Image
                src="/assets/mci_circle_transparent_48.png"
                alt="Meta Coast"
                width={48}
                height={48}
                priority
                className="h-8 w-8"
            />
            <span className="text-white font-semibold text-xl">Meta Coast</span>
        </Link>
    );
}
