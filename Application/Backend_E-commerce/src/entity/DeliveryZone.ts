import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class DeliveryZone {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    name: string // e.g. "Smouha", "Miami", "Sidi Gaber"

    @Column()
    nameAr: string // Arabic translation e.g. "سموحة"

    @Column("decimal", { precision: 10, scale: 2 })
    fee: number // Delivery fee in EGP
}
