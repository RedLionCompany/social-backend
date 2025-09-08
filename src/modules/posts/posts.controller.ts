import { Body, Controller, Get, Param, Post as HttpPost, Query, Req, UseGuards } from '@nestjs/common';
import { PostsService } from '../posts.service';
import { JwtAuthGuard } from '../auth/infra/guards/jwt-auth.guard';
import { CreatePostDto } from './api/dto/create-post.dto';
import { PaginationDto } from './api/dto/pagination.dto';

@Controller('posts')
@UseGuards(JwtAuthGuard)
export class PostsController {
  constructor(private readonly posts: PostsService) {}

  @Get()
  list(@Req() req, @Query() { page, size }: PaginationDto) {
    return this.posts.listOthers(req.user.sub, page, size);
  }

  @HttpPost()
  create(@Req() req, @Body() dto: CreatePostDto) {
    return this.posts.create(req.user.sub, dto.message);
  }

  @HttpPost(':id/like')
  like(@Req() req, @Param('id') id: string) {
    return this.posts.like(req.user.sub, +id);
  }
}