import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt'; 
import { jwtConstants } from './constants';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService, private readonly jwtService: JwtService) {}

  async registerUser(registerUserDto: RegisterUserDto) {

    /*
     user registration logic
     
     1 check if email id already exists
      2 hash the password
        3 save the user to the database
        4 generate a JWT token
        5 in response send the token   
    */
    const saltRounds = 10;
    const hassedPassword = await bcrypt.hash(registerUserDto.password, saltRounds);

    const user = await this.userService.createUser({...registerUserDto, password: hassedPassword});
    console.log(user);
    //return user;
    //todo: remove admin role this is for testing admin role
    const payload  = {sub: user._id,  role: "admin"};
    const token = await this.jwtService.signAsync(payload);
    console.log(token);
    return { message: 'User Registered', token: token};
  }

  async userLogin(loginUserDto: LoginUserDto) {
    const userEmail = loginUserDto.email;
    const userPassword = loginUserDto.password; 

   

    const user = await this.userService.userExist(loginUserDto);
    if(!user) {
      return {message: 'Invalid email or email does not exist'};
    } else {
      const passwordMatch = await bcrypt.compare(userPassword, user.password);
      if(passwordMatch) {
        
        const payload  = {sub: user._id};
        const token = await this.jwtService.signAsync(payload);
        return {message: 'Login successful', token: token};
      } else {
        return {message: 'Invalid password'};
      }

  }

  }

  
}
