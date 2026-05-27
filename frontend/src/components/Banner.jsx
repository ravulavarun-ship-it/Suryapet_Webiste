import axios from "axios";
import { useEffect, useState } from "react";
import {
    getStrapiMediaItems,
    getStrapiMediaUrl,
    getStrapiText,
    STRAPI_URL,
} from "../lib/strapi";

function Banner() {
    const [banner, setBanner] = useState(null);

    useEffect(() => {
        axios
            .get(`${STRAPI_URL}/api/banners?populate=*`)
            .then((res) => {
                console.log(res.data);

                setBanner(res.data.data[0]);
            });
    }, []);

    if (!banner) return <p>Loading...</p>;

    const imageUrl = getStrapiMediaUrl(
        getStrapiMediaItems(banner.image)[0]
    );

    return (
        <div>
            <h1>{getStrapiText(banner, "title")}</h1>

            {imageUrl && (
                <img
                    src={imageUrl}
                    alt=""
                    className="w-full"
                />
            )}
        </div>
    );
}

export default Banner;
