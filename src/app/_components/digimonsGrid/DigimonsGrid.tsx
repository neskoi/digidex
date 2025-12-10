import styles from './DigimonsGrid.module.css'
import { DigimonSummary } from "@/app/_utils/types";
import { DigimonGridItem } from "../digimonGridItem/DigimonGridItem";

interface DigimonsGridProps {
  digimons: DigimonSummary[]
}

export const DigimonsGrid = ({ digimons }: DigimonsGridProps) => {

  if (!digimons) return <p>NO DIGIMONS TO SHOW</p>
  const gridData = digimons.map((digimon, index) => {
    return (
      <DigimonGridItem
        key={'digimon_' + index}
        imageSrc={digimon.image}
        name={digimon.name}
        id={digimon.id}
      />
    )
  });
  return (
    <div className={styles.grid}>
      {gridData}
    </div>
  )

}