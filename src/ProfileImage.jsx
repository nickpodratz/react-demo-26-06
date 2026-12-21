import Image from "./Image";
import profileImageDefault from "./assets/profile-image-default.jpg"

export default function ProfileImage({ src }) {
    const srcOrFallback = src ?? profileImageDefault
    return (
        <Image src={srcOrFallback} className="aspect-square object-cover p-2 rounded-full border-4 border-gray-500 sm:border-amber-200 md:border-red-500 lg:bg-linear-to-b lg:from-purple-400 lg:to-purple-800 lg:border-0" />
    )
}