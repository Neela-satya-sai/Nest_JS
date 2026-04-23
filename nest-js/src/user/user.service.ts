import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { LoginUserDto } from 'src/auth/dto/loginUser.dto';


@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerUserDto: RegisterUserDto) {
     try {
       const createdUser = await this.userModel.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
      });

        return createdUser;
      
     } catch (error: unknown) {
       console.log(error);
       const e = error as {code?: Number, keyValue?: {email: string}};
       const DUPLICATE_KEY_ERROR_CODE = 11000;
       if(e.code === DUPLICATE_KEY_ERROR_CODE ) {
        throw  new ConflictException('Email already exists');
       }
      
       throw(error);
     }
      
  } 

  async userExist(liginUserDto: LoginUserDto) { //just checking if user exist or not
      const userEmail = liginUserDto.email;
      const userPassword = liginUserDto.password; 
      const user = await this.userModel.findOne({email: userEmail});
      if(!user)    return false;
      else return user;
          
     
  }

  async findbyId(userId: string) {
    const user = await this.userModel.findById(userId);

    if(!user) {
      return {message: 'User not found'};
    } else {
      return {
        id: user?._id,
        fname: user?.fname,
        lname: user?.lname,
        email: user?.email,
        role: user?.role,  
      };
    } 
  }
} 
