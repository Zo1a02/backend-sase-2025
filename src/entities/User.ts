import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Task } from "./Task";


@Entity("user", { schema: "taskmanager" })
export class User {
    @PrimaryGeneratedColumn({ type: "int", name: "user_id", unsigned: true })
    userid: number;
  
    @Column("varchar", { name: "username", length: 255 })
    username: string;

    @Column("varchar", { name: "password", length: 255 })
    password: string;

    @OneToMany(() => Task, (task) => task.user)
    task: Task[];

}
  
