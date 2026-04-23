import { Body, Controller, Get, Req, Request, UseGuards } from '@nestjs/common';
import { Post } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import { AuthService } from './auth.service';
import mongoose, { get } from 'mongoose';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly userService: UserService) {}
  
   @Post('register')
     /**
      * Registers a new user.
      *
      * @returns {object} The response object with a success message.
      */
    async register(@Body() registerUserDto: RegisterUserDto){
      console.log('Received registration raw data:', registerUserDto);

       return await this.authService.registerUser(registerUserDto);

      
 }

 @Post('login')
 async login(@Body() loginUserDto: LoginUserDto) {
      
     return await this.authService.userLogin(loginUserDto);
 
 }  
 

 @UseGuards(AuthGuard)
 @Get('profile')
 async getProfile(@Request() req) {
      console.log('User info from JWT payload:', req.user);
      const profile = await this.userService.findbyId(req.user);

   return {message: 'This is the user profile', profile: profile  };
 }  
}
