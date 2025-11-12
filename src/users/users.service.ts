import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Sarvad',
      email: 'sarvadshetty@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 2,
      name: 'Daksha',
      email: 'dakshasplanet@gmail.com',
      role: 'INTERN',
    },
  ];

  findAll(role?: 'INTERN' | 'ADMIN' | 'ENGINEER') {
    if (role) {
      const rolesArray = this.users.filter((u) => u.role === role);

      if (rolesArray.length === 0)
        throw new NotFoundException('No users with given role');

      return rolesArray;
    } else {
      return this.users;
    }
  }

  findOne(id: number) {
    const user = this.users.find((u) => u.id === id);

    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  create(createUserDto: CreateUserDTO) {
    const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newUser = {
      id: usersByHighestId[0].id + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDTO) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return {
          ...user,
          ...updateUserDto,
        };
      }

      return user;
    });

    return this.findOne(id);
  }

  delete(id: number) {
    const toRemove = this.findOne(id);
    this.users = this.users.filter((u) => u.id !== id);
    return toRemove;
  }
}
