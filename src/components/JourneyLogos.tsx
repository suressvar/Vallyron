import Image from "next/image";
import rangaFarms from "@/assets/journey/ranga-farms.webp";
import sivakamiTraders from "@/assets/journey/sivakami-traders.webp";
import iccIndustry from "@/assets/journey/icc-industry.webp";
import rangaEstates from "@/assets/journey/ranga-estates.webp";
import devFarms from "@/assets/journey/dev-farms.webp";
import tripArro from "@/assets/journey/triparro.webp";
import kovaiHomeFoods from "@/assets/journey/kovai-home-foods.webp";
import styles from "./JourneyLogos.module.css";

const logos = [
  ["Ranga Farms", rangaFarms],
  ["Sivakami Traders", sivakamiTraders],
  ["ICC Industry", iccIndustry],
  ["Ranga Estates", rangaEstates],
  ["Dev Farms", devFarms],
  ["TripArro", tripArro],
  ["Kovai Home Foods", kovaiHomeFoods],
] as const;

export function JourneyLogos() {
  return (
    <div className={styles.showcase}>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              role="list"
              aria-label={duplicate ? undefined : "Client logos"}
              aria-hidden={duplicate || undefined}
              className={styles.logos}
            >
              {logos.map(([name, image]) => (
                <li key={name}>
                  <Image src={image} alt="" unoptimized />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
