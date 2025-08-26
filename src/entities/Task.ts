import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from "typeorm";

import { User } from "./User";

@Entity("task", { schema: "taskmanager" })
export class Task {

  @PrimaryGeneratedColumn({ type: "int", name: "task_id", unsigned: true })
  taskid: number;

  @Column(  "varchar", {name:"title", length: 255})
  title: string;

  @Column({ default: false })
  completed: boolean;

  // @ManyToOne(() => User, (user) => user.tasks)
  // @JoinColumn({ name: "user_id" })
  // user: User;

}
 