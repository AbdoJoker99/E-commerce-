import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from "typeorm"
import { User } from "./User"
import { OrderItem } from "./OrderItem"
import { DeliveryZone } from "./DeliveryZone"

@Entity()
export class Order {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @ManyToOne(() => User)
    user: User

    @ManyToOne(() => DeliveryZone)
    deliveryZone: DeliveryZone

    @OneToMany(() => OrderItem, item => item.order, { cascade: true })
    items: OrderItem[]

    @Column("decimal", { precision: 10, scale: 2 })
    subtotal: number

    @Column("decimal", { precision: 10, scale: 2 })
    deliveryFee: number

    @Column("decimal", { precision: 10, scale: 2 })
    total: number

    @Column({ default: "pending" })
    status: string // pending, paid, shipped, delivered

    @Column({ nullable: true })
    paymentMethod: string // stripe, paymob, cash

    @CreateDateColumn()
    createdAt: Date
}
