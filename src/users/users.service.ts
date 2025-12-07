import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Users from 'src/entities/users.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/createUser.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly user_repository: Repository<Users>,
  ) {}
  creatUser = async (data: CreateUserDto) => {
    const user = this.user_repository.create(data);
    return this.user_repository.save(user);
  };
  findAll = async () => {
    // const user = await this.user_repository.create({
    //   firstName: 'mamal',
    //   lastName: 'hanji',
    //   age: 25,
    //   email: 'asacsa46841',
    //   password: '123456',
    // });
    // this.user_repository.save(user);
    return await this.user_repository.find();
  };
  fingUserById(id: string) {
    return {
      id,
      name: 'amir',
    };
  }
  fingUserByUserName(username: string) {
    return this.user_repository.findOne({ where: { username } });
  }
  async findUserWithPassword(username: string) {
    return this.user_repository.findOne({
      where: { username },
      select: ['id', 'username', 'password'],
    });
  }
}
