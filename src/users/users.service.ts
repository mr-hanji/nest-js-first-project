import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  findAll() {
    return [];
  }
  fingUserById(id: string) {
    return {
      id,
      name: 'amir',
    };
  }
}
